import { getCollection } from 'astro:content';
import { PAGES } from '../lib/guide-split.mjs';

export type DocLink = { id: string; title: string; group: string; url: string };

/** The site path of a docs page: 'index' is /docs/, the rest /docs/<id>/. */
export const docUrl = (id: string) => (id === 'index' ? 'docs/' : `docs/${id}/`);

/** Every docs page, in sidebar order (the order of PAGES in guide-split.mjs). */
export async function loadDocs(): Promise<DocLink[]> {
  const order = PAGES.map((p) => p.id);
  const entries = await getCollection('docs');
  return entries
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
    .map((e) => ({ id: e.id, title: e.data.title, group: e.data.group, url: docUrl(e.id) }));
}
