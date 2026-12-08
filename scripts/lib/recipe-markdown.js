/**
 * Regole condivise per leggere il corpo Markdown delle ricette in
 * docs/ricette/. Le usano:
 * - scripts/generate-recipe-data.js (schema JSON-LD Recipe);
 * - scripts/generate-llm-export.js (static/paginegiappe-knowledge.json).
 *
 * Regole (valgono per tutte le ricette, anche future):
 * - Ingredienti: sezioni il cui titolo *inizia* con "Ingredienti"
 *   ("Ingredienti per due persone", "Ingredienti (per 3 porzioni)"), più le
 *   loro sottosezioni ("### Per la tare"…), di cui si uniscono gli elenchi.
 *   Le dosi nel titolo diventano recipeYield se il frontmatter non lo ha.
 * - Preparazione: titolo "Preparazione" (tollerati il refuso
 *   "Preprarazione" e "Procedimento"), più le sue sottosezioni.
 * - Una sottosezione è ogni titolo di livello più basso che segue, fino al
 *   titolo successivo dello stesso livello o superiore.
 * - Gli ingredienti sono le voci di elenco (puntato o numerato): la prosa e
 *   le tabelle non vengono lette.
 * - I titoli dentro i commenti (<!-- … -->, {/* … *\/}) e nei blocchi di
 *   codice non sono titoli.
 */

'use strict';

// Stesso slugger che Docusaurus usa per gli id dei titoli: gli anchor degli
// HowToStep puntano al titolo vero della pagina.
const {createSlugger, parseMarkdownHeadingId} = require('@docusaurus/utils');

const INGREDIENTS_TITLE_RE = /^ingredienti\b/i;
const PREPARATION_TITLE_RE = /^(prepr?arazione|procedimento)$/i;
const COMMENTS_RE = /<!--[\s\S]*?-->|\{\/\*[\s\S]*?\*\/\}/g;

// Elementi JSX/HTML inline che racchiudono testo da tenere:
// `<Link to="/ingredienti/sake/">sake</Link>` -> `sake`.
const INLINE_TAG_RE = /<(Link|a|span|strong|em|b|i|abbr|small|sup|sub|mark)\b[^>]*>([^<]*)<\/\1>/g;

function unwrapInlineTags(s) {
  let prev;
  do {
    prev = s;
    s = s.replace(INLINE_TAG_RE, '$2'); // a ripetizione per i tag annidati
  } while (s !== prev);
  return s;
}

function stripInlineMarkdown(s) {
  return unwrapInlineTags(s)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')   // [text](url) -> text
    .replace(/\*\*([^*]+)\*\*/g, '$1')          // bold
    .replace(/__([^_]+)__/g, '$1')              // bold alt
    .replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '$1') // italic
    .replace(/(?<!_)_([^_]+)_(?!_)/g, '$1')     // italic alt
    .replace(/`([^`]+)`/g, '$1')                // inline code
    .trim();
}

/** Testo di un titolo Markdown: senza `{#id}`, tag e formattazione inline. */
function headingText(raw) {
  const {text, id} = parseMarkdownHeadingId(raw.trim());
  return {title: stripInlineMarkdown(text.replace(/<[^>]+>/g, '')), id};
}

/**
 * Split body markdown in blocchi delimitati dagli header (#, ##, ###...).
 * Ogni blocco: { level, title, id, content }. `id` è l'anchor che
 * Docusaurus assegna al titolo (`{#id}` esplicito o slug, con i suffissi
 * -1, -2… per i titoli ripetuti nella pagina).
 */
function parseSections(body) {
  const lines = body.replace(COMMENTS_RE, '').split('\n');
  const slugger = createSlugger();
  const sections = [];
  let current = null;
  let inFence = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const m = !inFence && line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (m) {
      if (current) sections.push(current);
      const {title, id} = headingText(m[2]);
      current = {level: m[1].length, title, id: id ?? slugger.slug(title), lines: []};
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) sections.push(current);
  return sections.map((s) => ({...s, content: s.lines.join('\n').trim()}));
}

/** Sottosezioni di sections[i]: i titoli di livello più basso che seguono. */
function subsectionsOf(sections, i) {
  const out = [];
  for (let j = i + 1; j < sections.length && sections[j].level > sections[i].level; j++) {
    out.push(sections[j]);
  }
  return out;
}

/**
 * Gruppi di sezioni ingredienti: uno per ogni titolo "Ingredienti…", con le
 * sue sottosezioni. Le ricette in più parti (es. ninniku-shoyuzuke, con
 * "### Ingredienti" sotto ogni "## Ricetta N") ne hanno più d'uno.
 */
function ingredientGroups(sections) {
  const groups = [];
  sections.forEach((s, i) => {
    if (INGREDIENTS_TITLE_RE.test(s.title)) groups.push([s, ...subsectionsOf(sections, i)]);
  });
  return groups;
}

/** La prima sezione Preparazione con le sue sottosezioni ([] se manca). */
function preparationGroup(sections) {
  const i = sections.findIndex((s) => PREPARATION_TITLE_RE.test(s.title));
  return i === -1 ? [] : [sections[i], ...subsectionsOf(sections, i)];
}

const NUMBER_WORDS = {
  un: 1, uno: 1, una: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6,
  sette: 7, otto: 8, nove: 9, dieci: 10, dodici: 12,
};
const YIELD_RE = new RegExp(
  String.raw`\(?\bper\s+(circa\s+)?(\d+(?:[.,]\d+)?|${Object.keys(NUMBER_WORDS).join('|')})\b(?:\s+([^()]*?))?\s*\)?\s*$`,
  'i',
);

/**
 * Dosi da un titolo: "Ingredienti per due persone" -> "2 persone",
 * "Ingredienti (per 3 porzioni)" -> "3 porzioni", "per circa 15 mochi" ->
 * "circa 15 mochi". Senza un numero ("Per il brodo") -> null.
 */
function yieldFromTitle(title) {
  const m = title.match(YIELD_RE);
  if (!m) return null;
  const n = /^\d/.test(m[2]) ? m[2] : NUMBER_WORDS[m[2].toLowerCase()];
  return [m[1] && 'circa', n, m[3]].filter(Boolean).join(' ');
}

/**
 * recipeYield: quello del frontmatter (stringa o numero); altrimenti le dosi
 * nel titolo Ingredienti del gruppo dato, o in una sua sottosezione che
 * contiene solo le dosi ("### per 500 ml").
 */
function recipeYieldOf(frontMatter, ingredientGroup) {
  const fm = frontMatter.recipeYield;
  if ((typeof fm === 'string' || typeof fm === 'number') && String(fm).trim()) return String(fm).trim();
  if (!ingredientGroup || ingredientGroup.length === 0) return null;
  const [main, ...subs] = ingredientGroup;
  return (
    yieldFromTitle(main.title) ??
    subs
      .filter((s) => /^\(?per\s/i.test(s.title))
      .map((s) => yieldFromTitle(s.title))
      .find(Boolean) ??
    null
  );
}

/** Voci di elenco puntato (- * +) o numerato (1. 1)). */
function parseList(content) {
  const items = [];
  for (const line of content.split('\n')) {
    const m = line.match(/^\s*(?:[-*+]|\d+[.)])\s+(.+?)\s*$/);
    if (m) items.push(stripInlineMarkdown(m[1]));
  }
  return items;
}

/** Testo di una sezione senza admonition, commenti e componenti: ciò che il lettore legge. */
function readableText(content) {
  return content
    .replace(/:::[^\n]*\n[\s\S]*?:::/g, '')
    .replace(COMMENTS_RE, '')
    .replace(/<[A-Za-z][^>]*\/>/g, '')
    .trim();
}

/**
 * Pulisce il testo di una sezione di preparazione: rimuove admonitions,
 * componenti MDX, link markdown, codice, e collassa righe multiple in un
 * unico blob di testo separato da spazi (il testo di un HowToStep).
 */
function cleanInstructions(content) {
  return unwrapInlineTags(content)                       // <Link>testo</Link> -> testo
    .replace(/:::[^\n]*\n[\s\S]*?:::/g, '')             // admonitions
    .replace(/<[A-Za-z][^>]*\/>/g, '')                   // self-closing JSX
    .replace(/<[A-Za-z][^>]*>[\s\S]*?<\/[A-Za-z][^>]*>/g, '') // paired JSX
    .split('\n')
    .map((l) => stripInlineMarkdown(l).trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

module.exports = {
  INGREDIENTS_TITLE_RE,
  PREPARATION_TITLE_RE,
  COMMENTS_RE,
  unwrapInlineTags,
  stripInlineMarkdown,
  headingText,
  parseSections,
  subsectionsOf,
  ingredientGroups,
  preparationGroup,
  yieldFromTitle,
  recipeYieldOf,
  parseList,
  readableText,
  cleanInstructions,
};
