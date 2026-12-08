import React from 'react';
import Head from '@docusaurus/Head';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {RECIPE_DATA, type RecipeData} from '@site/src/data/recipe-data';

const FALLBACK_SITE_URL = 'https://paginegiappe.it';
// Schema.org Recipe richiede `image` per la validazione di Google: senza
// immagine la ricetta viene scartata dal rich result. Quando il frontmatter
// non specifica un'immagine, ricadiamo sul social media card del sito.
const FALLBACK_IMAGE = '/img/social_media_card.png';
const AUTHOR = {
  '@type': 'Person',
  name: 'Stefano Guglielmetti',
  url: 'https://paginegiappe.it/',
};

function absoluteUrl(siteUrl: string, p: string | null | undefined): string | undefined {
  if (!p) return undefined;
  if (/^https?:\/\//i.test(p)) return p;
  return siteUrl.replace(/\/$/, '') + (p.startsWith('/') ? p : '/' + p);
}

/** Aggiunge trailing slash alle pagine HTML (coerente con trailingSlash: true). */
function withTrailingSlash(p: string): string {
  return p.endsWith('/') ? p : p + '/';
}

function normalizePath(p: string): string {
  return p.replace(/\/+$/, '');
}

/**
 * Costruisce un VideoObject schema.org riusando metadata della ricetta
 * (name/description) e generando thumbnail YouTube + URL embed/content
 * dal videoId. uploadDate non e' disponibile senza YouTube Data API,
 * usiamo dateModified come fallback (Google lo accetta).
 */
function buildVideoObject(
  videoId: string,
  recipe: RecipeData,
  uploadDate: string | undefined,
): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    '@type': 'VideoObject',
    name: recipe.title,
    description: recipe.description,
    thumbnailUrl: [`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`],
    contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
  };
  if (uploadDate) obj.uploadDate = uploadDate;
  return obj;
}

function normalizeName(s: string): string {
  return s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9぀-鿿]+/g, '');
}

/**
 * Altri nomi del piatto per `alternateName`: il nome in scrittura giapponese
 * (担々麺) e la parte di `seo_title` prima dei due punti, se è diversa dal
 * nome originale ("Bietola alla giapponese (ohitashi)"). Il sottotitolo del
 * menu non va qui: spesso è uno slogan ("Il cavolo che ti crea dipendenza"),
 * non un nome del piatto. Se seo_title inizia col nome originale
 * ("Gyoza: ricetta…") quella parte ripeterebbe `name` e viene scartata.
 */
function alternateNames(data: RecipeData): string[] {
  const names: string[] = [];
  const seen = new Set([normalizeName(data.title)]);
  const add = (n: string | null | undefined) => {
    const v = n?.trim();
    if (!v || seen.has(normalizeName(v))) return;
    seen.add(normalizeName(v));
    names.push(v);
  };
  add(data.nomeGiapponese);
  if (data.seoTitle?.includes(':')) add(data.seoTitle.split(':')[0]);
  return names;
}

function buildRecipeSchema(
  data: RecipeData,
  permalink: string,
  siteUrl: string,
  dateModified: string | undefined,
): Record<string, unknown> {
  const keywordParts = [...data.recipeKeywords, 'ricetta giapponese', 'cucina giapponese'];
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: data.title,
    description: data.description,
    url: absoluteUrl(siteUrl, withTrailingSlash(permalink)),
    author: AUTHOR,
    recipeCuisine: 'Giapponese',
    keywords: keywordParts.join(', '),
  };
  const altNames = alternateNames(data);
  if (altNames.length > 0) schema.alternateName = altNames.length === 1 ? altNames[0] : altNames;
  const imageUrl = absoluteUrl(siteUrl, data.image) ?? absoluteUrl(siteUrl, FALLBACK_IMAGE);
  if (imageUrl) schema.image = [imageUrl];
  if (data.recipeCategory) schema.recipeCategory = data.recipeCategory;
  if (data.recipeYield) schema.recipeYield = data.recipeYield;
  if (data.recipeIngredient.length > 0) schema.recipeIngredient = data.recipeIngredient;
  if (data.instructionSteps.length > 0) {
    const pageUrl = absoluteUrl(siteUrl, withTrailingSlash(permalink));
    schema.recipeInstructions = data.instructionSteps.map((step) => ({
      '@type': 'HowToStep',
      name: step.name,
      text: step.text,
      url: `${pageUrl}#${step.anchor}`,
    }));
  }
  if (data.datePublished) schema.datePublished = data.datePublished;
  if (dateModified) schema.dateModified = dateModified;
  if (data.videoIds.length > 0) {
    schema.video = data.videoIds.map((id) => buildVideoObject(id, data, dateModified));
  }
  return schema;
}

/**
 * Inietta lo schema JSON-LD `Recipe` nelle pagine ricetta sotto /ricette/.
 * Attivo su tutte le pagine il cui docId e' presente in RECIPE_DATA
 * (popolato dal prebuild script per ogni file md sotto docs/ricette/
 * che ha sezioni "Ingredienti" o "Preparazione" parsabili).
 */
export default function RecipeStructuredData(): React.ReactElement | null {
  const {siteConfig} = useDocusaurusContext();
  const {metadata} = useDoc();
  const siteUrl = siteConfig.url || FALLBACK_SITE_URL;

  const data = RECIPE_DATA[metadata.id];
  if (!data) return null;

  const dateModified = metadata.lastUpdatedAt
    ? new Date(metadata.lastUpdatedAt).toISOString()
    : undefined;

  const schema = buildRecipeSchema(data, metadata.permalink, siteUrl, dateModified);

  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Head>
  );
}
