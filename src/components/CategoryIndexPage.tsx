import React, {useMemo} from 'react';
import {useCurrentSidebarCategory} from '@docusaurus/plugin-content-docs/client';
import type {PropSidebarItem, PropSidebarItemLink, PropSidebarItemCategory} from '@docusaurus/plugin-content-docs';
import type {DocCardDoc} from './DocCard';
import DocCardGrid from './DocCardGrid';
import ItemListStructuredData from './ItemListStructuredData';

// Questa pagina non ha bisogno di titolo/descrizione perché il template del doc li renderizza già.
export default function CategoryIndexPage(): React.ReactElement {
  const category = useCurrentSidebarCategory();

  const docs = useMemo<DocCardDoc[]>(() => {
    const items = category?.items ?? [];

    // Se la categoria contiene sotto-categorie, mostriamo quelle come card
    // (hub di navigazione). Es. /ricette/preparazioni_di_base/ → 4 card per
    // Brodi/Condimenti/Salse/Sushi anziché flatare tutti i doc nidificati.
    const isCategory = (i: PropSidebarItem): i is PropSidebarItemCategory => i.type === 'category';
    const categoryCard = (sub: PropSidebarItemCategory): DocCardDoc => {
      // L'href della category punta al suo index.md (se esiste). Da lì
      // ricaviamo anche il docId per il lookup dell'immagine.
      const indexLink = sub.items?.find(
        (it): it is PropSidebarItemLink => it.type === 'link' && it.href === sub.href,
      );
      const fallbackId = sub.href ? `${sub.href.replace(/^\//, '').replace(/\/$/, '')}/index` : '';
      return {
        id: indexLink?.docId ?? fallbackId,
        title: sub.label ?? '',
        description: (sub.customProps?.subtitle as string | undefined) ?? indexLink?.customProps?.subtitle as string | undefined,
        permalink: sub.href ?? '',
      };
    };
    const linkCard = (item: PropSidebarItemLink): DocCardDoc => ({
      id: item.docId ?? item.href,
      title: item.label ?? item.docId ?? item.href,
      description: item.customProps?.subtitle as string | undefined,
      permalink: item.href,
    });

    if (items.some(isCategory)) {
      // Una sotto-categoria senza index.md (es. "Per ingrediente" vista da
      // /ricette/) non ha una pagina a cui puntare: al suo posto mostriamo
      // le raccolte che contiene (Carne, Pesce…), che nel menu possono
      // essere sotto-categorie o semplici link al loro index.md.
      return items.filter(isCategory).flatMap((sub) =>
        sub.href
          ? [categoryCard(sub)]
          : (sub.items ?? []).flatMap((child) => {
              if (isCategory(child)) return child.href ? [categoryCard(child)] : [];
              return child.type === 'link' && !child.unlisted ? [linkCard(child as PropSidebarItemLink)] : [];
            }),
      );
    }

    // Caso base: la categoria contiene solo doc → flat-list di link.
    const flatten = (list: PropSidebarItem[]): PropSidebarItemLink[] =>
      list.flatMap((item) => {
        if (item.type === 'category') return flatten((item as PropSidebarItemCategory).items ?? []);
        return item.type === 'link' ? [item as PropSidebarItemLink] : [];
      });

    return flatten(items)
      .filter((item) => !item.unlisted)
      .map(linkCard);
  }, [category]);

  return (
    <>
      <ItemListStructuredData docs={docs} name={category?.label} />
      <DocCardGrid docs={docs} />
    </>
  );
}
