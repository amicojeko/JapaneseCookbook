import React from 'react';
import {useDocById, useLayoutDoc} from '@docusaurus/plugin-content-docs/client';
import DocCard from './DocCard';
import DocCardGrid from './DocCardGrid';

interface DocByIdCardProps {
  id: string;
  headingAs?: 'h3' | 'h4';
}

/**
 * Renderizza una singola card recuperando title/description/permalink
 * direttamente dai metadata del doc Docusaurus, senza duplicarli.
 *
 * Se l'id non esiste, useDocById throws con un errore descrittivo. Va bene
 * per MVP: se passi un id sbagliato il build fallisce subito con il nome
 * del doc mancante.
 */
function DocByIdCard({id, headingAs}: DocByIdCardProps): React.ReactElement | null {
  const doc = useDocById(id);
  const layoutDoc = useLayoutDoc(id);
  if (!doc || !layoutDoc) return null;
  return (
    <DocCard
      headingAs={headingAs}
      doc={{
        id: doc.id,
        title: doc.title,
        description: doc.description,
        permalink: layoutDoc.path,
      }}
    />
  );
}

interface DocsByIdGridProps {
  /**
   * Lista di doc id (path file relativo a docs/, senza .md).
   * Es. 'ricette/agemono/kara-age', 'ricette/preparazioni_di_base/brodi/dashi'.
   */
  ids: string[];
  className?: string;
  /** Livello del titolo delle card: h4 quando la griglia sta sotto un h3. */
  cardHeading?: 'h3' | 'h4';
}

/**
 * Card grid driven by una lista di doc id. Ogni card recupera title,
 * description, permalink e immagine (via image-metadata.json) dai metadata
 * della pagina linkata — niente duplicazione di copy nel file della home.
 *
 * Per cambiare cosa appare nella home basta modificare la lista di id.
 *
 * Riusa DocCardGrid come wrapper per non duplicare markup/stili del grid.
 */
export default function DocsByIdGrid({
  ids,
  className,
  cardHeading,
}: DocsByIdGridProps): React.ReactElement {
  return (
    <DocCardGrid className={className}>
      {ids.map((id) => (
        <DocByIdCard key={id} id={id} headingAs={cardHeading} />
      ))}
    </DocCardGrid>
  );
}
