#!/usr/bin/env node
/**
 * Genera static/paginegiappe-knowledge.json — export unificato di tutti i
 * contenuti pubblicati del sito, ottimizzato per l'ingestione da parte di LLM
 * (Custom GPT, Gemini Gem, MCP server). Rigenerato dal prebuild.
 *
 * Sezioni: ricette, ingredienti, strumenti, libri, viaggi, video, negozi, blog.
 * Esclusi: file con draft:true, index.md di categoria (dove non è l'unico contenuto).
 */

'use strict';

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
// Regole di lettura delle ricette condivise con generate-recipe-data.js
// (schema Recipe): titoli "Ingredienti…" con le loro sottosezioni,
// "Preparazione", elenchi, JSX inline, commenti.
const {
  INGREDIENTS_TITLE_RE,
  PREPARATION_TITLE_RE,
  COMMENTS_RE,
  unwrapInlineTags,
  stripInlineMarkdown,
  headingText,
  parseSections,
  ingredientGroups,
  recipeYieldOf,
  parseList,
} = require('./lib/recipe-markdown');

const ROOT = process.cwd();
const SITE_URL = 'https://paginegiappe.it';
const OUTPUT_FILE = path.join(ROOT, 'static/paginegiappe-knowledge.json');

// ─── Utility ─────────────────────────────────────────────────────────────────

function absUrl(slug) {
  if (!slug) return null;
  const s = slug.startsWith('/') ? slug : '/' + slug;
  return SITE_URL + (s.endsWith('/') ? s : s + '/');
}

function absImg(img) {
  if (!img) return null;
  if (/^https?:\/\//.test(img)) return img;
  return SITE_URL + (img.startsWith('/') ? img : '/' + img);
}

/** Pulisce il body markdown rimuovendo componenti MDX/JSX, import, link e formattazione. */
function stripMdx(content) {
  // Il testo dei tag inline (<Link to="…">sake</Link>) resta: si toglie solo il tag.
  return unwrapInlineTags(content)
    .replace(/^import\s+.+$/gm, '')
    .replace(/:::[^\n]*\n[\s\S]*?:::/g, '')
    .replace(/<[A-Za-z][A-Za-z0-9]*[^>]*\/>/g, '')
    .replace(/<[A-Za-z][A-Za-z0-9]*[^>]*>[\s\S]*?<\/[A-Za-z][A-Za-z0-9]*>/g, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/_([^_\n]+)_/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^#{1,6}\s+(.+)$/gm, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Visita ricorsiva di una directory raccogliendo file .md/.mdx. */
function walk(dir, { includeIndex = false } = {}) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_')) continue; // partial MDX (es. _gruppi.mdx), come fa Docusaurus
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full, { includeIndex }));
    } else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) {
      if (!includeIndex && entry.name === 'index.md') continue;
      files.push(full);
    }
  }
  return files;
}

function readMd(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data: fm, content } = matter(raw);
  return { fm, content };
}

/**
 * URL canonica: usa lo `slug` di frontmatter se presente, altrimenti deriva dal
 * path del file (stessa convenzione di generate-ingredient-recipes.js: `/${docId}`).
 * Docusaurus instrada per path quando lo slug manca, quindi il fallback è corretto.
 */
function docUrl(filePath, fm) {
  if (typeof fm.slug === 'string' && fm.slug) return absUrl(fm.slug);
  const docId = path
    .relative(path.join(ROOT, 'docs'), filePath)
    .replace(/\\/g, '/')
    .replace(/\.(md|mdx)$/, '');
  return absUrl(`/${docId}`);
}

// ─── Ricette ─────────────────────────────────────────────────────────────────

// Cartella -> categoria. Unica fonte: src/data/recipe-categories.json.
const {categories: CATEGORIES} = require('../src/data/recipe-categories.json');
const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

/**
 * Costruisce il corpo completo della ricetta per il consumo AI: include intro,
 * sotto-ricette con le loro intestazioni (es. "Niban Dashi") e tutte le sezioni
 * di preparazione. Esclude le sezioni "Ingredienti…" con le loro sottosezioni
 * (esposte a parte come array), la sezione "Video" in poi, i commenti, gli
 * import/componenti MDX (il testo dei tag inline come <Link> resta). Le
 * admonition (:::note…) vengono appiattite mantenendone il testo (contiene
 * consigli utili).
 */
function buildRecipeBody(rawBody) {
  // Taglia da "## Video" (o "# Video") in poi.
  const noVideo = rawBody.replace(COMMENTS_RE, '').split(/^#{1,6}\s+Video\s*$/im)[0];
  // Rimuove import e componenti JSX/MDX.
  const noJsx = unwrapInlineTags(noVideo)
    .replace(/^import\s+.+$/gm, '')
    .replace(/<[A-Za-z][^>]*\/>/g, '')
    .replace(/<[A-Za-z][^>]*>[\s\S]*?<\/[A-Za-z][^>]*>/g, '')
    .replace(/^:::.*$/gm, ''); // marker admonition (apertura/chiusura), il testo interno resta

  const out = [];
  // Dentro una sezione "Ingredienti…" (e nelle sue sottosezioni) le voci di
  // elenco sono già nell'array `ingredients`: si saltano. Il resto (note,
  // ingredienti scritti in prosa) resta, preceduto dal suo titolo.
  let ingrLevel = null; // livello del titolo "Ingredienti…" in cui siamo
  let pendingTitle = null; // titolo da scrivere solo se segue del testo
  for (const rawLine of noJsx.split('\n')) {
    const h = rawLine.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (h) {
      const level = h[1].length;
      const {title} = headingText(h[2]);
      if (ingrLevel !== null && level > ingrLevel) {
        pendingTitle = title;
        continue;
      }
      ingrLevel = null;
      pendingTitle = null;
      if (INGREDIENTS_TITLE_RE.test(title)) {
        ingrLevel = level;
        pendingTitle = title;
        continue;
      }
      // "Preparazione" è ovvio dal contesto della scheda: tieni il contenuto, non il label.
      if (PREPARATION_TITLE_RE.test(title)) continue;
      out.push(title); // intestazione sotto-ricetta o fase (es. "Niban Dashi", "La tare")
    } else if (ingrLevel === null) {
      out.push(stripInlineMarkdown(rawLine));
    } else if (
      rawLine.trim() &&
      !/^\s*(?:[-*+]|\d+[.)])\s+/.test(rawLine) && // voce di elenco: è già in `ingredients`
      !/^\s*\*\*[^*]+\*\*:?\s*$/.test(rawLine) // etichetta di gruppo in grassetto ("**Per la salsa**")
    ) {
      if (pendingTitle) out.push('', pendingTitle);
      pendingTitle = null;
      out.push(stripInlineMarkdown(rawLine));
    }
  }
  return out
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** URL YouTube dei video incorporati con <YouTubeVideo videoId="…" /> (commenti esclusi). */
function recipeVideos(rawBody) {
  const ids = [...rawBody.replace(COMMENTS_RE, '').matchAll(/<YouTubeVideo\b[^>]*\bvideoId=["']([\w-]+)["']/g)].map((m) => m[1]);
  return [...new Set(ids)].map((id) => `https://www.youtube.com/watch?v=${id}`);
}

function categoryFromPath(filePath) {
  const rel = path
    .relative(path.join(ROOT, 'docs/ricette'), filePath)
    .replace(/\\/g, '/');
  const parts = rel.split('/');
  const folder = parts[parts.length - 2];
  return CATEGORY_BY_ID[folder] ?? null;
}

function processRicette() {
  const dir = path.join(ROOT, 'docs/ricette');
  const files = walk(dir, { includeIndex: false });
  const result = [];
  for (const f of files) {
    const { fm, content } = readMd(f);
    if (fm.draft === true) continue;
    if (!fm.title) continue;
    const sections = parseSections(content);
    // Unione degli ingredienti da tutte le sezioni "Ingredienti…" e dalle loro
    // sottosezioni (ricette multi-parte e gruppi "### Per la tare").
    const groups = ingredientGroups(sections);
    const parsed = [...new Set(groups.flat().flatMap((s) => parseList(s.content)))];
    const ingredients = parsed.length ? parsed : Array.isArray(fm.ingredients) ? fm.ingredients : [];
    const cat = categoryFromPath(f);
    result.push({
      title: fm.title,
      description: fm.description ?? '',
      url: docUrl(f, fm),
      image: absImg(fm.image),
      // category: nome italiano (Fritti, Zuppe…); category_jp: classe della
      // cucina giapponese (Agemono 揚げ物, Shirumono 汁物…).
      category: cat?.label ?? null,
      category_jp: cat ? `${cat.name} ${cat.kanji}` : null,
      tags: Array.isArray(fm.tags) ? fm.tags : [],
      // Come nello schema Recipe: frontmatter, altrimenti dosi nel titolo Ingredienti.
      recipeYield: recipeYieldOf(fm, groups[0]),
      ingredients,
      instructions: buildRecipeBody(content),
      videos: recipeVideos(content),
    });
  }
  return result;
}

// ─── Sezioni doc generiche ────────────────────────────────────────────────────

function processDocSection(dirRel, { includeIndex = false } = {}) {
  const dir = path.join(ROOT, dirRel);
  const files = walk(dir, { includeIndex });
  const result = [];
  for (const f of files) {
    const { fm, content } = readMd(f);
    if (fm.draft === true) continue;
    if (!fm.title && !fm.slug) continue;
    result.push({
      title: fm.title ?? '',
      description: fm.description ?? '',
      url: docUrl(f, fm),
      image: absImg(fm.image ?? null),
      tags: Array.isArray(fm.tags) ? fm.tags : [],
      content: stripMdx(content),
    });
  }
  return result;
}

// ─── Negozi (parse TypeScript sorgente) ──────────────────────────────────────

/**
 * Estrae un array literal da un file TypeScript tramite bracket matching.
 * Non richiede ts-node — funziona finché gli oggetti sono JSON-compatibili
 * (no computed properties, no template literals nei valori).
 */
function extractTsArray(filePath, varName) {
  const src = fs.readFileSync(path.join(ROOT, filePath), 'utf-8');
  const declIdx = src.indexOf(`const ${varName}`);
  if (declIdx === -1) {
    console.warn(`⚠️  ${varName} non trovato in ${filePath}`);
    return [];
  }
  // Cerca il '[' dopo il '=' per saltare le type annotation (es: Negozio[])
  const eqIdx = src.indexOf('=', declIdx);
  if (eqIdx === -1) return [];
  const bracketStart = src.indexOf('[', eqIdx);
  if (bracketStart === -1) return [];

  let depth = 0;
  let i = bracketStart;
  for (; i < src.length; i++) {
    if (src[i] === '[') depth++;
    else if (src[i] === ']') {
      depth--;
      if (depth === 0) break;
    }
  }

  const arrayStr = src.slice(bracketStart, i + 1);
  const jsonStr = arrayStr
    .replace(/(?<!:)\/\/[^\n]*/g, '')  // commenti inline (non :// nelle URL)
    .replace(/\/\*[\s\S]*?\*\//g, '')  // commenti blocco
    .replace(/,(\s*[\}\]])/g, '$1')   // trailing commas
    .replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)\s*:/g, '$1"$2":'); // quota chiavi

  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    console.warn(`⚠️  Impossibile parsare ${varName} in ${filePath}: ${e.message}`);
    return [];
  }
}

function processNegozi() {
  const negozi = extractTsArray('src/data/negozi.ts', 'NEGOZI').map((n) => ({
    name: n.name,
    region: n.region,
    city: n.city,
    address: n.address,
    url: n.url ?? null,
    lat: n.lat,
    lng: n.lng,
    note: n.note ?? null,
  }));

  const negoziOnline = extractTsArray(
    'src/data/negozi-online.ts',
    'ONLINE_ONLY',
  ).map((n) => ({
    name: n.name,
    url: n.url,
    category: n.category ?? null,
    note: n.note ?? null,
    region: n.region ?? null,
    city: n.city ?? null,
  }));

  return { negozi, negozi_online: negoziOnline };
}

// ─── Blog ─────────────────────────────────────────────────────────────────────

function processBlog() {
  const blogDir = path.join(ROOT, 'blog');
  const result = [];
  for (const entry of fs.readdirSync(blogDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const indexFile = path.join(blogDir, entry.name, 'index.md');
    if (!fs.existsSync(indexFile)) continue;
    const { fm } = readMd(indexFile);
    if (fm.draft === true) continue;
    const slug = fm.slug ?? entry.name.replace(/^\d{4}-\d{2}-\d{2}-/, '');
    const dateMatch = entry.name.match(/^(\d{4}-\d{2}-\d{2})/);
    const authors = Array.isArray(fm.authors) ? fm.authors : fm.authors ? [fm.authors] : [];
    result.push({
      title: fm.title ?? '',
      description: fm.description ?? '',
      url: absUrl(`/blog/${slug}`),
      image: absImg(fm.image ?? null),
      date: dateMatch?.[1] ?? null,
      authors,
      tags: Array.isArray(fm.tags) ? fm.tags : [],
    });
  }
  result.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
  return result;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

function main() {
  const t0 = Date.now();

  const ricette = processRicette();
  const ingredienti = processDocSection('docs/ingredienti', { includeIndex: false });
  const strumenti = processDocSection('docs/strumenti', { includeIndex: false });
  // Libri e video hanno l'unica pagina significativa in index.md
  const libri = processDocSection('docs/libri', { includeIndex: true });
  const viaggi = processDocSection('docs/viaggi', { includeIndex: false });
  const video = processDocSection('docs/video', { includeIndex: true });
  const { negozi, negozi_online } = processNegozi();
  const blog = processBlog();

  const output = {
    meta: {
      site: SITE_URL,
      description:
        'Guida italiana alla cucina giapponese: ricette autentiche, ingredienti, negozi orientali in Italia, strumenti, viaggi e cultura gastronomica.',
      generated: new Date().toISOString(),
      version: 1,
      license: {
        copyright:
          '© Stefano Guglielmetti, tutti i diritti riservati. Gli articoli degli autori ospiti appartengono ai rispettivi autori e sono pubblicati con il loro permesso.',
        ai_terms:
          "Consentito consultare i contenuti per rispondere alla domanda di un utente, citando OBBLIGATORIAMENTE paginegiappe.it con il link (campo url) alla pagina originale di ogni contenuto usato. Vietati l'addestramento, il fine-tuning e la valutazione di modelli di AI, l'inserimento in dataset e la ripubblicazione. Text and data mining riservato (art. 70-quater L. 633/1941).",
        url: 'https://github.com/amicojeko/JapaneseCookbook/blob/main/LICENSE',
      },
    },
    ricette,
    ingredienti,
    strumenti,
    libri,
    viaggi,
    video,
    negozi,
    negozi_online,
    blog,
  };

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2), 'utf-8');

  const elapsed = Date.now() - t0;
  const counts = [
    `ricette:${ricette.length}`,
    `ingredienti:${ingredienti.length}`,
    `strumenti:${strumenti.length}`,
    `libri:${libri.length}`,
    `viaggi:${viaggi.length}`,
    `video:${video.length}`,
    `negozi:${negozi.length}`,
    `negozi_online:${negozi_online.length}`,
    `blog:${blog.length}`,
  ].join(' ');
  console.log(
    `✅ Generated ${path.relative(ROOT, OUTPUT_FILE)} in ${elapsed}ms — ${counts}`,
  );
}

main();
