#!/usr/bin/env node

/**
 * Estrae da ogni file ricetta in docs/ricette/ il frontmatter + ingredienti
 * e preparazione parsati dal body markdown, e produce
 * src/data/recipe-data.ts. Il file viene poi consumato dal componente
 * RecipeStructuredData per costruire lo schema JSON-LD Recipe.
 *
 * Regole del parser (valgono per tutte le ricette, anche future):
 * - Ingredienti: prima sezione il cui titolo *inizia* con "Ingredienti"
 *   ("Ingredienti", "Ingredienti per due persone", "Ingredienti (per 3
 *   porzioni)"), più le sue sottosezioni ("### Per la tare"…): le liste
 *   vengono unite. Se il titolo contiene le dosi e il frontmatter non ha
 *   `recipeYield`, le dosi diventano il recipeYield ("2 persone").
 * - Preparazione: prima sezione intitolata "Preparazione" (tollerati il
 *   refuso "Preprarazione" e "Procedimento"), più le sue sottosezioni. Ogni
 *   sottosezione diventa un HowToStep con `name` = titolo della sottosezione;
 *   l'eventuale testo prima della prima sottosezione è uno step "Preparazione".
 * - Una sottosezione è ogni titolo di livello più basso che segue, fino al
 *   titolo successivo dello stesso livello o superiore. Una sezione "##"
 *   dopo la Preparazione (es. "## Servizio") NON fa parte dello schema.
 * - Gli ingredienti sono le voci di elenco (puntato o numerato): la prosa e
 *   le tabelle non vengono lette.
 * Per le pagine con `ingredients` nel frontmatter (le ricette) il prebuild
 * stampa un avviso "⚠️  Schema Recipe incompleto" se qualcosa resta fuori.
 */

const fs = require('fs');
const path = require('path');
const {execSync} = require('child_process');
const matter = require('gray-matter');
// Stesso slugger che Docusaurus usa per gli id dei titoli: gli anchor degli
// HowToStep puntano al titolo vero della pagina.
const {createSlugger, parseMarkdownHeadingId} = require('@docusaurus/utils');

const ROOT = process.cwd();
const RICETTE_DIR = path.join(ROOT, 'docs/ricette');
const OUTPUT_FILE = path.join(ROOT, 'src/data/recipe-data.ts');

// Mapping cartella -> recipeCategory schema.org (italiano). Unica fonte:
// src/data/recipe-categories.json (condivisa con generate-llm-export.js e
// con il componente RecipeCollection).
const {categories: CATEGORIES} = require('../src/data/recipe-categories.json');
const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    if (entry.name.startsWith('_')) continue; // partial MDX (es. _gruppi.mdx), come fa Docusaurus
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if ((entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) && entry.name !== 'index.md') {
      files.push(full);
    }
  }
  return files;
}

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

/**
 * Split body markdown in blocchi delimitati dagli header (#, ##, ###...).
 * Ogni blocco: { level, title, id, content }. `id` è l'anchor che
 * Docusaurus assegna al titolo (`{#id}` esplicito o slug, con i suffissi
 * -1, -2… per i titoli ripetuti nella pagina).
 */
function parseSections(body) {
  // I commenti (<!-- … --> e {/* … */}) non sono contenuto: un "### …" al loro
  // interno (come negli esempi del template ricetta) non è un titolo.
  const lines = body.replace(/<!--[\s\S]*?-->|\{\/\*[\s\S]*?\*\/\}/g, '').split('\n');
  const slugger = createSlugger();
  const sections = [];
  let current = null;
  let inFence = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const m = !inFence && line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (m) {
      if (current) sections.push(current);
      const {text, id} = parseMarkdownHeadingId(m[2].trim());
      const title = stripInlineMarkdown(text.replace(/<[^>]+>/g, ''));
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
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/<[A-Za-z][^>]*\/>/g, '')
    .trim();
}

// Avvisi stampati a fine generazione: ricette (pagine con `ingredients` nel
// frontmatter) il cui corpo non produce uno schema Recipe completo.
const WARNINGS = [];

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

function docIdFromPath(filePath) {
  // docs/ricette/agemono/kara-age.md -> ricette/agemono/kara-age
  return path
    .relative(path.join(ROOT, 'docs'), filePath)
    .replace(/\\/g, '/')
    .replace(/\.(md|mdx)$/, '');
}

function categoryIdFromPath(filePath) {
  // docs/ricette/agemono/kara-age.md -> agemono
  // docs/ricette/preparazioni_di_base/brodi/dashi.md -> brodi
  const rel = path.relative(RICETTE_DIR, filePath).replace(/\\/g, '/');
  const parts = rel.split('/');
  // parts: ['agemono', 'kara-age.md'] OR ['preparazioni_di_base', 'brodi', 'dashi.md']
  // Prendiamo l'ultima cartella prima del file.
  const folder = parts[parts.length - 2];
  return folder in CATEGORY_MAP ? folder : null;
}

function categoryFromPath(filePath) {
  const id = categoryIdFromPath(filePath);
  return id ? CATEGORY_MAP[id] : null;
}

/** Estrae tutti i videoId dai componenti `<YouTubeVideo videoId="..." />`. */
function extractVideoIds(body) {
  const ids = [];
  const re = /<YouTubeVideo\s+videoId=["']([^"']+)["'][^>]*\/?>/g;
  for (const m of body.matchAll(re)) ids.push(m[1]);
  return ids;
}

/**
 * Data del primo commit del file (proxy per "datePublished" dello schema).
 * Usa --diff-filter=A --follow per beccare il commit di creazione anche
 * dopo rinomine. Ritorna ISO 8601 string o null se non in git.
 */
function firstCommitDate(absFile) {
  try {
    const out = execSync(
      `git log --diff-filter=A --follow --format='%aI' -- ${JSON.stringify(absFile)}`,
      {encoding: 'utf-8', stdio: ['pipe', 'pipe', 'ignore']},
    ).trim();
    if (!out) return null;
    const lines = out.split('\n').filter(Boolean);
    return lines[lines.length - 1] || null;
  } catch {
    return null;
  }
}

function optionalString(v) {
  return typeof v === 'string' && v.trim() ? v.trim() : null;
}

function extractRecipe(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const {data: frontMatter, content: body} = matter(raw);

  // Skip draft: true (Docusaurus stesso esclude la pagina dal build)
  if (frontMatter.draft === true) return null;

  const sections = parseSections(body);
  const videoIds = extractVideoIds(body);
  const datePublished = firstCommitDate(filePath);

  // Ingredienti: prima sezione il cui titolo inizia con "Ingredienti", con le
  // liste delle sue sottosezioni ("### Per la tare"…) unite in un'unica lista.
  const ingrIdx = sections.findIndex((s) => /^ingredienti\b/i.test(s.title));
  const ingrSections = ingrIdx === -1 ? [] : [sections[ingrIdx], ...subsectionsOf(sections, ingrIdx)];
  const recipeIngredient = ingrSections.flatMap((s) => parseList(s.content));

  // Dosi dal titolo ("Ingredienti per due persone") o da una sottosezione
  // che contiene solo le dosi ("### per 500 ml"), se il frontmatter non le ha.
  const yieldFromBody =
    ingrIdx === -1
      ? null
      : yieldFromTitle(sections[ingrIdx].title) ??
        ingrSections
          .slice(1)
          .filter((s) => /^\(?per\s/i.test(s.title))
          .map((s) => yieldFromTitle(s.title))
          .find(Boolean) ??
        null;
  const fmYield =
    typeof frontMatter.recipeYield === 'string' || typeof frontMatter.recipeYield === 'number'
      ? String(frontMatter.recipeYield).trim() || null
      : null;

  // Preparazione: prima sezione "Preparazione" (o refuso "Preprarazione",
  // o "Procedimento"). Il testo prima delle sottosezioni è uno step
  // "Preparazione"; ogni sottosezione è uno step a sé, col suo titolo come nome.
  const prepIdx = sections.findIndex((s) => /^(prepr?arazione|procedimento)$/i.test(s.title));
  const instructionSteps =
    prepIdx === -1
      ? []
      : [sections[prepIdx], ...subsectionsOf(sections, prepIdx)]
          .map((s, i) => ({
            name: i === 0 ? 'Preparazione' : s.title,
            text: cleanInstructions(s.content),
            anchor: s.id,
          }))
          .filter((step) => step.text.length > 0);

  // Controlli sulle ricette vere (quelle con `ingredients` nel frontmatter,
  // come chiede la skill aggiungi-ricetta): segnala ciò che resterebbe fuori
  // dallo schema Recipe, così una ricetta nuova non lo perde in silenzio.
  if (Array.isArray(frontMatter.ingredients)) {
    const file = path.relative(ROOT, filePath);
    const warn = (msg) => WARNINGS.push(`${file}: ${msg}`);
    if (ingrIdx === -1) warn('manca un titolo che inizi con "Ingredienti" (es. "## Ingredienti per 2 persone")');
    else if (recipeIngredient.length === 0) warn('la sezione Ingredienti non contiene elenchi (- …): recipeIngredient vuoto');
    for (const s of ingrSections) {
      if (parseList(s.content).length === 0 && readableText(s.content)) {
        warn(`"${s.title}" ha testo ma nessun elenco: i suoi ingredienti restano fuori dallo schema`);
      }
    }
    if (prepIdx === -1) warn('manca il titolo "## Preparazione"');
    else if (instructionSteps.length === 0) warn('la sezione Preparazione (e le sue sottosezioni) è vuota');
  }

  return {
    docId: docIdFromPath(filePath),
    title: frontMatter.title ?? '',
    // seo_title va solo in <title>/og:title (DocItem/Metadata); qui serve
    // per alternateName nello schema Recipe, insieme a nome_giapponese.
    // nome_giapponese e subtitle sono anche la riga sotto l'H1 (RecipeTagline).
    seoTitle: optionalString(frontMatter.seo_title),
    nomeGiapponese: optionalString(frontMatter.nome_giapponese),
    subtitle: optionalString(frontMatter.sidebar_custom_props?.subtitle),
    description: frontMatter.description ?? '',
    image: frontMatter.image ?? null,
    categoryId: categoryIdFromPath(filePath),
    // trailingSlash: true nel config
    permalink: typeof frontMatter.slug === 'string' ? `${frontMatter.slug.replace(/\/$/, '')}/` : null,
    recipeCategory: categoryFromPath(filePath),
    recipeKeywords: Array.isArray(frontMatter.tags) ? frontMatter.tags : [],
    recipeYield: fmYield ?? yieldFromBody,
    recipeIngredient,
    instructionSteps,
    videoIds,
    datePublished,
  };
}

/**
 * Pagine raccolta divise per categoria (Carne, Verdure, Vegane…).
 * Il frontmatter `recipe_groups: {tags, exclude?, heading?}` di un index.md
 * produce accanto a lui il partial _gruppi.mdx: un titolo Markdown per ogni
 * categoria che ha ricette, seguito dalla sua griglia di card. Sono titoli
 * veri, non resi da un componente, così Docusaurus li mette nell'indice a
 * destra. L'index.md lo importa con `import Gruppi from './_gruppi.mdx'`.
 */
const GROUPS_FILE = '_gruppi.mdx';

function indexPages(dir, files = []) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) indexPages(full, files);
    else if (entry.name === 'index.md') files.push(full);
  }
  return files;
}

function writeRecipeGroups(index) {
  let count = 0;
  for (const file of indexPages(RICETTE_DIR)) {
    const {data} = matter(fs.readFileSync(file, 'utf-8'));
    const target = path.join(path.dirname(file), GROUPS_FILE);
    if (!data.recipe_groups) {
      if (fs.existsSync(target)) fs.unlinkSync(target);
      continue;
    }
    const {tags, exclude = [], heading = 2} = data.recipe_groups;
    if (!Array.isArray(tags) || tags.length === 0) {
      throw new Error(`${path.relative(ROOT, file)}: recipe_groups.tags è obbligatorio`);
    }
    const selected = index.filter(
      (r) => r.tags.some((t) => tags.includes(t)) && !r.tags.some((t) => exclude.includes(t)),
    );
    const props = `tags={${JSON.stringify(tags)}}` + (exclude.length ? ` exclude={${JSON.stringify(exclude)}}` : '');
    const sections = CATEGORIES.filter((c) => selected.some((r) => r.categoryId === c.id)).map(
      (c) =>
        `${'#'.repeat(heading)} ${c.name} <span lang="ja">${c.kanji}</span>` +
        // "Brodi – brodi" no: la glossa solo se aggiunge qualcosa al nome
        (c.label.toLowerCase() === c.name.toLowerCase() ? '' : ` – ${c.label.toLowerCase()}`) +
        ` {#${c.id}}\n\n` +
        // card un livello sotto il titolo di gruppo (h2 → h3 di default, h3 → h4)
        `<RecipeCollection ${props} category="${c.id}"${heading >= 3 ? ` cardHeading="h${heading + 1}"` : ''} />`,
    );
    const out = [
      "import RecipeCollection from '@site/src/components/RecipeCollection';",
      '{/* Generato da scripts/generate-recipe-data.js dal frontmatter recipe_groups di index.md: non modificare a mano. */}',
      `<RecipeCollection ${props} structuredDataOnly />`,
      ...sections,
    ].join('\n\n');
    fs.writeFileSync(target, out + '\n', 'utf-8');
    count++;
  }
  console.log(`✅ Generated ${count} ${GROUPS_FILE} partial(s) for collection pages.`);
}

function main() {
  const files = walk(RICETTE_DIR);
  const all = files.map(extractRecipe).filter((r) => r !== null);
  // RECIPE_DATA (schema Recipe) solo per le ricette con ingredienti o
  // preparazione parsabili; RECIPE_INDEX invece le elenca tutte, per le
  // pagine raccolta (filtri per tag).
  const recipes = all.filter((r) => r.recipeIngredient.length > 0 || r.instructionSteps.length > 0);

  // Indicizza per docId
  const byId = Object.create(null);
  for (const r of recipes) byId[r.docId] = r;

  const index = all
    .map((r) => ({
      docId: r.docId,
      title: r.title,
      description: r.description,
      permalink: r.permalink,
      categoryId: r.categoryId,
      tags: r.recipeKeywords,
    }))
    .sort((a, b) => a.title.localeCompare(b.title, 'it'));

  // Output: file TS con const RECIPE_DATA + RECIPE_INDEX.
  const header = `// AUTO-GENERATED da scripts/generate-recipe-data.js — non editare a mano.\n// Estratto da docs/ricette/**/*.md. Rigenerato dal prebuild.\n\nexport interface RecipeData {\n  docId: string;\n  title: string;\n  seoTitle: string | null;\n  nomeGiapponese: string | null;\n  subtitle: string | null;\n  description: string;\n  image: string | null;\n  categoryId: string | null;\n  permalink: string | null;\n  recipeCategory: string | null;\n  recipeKeywords: string[];\n  recipeYield: string | null;\n  recipeIngredient: string[];\n  /** Uno step per la sezione Preparazione e uno per ogni sua sottosezione; anchor = id del titolo. */\n  instructionSteps: {name: string; text: string; anchor: string}[];\n  videoIds: string[];\n  datePublished: string | null;\n}\n\nexport interface RecipeIndexEntry {\n  docId: string;\n  title: string;\n  description: string;\n  permalink: string | null;\n  categoryId: string | null;\n  tags: string[];\n}\n\nexport interface RecipeCategory {\n  id: string;\n  name: string;\n  kanji: string;\n  label: string;\n}\n\nexport const RECIPE_DATA: Record<string, RecipeData> = `;

  const body = JSON.stringify(byId, null, 2);
  const indexBody = `\n\n/** Tutte le ricette (anche senza sezioni parsabili), ordinate per titolo. */\nexport const RECIPE_INDEX: RecipeIndexEntry[] = ${JSON.stringify(index, null, 2)};\n\n/** Categorie in ordine di menu, da src/data/recipe-categories.json. */\nexport const RECIPE_CATEGORIES: RecipeCategory[] = ${JSON.stringify(CATEGORIES, null, 2)};\n`;

  fs.mkdirSync(path.dirname(OUTPUT_FILE), {recursive: true});
  fs.writeFileSync(OUTPUT_FILE, header + body + ';' + indexBody, 'utf-8');

  console.log(`✅ Generated ${path.relative(ROOT, OUTPUT_FILE)} with ${Object.keys(byId).length} recipes (${index.length} in index).`);
  for (const w of WARNINGS) console.warn(`⚠️  Schema Recipe incompleto — ${w}`);

  writeRecipeGroups(index);
}

main();
