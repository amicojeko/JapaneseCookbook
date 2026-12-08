/**
 * Swizzled da @docusaurus/theme-classic. Aggiunge <RecipeStructuredData />
 * (schema JSON-LD Recipe) accanto al markdown della pagina e, nelle ricette,
 * la riga <RecipeTagline /> (nome giapponese · sottotitolo) sotto l'H1.
 */

import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';
import MDXContent from '@theme/MDXContent';
import type {Props} from '@theme/DocItem/Content';
import RecipeStructuredData from '@site/src/components/RecipeStructuredData';
import FAQStructuredData from '@site/src/components/FAQStructuredData';
import RecipeTagline, {
  RecipeTaglineContext,
  useRecipeTaglineData,
} from '@site/src/components/RecipeTagline';

function useSyntheticTitle(): string | null {
  const {metadata, frontMatter, contentTitle} = useDoc();
  const shouldRender =
    !frontMatter.hide_title && typeof contentTitle === 'undefined';
  if (!shouldRender) {
    return null;
  }
  return metadata.title;
}

export default function DocItemContent({children}: Props): ReactNode {
  const {contentTitle} = useDoc();
  const syntheticTitle = useSyntheticTitle();
  const tagline = useRecipeTaglineData();
  // H1 scritto nel Markdown: la riga la aggiunge l'h1 di MDXComponents.
  const markdownTitleTagline =
    tagline && !syntheticTitle && contentTitle ? {...tagline, contentTitle} : null;
  return (
    <div className={clsx(ThemeClassNames.docs.docMarkdown, 'markdown')}>
      <RecipeStructuredData />
      <FAQStructuredData />
      {syntheticTitle && (
        <header>
          <Heading as="h1">{syntheticTitle}</Heading>
          {tagline && <RecipeTagline {...tagline} />}
        </header>
      )}
      <RecipeTaglineContext.Provider value={markdownTitleTagline}>
        <MDXContent>{children}</MDXContent>
      </RecipeTaglineContext.Provider>
    </div>
  );
}
