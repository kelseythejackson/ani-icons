import { getEntry, render } from 'astro:content';

/** The README, rendered, plus its H2s for navigation. */
export async function loadGuide() {
  const entry = await getEntry('guide', 'readme');
  if (!entry) throw new Error('README.md not found for the guide collection');
  const rendered = await render(entry);
  const sections = rendered.headings.filter((h) => h.depth === 2).map(({ slug, text }) => ({ slug, text }));
  return { entry, rendered, sections };
}
