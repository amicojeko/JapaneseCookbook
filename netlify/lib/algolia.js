'use strict';

/**
 * Client minimo per l'indice Algolia DocSearch di paginegiappe.it.
 * Stesse credenziali di docusaurus.config.ts (search-only key pubblica).
 * Vive fuori da netlify/functions/ così non diventa una function a sé:
 * esbuild lo include nelle function che lo richiedono.
 */

const ALGOLIA_APP_ID = '9DWNYPKJD0';
const ALGOLIA_SEARCH_KEY = 'b31d01c5282cee1939baf74e884ce829';
const ALGOLIA_INDEX = 'ricettegiapponesi';

/**
 * URL base delle pagine (senza #anchor), nell'ordine di rilevanza di Algolia,
 * senza duplicati. Ritorna null se Algolia non risponde o va in timeout:
 * il chiamante ripiega sulla ricerca locale.
 */
async function algoliaPageUrls(query, { hitsPerPage = 100, timeoutMs = 2500 } = {}) {
  try {
    const res = await fetch(`https://${ALGOLIA_APP_ID}-dsn.algolia.net/1/indexes/${ALGOLIA_INDEX}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Algolia-Application-Id': ALGOLIA_APP_ID,
        'X-Algolia-API-Key': ALGOLIA_SEARCH_KEY,
      },
      body: JSON.stringify({
        query,
        hitsPerPage,
        attributesToRetrieve: ['url'],
        attributesToHighlight: [],
        attributesToSnippet: [],
        distinct: 1,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return [...new Set((data.hits ?? []).map((h) => (h.url ?? '').split('#')[0]).filter(Boolean))];
  } catch {
    return null;
  }
}

module.exports = { ALGOLIA_APP_ID, ALGOLIA_SEARCH_KEY, ALGOLIA_INDEX, algoliaPageUrls };
