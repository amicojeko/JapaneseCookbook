/**
 * Doppia categoria per le ricette (frontmatter `also_in`).
 *
 * Una ricetta vive in una sola cartella di docs/ricette/ (la categoria
 * principale: decide breadcrumb, pagina precedente/successiva e
 * recipeCategory). Con `also_in: [aemono]` compare anche nella categoria
 * `aemono` del menu e nella sua griglia di card, come item `ref`: stessa
 * URL, nessuna pagina duplicata.
 *
 * Il valore è il nome della cartella della categoria (es. `aemono`,
 * `condimenti` per docs/ricette/preparazioni_di_base/condimenti/).
 */

type Item = {
  type: string;
  id?: string;
  items?: Item[];
  link?: {type: string; id?: string};
  label?: string;
};

type Doc = {
  id: string;
  title: string;
  frontMatter: Record<string, unknown>;
};

/** `ricette/aemono/index` → `aemono` */
function folderOfIndex(id: string): string | undefined {
  const parts = id.split('/');
  return parts[parts.length - 1] === 'index' ? parts[parts.length - 2] : undefined;
}

export function addAlsoInRefs<T>(items: T[], docs: Doc[]): T[] {
  const targets = new Map<string, Item>();
  const visit = (list: Item[]) => {
    for (const item of list) {
      if (item.type !== 'category') continue;
      const folder = item.link?.type === 'doc' && item.link.id ? folderOfIndex(item.link.id) : undefined;
      if (folder) targets.set(folder, item);
      visit(item.items ?? []);
    }
  };
  visit(items as Item[]);

  // Etichetta mostrata nel menu: sidebar_label se presente, altrimenti title.
  const titleById = new Map(
    docs.map((d) => [d.id, typeof d.frontMatter.sidebar_label === 'string' ? d.frontMatter.sidebar_label : d.title]),
  );
  const touched = new Set<Item>();

  for (const doc of docs) {
    const alsoIn = doc.frontMatter.also_in;
    if (!Array.isArray(alsoIn)) continue;
    for (const folder of alsoIn) {
      const category = targets.get(String(folder));
      if (!category) {
        throw new Error(`also_in: la categoria "${folder}" usata in ${doc.id} non esiste in docs/ricette/`);
      }
      category.items = [...(category.items ?? []), {type: 'ref', id: doc.id}];
      touched.add(category);
    }
  }

  // Le ricette aggiunte vanno in ordine alfabetico insieme alle altre.
  const label = (item: Item) =>
    item.type === 'doc' || item.type === 'ref' ? titleById.get(item.id ?? '') ?? item.id ?? '' : item.label ?? '';
  for (const category of touched) {
    category.items = [...(category.items ?? [])].sort((a, b) => label(a).localeCompare(label(b), 'it'));
  }

  return items;
}
