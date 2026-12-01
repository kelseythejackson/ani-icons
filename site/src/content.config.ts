// The site renders the repo's own Markdown, so the docs have one source of truth:
// docs/icons/*.md become the icon pages and README.md becomes the guide.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The docs have no frontmatter (they read cleanly on GitHub); per-icon metadata
// lives in src/data/icons.ts and is checked against this collection at build time.
const noFrontmatter = z.object({}).strict();

export const collections = {
  icons: defineCollection({
    loader: glob({ pattern: '*.md', base: '../docs/icons' }),
    schema: noFrontmatter,
  }),
  guide: defineCollection({
    loader: glob({ pattern: 'README.md', base: '..' }),
    schema: noFrontmatter,
  }),
};
