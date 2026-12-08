/**
 * Swizzled (eject) da @docusaurus/theme-classic.
 *
 * Il frontmatter `seo_title` sostituisce `title` solo nei metadati per Google
 * e i social (<title>, og:title; twitter:title non è impostato e X ricade su
 * og:title). H1, menu, card e breadcrumb continuano a usare `title`, cioè il
 * nome originale del piatto. Il suffisso " · Pagine Giappe" lo aggiunge
 * PageMetadata con il titleDelimiter del sito. Senza `seo_title` il
 * comportamento è quello originale.
 */

import React, {type ReactNode} from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

export default function DocItemMetadata(): ReactNode {
  const {metadata, frontMatter, assets} = useDoc();
  const seoTitle = (frontMatter as {seo_title?: unknown}).seo_title;
  return (
    <PageMetadata
      title={typeof seoTitle === 'string' && seoTitle.trim() ? seoTitle.trim() : metadata.title}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
  );
}
