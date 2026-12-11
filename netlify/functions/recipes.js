'use strict';

/**
 * GET /.netlify/functions/recipes
 *
 * Parametri (tutti opzionali — senza parametri ritorna tutte le ricette):
 *   id         — lookup puntuale: slug, URL/path o nome; più ricette separate
 *                da "|" (max 12). Ignora gli altri filtri, accetta servings.
 *                Risposta con matched_by (url|slug|title|search) e not_found.
 *   q          — ricerca testuale: Algolia (tollera refusi e parole attaccate,
 *                es. "karaage" → Kara-Age) unita al match locale su titolo,
 *                descrizione e tags; se Algolia non risponde, solo locale.
 *                Risposta con search_engine: algolia | local.
 *   ingredient — filtra ricette che contengono questo ingrediente
 *   category   — filtra per categoria: nome italiano (Fritti, Zuppe, Riso,
 *                Noodles…) o giapponese (Agemono, Shirumono, Gohanmono…)
 *   servings   — numero di persone; aggiunge servings_note con moltiplicatore
 *   limit      — max risultati (default 10, max 30)
 */

const knowledge = require('../../static/paginegiappe-knowledge.json');
const { algoliaPageUrls } = require('../lib/algolia');

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

/** Estrae il numero di persone da stringhe tipo "2 persone", "4", "per 3". */
function parseYield(yieldStr) {
  if (!yieldStr) return null;
  const m = yieldStr.match(/\d+/);
  return m ? parseInt(m[0], 10) : null;
}

function servingsNote(recipe, servings) {
  const base = parseYield(recipe.recipeYield ?? null);
  if (!base || base === servings) return null;
  const mult = (servings / base).toFixed(2).replace(/\.?0+$/, '');
  return `Le dosi indicate sono per ${base} ${base === 1 ? 'persona' : 'persone'}. Per ${servings} persone moltiplica ogni ingrediente × ${mult}.`;
}

/** Normalizza: minuscolo, no accenti, _ e - → spazio. */
function norm(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[_-]+/g, ' ')
    .trim();
}

/** Forma compatta per il confronto: "karaage" = "Kara-Age" = "kara_age" = "kara age". */
function compact(s) {
  return norm(s).replace(/[^a-z0-9]+/g, '');
}

/**
 * Match morfologico tra due termini: combaciano se uno contiene l'altro,
 * oppure se condividono un prefisso di almeno 4 caratteri. Gestisce le
 * declinazioni italiane senza un dizionario: "vegana"/"vegane"/"vegano" → "vegan",
 * "vegetariana" → "vegetarian", "marinati" → "marinato", ecc.
 */
function looseMatch(a, b) {
  a = norm(a);
  b = norm(b);
  if (!a || !b) return false;
  if (a.includes(b) || b.includes(a)) return true;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i >= 4;
}

// Sinonimi stagionali → tag canonico (le forme sostantivo/aggettivo italiane
// divergono troppo presto per il match morfologico, es. "estate" vs "estivo").
const SEASON_SYNONYMS = {
  estate: 'estivo', estiva: 'estivo', estive: 'estivo', estivi: 'estivo', estivo: 'estivo', summer: 'estivo',
  inverno: 'invernale', invernale: 'invernale', invernali: 'invernale', winter: 'invernale',
  primavera: 'primaverile', primaverile: 'primaverile', primaverili: 'primaverile', spring: 'primaverile',
  autunno: 'autunnale', autunnale: 'autunnale', autunnali: 'autunnale', autumn: 'autunnale', fall: 'autunnale',
};

/** Riconduce un termine al suo tag stagionale canonico, se applicabile. */
function canon(term) {
  return SEASON_SYNONYMS[norm(term)] ?? term;
}

/** Il recipe ha un tag che combacia (morfologicamente) col termine. */
function matchesTag(recipe, term) {
  const c = canon(term);
  return (recipe.tags ?? []).some((t) => looseMatch(t, c));
}

function matchesIngredient(recipe, ingredient) {
  const needle = norm(ingredient);
  const inIngredients = recipe.ingredients.some((ing) => norm(ing).includes(needle));
  return inIngredients || matchesTag(recipe, ingredient);
}

/**
 * Ogni token deve comparire nel titolo/descrizione/categoria (anche in forma
 * compatta, così "karaage" trova "Kara-Age") o combaciare con un tag.
 */
function matchesQuery(recipe, tokens) {
  const text = norm([recipe.title, recipe.description, recipe.category, recipe.category_jp].filter(Boolean).join(' '));
  const textCompact = text.replace(/[^a-z0-9]+/g, '');
  return tokens.every((t) => {
    const c = compact(t);
    return text.includes(norm(t)) || (c && textCompact.includes(c)) || matchesTag(recipe, t);
  });
}

/**
 * La categoria combacia col nome italiano ("Fritti") o con la classe
 * giapponese ("Agemono", "揚げ物"), in qualunque maiuscolo.
 */
function matchesCategory(recipe, category) {
  const c = category.toLowerCase();
  if (recipe.category?.toLowerCase() === c) return true;
  return (recipe.category_jp ?? '').toLowerCase().split(' ').includes(c);
}

/** Punteggio di rilevanza del titolo rispetto alla query (più alto = migliore). */
function titleScore(recipe, q, tokens) {
  const title = compact(recipe.title);
  const qc = compact(q);
  let s = tokens.filter((t) => compact(t) && title.includes(compact(t))).length; // # token nel titolo
  if (title === qc) s += 100; // titolo identico alla query (es. "Dashi", "karaage")
  else if (qc && title.startsWith(qc)) s += 50; // titolo inizia con la query
  return s;
}

/** Path della ricetta senza slash iniziali/finali: "ricette/gyoza". */
function urlPath(url) {
  return url.replace(/^https?:\/\/[^/]+/, '').replace(/^\/+|\/+$/g, '');
}

/**
 * Risolve un identificativo in una ricetta: URL o path ("/ricette/gyoza/"),
 * slug ("gyoza", "bieta-gialla-ohitashi") o nome ("Bieta gialla ohitashi").
 * Prima i match esatti; se mancano, la ricetta più rilevante della ricerca
 * testuale (matched_by: 'search', da segnalare all'utente).
 */
function resolveRecipe(id) {
  const raw = id.trim();
  if (!raw) return null;
  const all = knowledge.ricette;
  if (raw.includes('/')) {
    const p = urlPath(raw);
    const hit = all.find((r) => urlPath(r.url) === p);
    if (hit) return { recipe: hit, matched_by: 'url' };
  }
  const c = compact(raw.replace(/^https?:\/\/[^/]+/, '').replace(/^\/+|\/+$/g, '').split('/').pop());
  if (!c) return null;
  const bySlug = all.find((r) => compact(urlPath(r.url).split('/').pop()) === c);
  if (bySlug) return { recipe: bySlug, matched_by: 'slug' };
  const byTitle = all.find((r) => compact(r.title) === c);
  if (byTitle) return { recipe: byTitle, matched_by: 'title' };
  const tokens = raw.toLowerCase().split(/\s+/).filter(Boolean);
  const candidates = all.filter((r) => matchesQuery(r, tokens) || compact(r.title).includes(c));
  if (!candidates.length) return null;
  candidates.sort((a, b) => titleScore(b, raw, tokens) - titleScore(a, raw, tokens) || a.title.length - b.title.length);
  return { recipe: candidates[0], matched_by: 'search' };
}

/** Ricetta completa per la risposta JSON. */
function recipeOut(r, servings) {
  return {
    title: r.title,
    description: r.description,
    url: r.url,
    image: r.image,
    category: r.category,
    category_jp: r.category_jp ?? null,
    tags: r.tags,
    recipeYield: r.recipeYield ?? null,
    ingredients: r.ingredients,
    instructions: r.instructions,
    videos: r.videos ?? [],
    ...(servings ? { servings_note: servingsNote(r, servings) } : {}),
  };
}

const JSON_HEADERS = {
  ...CORS,
  'Content-Type': 'application/json',
  'Cache-Control': 'public, max-age=300',
};

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: CORS, body: '' };
  }

  const params = event.queryStringParameters ?? {};

  // Lookup puntuale: id=slug|url|nome, più valori separati da "|".
  if (params.id) {
    const servingsById = params.servings ? parseInt(params.servings, 10) : null;
    const ids = params.id.split('|').map((s) => s.trim()).filter(Boolean).slice(0, 12);
    const results = [];
    const notFound = [];
    for (const id of ids) {
      const hit = resolveRecipe(id);
      if (!hit) notFound.push(id);
      else if (!results.some((r) => r.url === hit.recipe.url)) {
        results.push({ ...recipeOut(hit.recipe, servingsById), requested: id, matched_by: hit.matched_by });
      }
    }
    return {
      statusCode: 200,
      headers: JSON_HEADERS,
      body: JSON.stringify({ total: results.length, returned: results.length, servings: servingsById, results, not_found: notFound }),
    };
  }

  const q = (params.q ?? '').trim();
  const ingredient = (params.ingredient ?? '').trim();
  const tag = (params.tag ?? '').trim();
  const category = (params.category ?? '').trim().toLowerCase();
  const servings = params.servings ? parseInt(params.servings, 10) : null;
  const limit = Math.min(parseInt(params.limit ?? '10', 10) || 10, 30);

  const tokens = q ? q.toLowerCase().split(/\s+/).filter(Boolean) : [];

  // Testo libero: Algolia dà le pagine pertinenti (tollera refusi e parole
  // attaccate); teniamo quelle che sono ricette del knowledge base, nel suo
  // ordine. Il match locale si aggiunge per le ricette non ancora indicizzate
  // (il crawler gira dopo il deploy) e fa da ripiego se Algolia non risponde.
  let algoliaRank = null;
  if (tokens.length) {
    const urls = await algoliaPageUrls(q);
    if (urls) {
      algoliaRank = new Map();
      urls.forEach((u, i) => {
        const p = urlPath(u);
        if (!algoliaRank.has(p)) algoliaRank.set(p, i);
      });
    }
  }
  const rankOf = (r) => algoliaRank?.get(urlPath(r.url)) ?? Infinity;

  let results = knowledge.ricette.filter((r) => {
    if (tokens.length && rankOf(r) === Infinity && !matchesQuery(r, tokens)) return false;
    if (ingredient && !matchesIngredient(r, ingredient)) return false;
    if (tag && !matchesTag(r, tag)) return false;
    if (category && !matchesCategory(r, category)) return false;
    return true;
  });

  // Rilevanza: match nel titolo prima (bonus per match esatto / iniziale),
  // poi l'ordine di Algolia, poi i soli match locali.
  if (tokens.length) {
    results.sort(
      (a, b) =>
        titleScore(b, q, tokens) - titleScore(a, q, tokens) ||
        rankOf(a) - rankOf(b) ||
        a.title.length - b.title.length,
    );
  }

  const totalMatches = results.length;

  results = results.slice(0, limit).map((r) => recipeOut(r, servings));

  return {
    statusCode: 200,
    headers: JSON_HEADERS,
    body: JSON.stringify({
      total: totalMatches,
      returned: results.length,
      servings: servings ?? null,
      ...(tokens.length ? { search_engine: algoliaRank ? 'algolia' : 'local' } : {}),
      results,
    }),
  };
};
