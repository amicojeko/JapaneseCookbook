import React, {type ComponentProps} from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import ImageComponent from '@site/src/components/ImageComponent';
import YouTubeVideo from '@site/src/components/YouTubeVideo';
import RecipeTagline, {useMarkdownTitleTagline} from '@site/src/components/RecipeTagline';

/**
 * H1 scritto nel Markdown di una ricetta: subito dopo, la riga nome
 * giapponese · sottotitolo (vedi RecipeTagline). Fuori dalle ricette il
 * contesto è vuoto e l'h1 resta quello originale.
 */
function H1(props: ComponentProps<typeof MDXComponents.h1>) {
  const tagline = useMarkdownTitleTagline(props.children);
  const OriginalH1 = MDXComponents.h1;
  if (!tagline) return <OriginalH1 {...props} />;
  return (
    <>
      <OriginalH1 {...props} />
      <RecipeTagline {...tagline} />
    </>
  );
}

export default {
  ...MDXComponents,
  h1: H1,
  ImageComponent,
  YouTubeVideo,
};
