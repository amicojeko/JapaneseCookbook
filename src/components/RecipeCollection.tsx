import React from 'react';
import Heading from '@theme/Heading';
import {RECIPE_CATEGORIES, RECIPE_INDEX, type RecipeIndexEntry} from '@site/src/data/recipe-data';
import DocsByIdGrid from './DocsByIdGrid';
import ItemListStructuredData from './ItemListStructuredData';

interface RecipeCollectionProps {
  /** Mostra le ricette che hanno almeno uno di questi tag. */
  tags: string[];
  /** Esclude le ricette che hanno uno di questi tag. */
  exclude?: string[];
  /** Divide la griglia in sezioni per categoria (Gohanmono, Shirumono…). */
  groupByCategory?: boolean;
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
 * da sola. Con `groupByCategory` le card sono divise per categoria, nello
 * stesso ordine del menu.
 */
export default function RecipeCollection({
  tags,
  exclude = [],
  groupByCategory = false,
  name,
}: RecipeCollectionProps): React.ReactElement {
  const recipes = select(tags, exclude);
  const structuredData = (
    <ItemListStructuredData
      name={name}
      docs={recipes
        .filter((r) => r.permalink)
        .map((r) => ({id: r.docId, title: r.title, description: r.description, permalink: r.permalink!}))}
    />
  );

  if (!groupByCategory) {
    return (
      <>
        {structuredData}
        <DocsByIdGrid ids={recipes.map((r) => r.docId)} />
      </>
    );
  }

  return (
    <>
      {structuredData}
      {RECIPE_CATEGORIES.map((c) => {
        const ids = recipes.filter((r) => r.categoryId === c.id).map((r) => r.docId);
        if (ids.length === 0) return null;
        return (
          <section key={c.id}>
            <Heading as="h3" id={`${tags[0]}-${c.id}`}>
              {c.name} <span lang="ja">{c.kanji}</span> – {c.label.toLowerCase()}
            </Heading>
            <DocsByIdGrid ids={ids} />
          </section>
        );
      })}
    </>
  );
}
