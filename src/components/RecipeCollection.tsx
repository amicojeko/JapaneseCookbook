import React from 'react';
import {RECIPE_INDEX, type RecipeIndexEntry} from '@site/src/data/recipe-data';
import DocsByIdGrid from './DocsByIdGrid';
import ItemListStructuredData from './ItemListStructuredData';

interface RecipeCollectionProps {
  /** Mostra le ricette che hanno almeno uno di questi tag. */
  tags: string[];
  /** Esclude le ricette che hanno uno di questi tag. */
  exclude?: string[];
  /** Solo le ricette di questa categoria (id cartella: gohanmono, agemono…). */
  category?: string;
  /** Livello del titolo delle card: h4 quando la griglia sta sotto un h3. */
  cardHeading?: 'h3' | 'h4';
  /** Emette solo lo schema ItemList, senza griglia. */
  structuredDataOnly?: boolean;
  /** Nome dello schema ItemList; di default nessuno. */
  name?: string;
}

function select(tags: string[], exclude: string[]): RecipeIndexEntry[] {
  return RECIPE_INDEX.filter(
    (r) => r.tags.some((t) => tags.includes(t)) && !r.tags.some((t) => exclude.includes(t)),
  );
}

/**
 * Pagina raccolta (Pesce, Carne, Antipasti, Vegane…): griglia di card delle
 * ricette che hanno uno dei tag indicati. I dati arrivano da RECIPE_INDEX,
 * generato dal prebuild, quindi una nuova ricetta col tag giusto compare qui
 * da sola.
 *
 * Le pagine divise per categoria non usano questo componente direttamente:
 * il frontmatter `recipe_groups` fa generare al prebuild il partial
 * `_gruppi.mdx`, con un titolo Markdown per categoria (così va nell'indice a
 * destra) e sotto `<RecipeCollection category="…" />`. Lo schema ItemList
 * della pagina intera lo emette una sola volta `structuredDataOnly`.
 */
export default function RecipeCollection({
  tags,
  exclude = [],
  category,
  cardHeading,
  structuredDataOnly = false,
  name,
}: RecipeCollectionProps): React.ReactElement {
  const all = select(tags, exclude);

  if (category) {
    return (
      <DocsByIdGrid
        ids={all.filter((r) => r.categoryId === category).map((r) => r.docId)}
        cardHeading={cardHeading}
      />
    );
  }

  const structuredData = (
    <ItemListStructuredData
      name={name}
      docs={all
        .filter((r) => r.permalink)
        .map((r) => ({id: r.docId, title: r.title, description: r.description, permalink: r.permalink!}))}
    />
  );

  if (structuredDataOnly) return structuredData;

  return (
    <>
      {structuredData}
      <DocsByIdGrid ids={all.map((r) => r.docId)} />
    </>
  );
}
