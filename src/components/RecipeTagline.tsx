import React, {createContext, useContext, type ReactNode} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

/**
 * Riga sotto l'H1 delle ricette: nome in scrittura giapponese (frontmatter
 * `nome_giapponese`) + cosa è il piatto in italiano
 * (`sidebar_custom_props.subtitle`). Es. «担々麺 · Ramen piccante al sesamo».
 * È testo HTML vero: serve ai lettori e a Google per capire il nome originale
 * usato come titolo.
 */

export interface TaglineData {
  nomeGiapponese?: string;
  subtitle?: string;
}

function str(v: unknown): string | undefined {
  return typeof v === 'string' && v.trim() ? v.trim() : undefined;
}

/**
 * Dati della riga per la pagina corrente, o null se la pagina non è una
 * ricetta (un doc sotto docs/ricette/ con `ingredients` nel frontmatter: le
 * pagine ingrediente hanno anche loro `ingredients`) o non ha niente da mostrare.
 */
export function useRecipeTaglineData(): TaglineData | null {
  const {frontMatter, metadata} = useDoc();
  const fm = frontMatter as Record<string, unknown>;
  if (!metadata.id.startsWith('ricette/') || !Array.isArray(fm.ingredients) || fm.hide_title) return null;
  const props = (fm.sidebar_custom_props ?? {}) as Record<string, unknown>;
  const data = {nomeGiapponese: str(fm.nome_giapponese), subtitle: str(props.subtitle)};
  return data.nomeGiapponese || data.subtitle ? data : null;
}

/**
 * Per le pagine con un H1 scritto nel Markdown (`contentTitle`): DocItem/Content
 * mette qui la riga e il testo del titolo, e l'`h1` di MDXComponents la rende
 * subito dopo l'H1 il cui testo coincide con `contentTitle`.
 */
export const RecipeTaglineContext = createContext<(TaglineData & {contentTitle: string}) | null>(null);

export function useMarkdownTitleTagline(children: ReactNode): TaglineData | null {
  const ctx = useContext(RecipeTaglineContext);
  return ctx && children === ctx.contentTitle ? ctx : null;
}

export default function RecipeTagline({nomeGiapponese, subtitle}: TaglineData): ReactNode {
  return (
    <p className="recipe-tagline">
      {nomeGiapponese && <span lang="ja">{nomeGiapponese}</span>}
      {nomeGiapponese && subtitle && (
        <span className="recipe-tagline__sep" aria-hidden="true">
          {' · '}
        </span>
      )}
      {subtitle}
    </p>
  );
}
