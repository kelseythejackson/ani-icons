// The site renders the repo's own Markdown, so the docs have one source of truth:
// docs/icons/*.md become the icon pages, and README.md (split by section, see
// src/lib/guide-split.mjs) plus angular/README.md become the /docs/ pages.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { guideLoader } from './lib/guide-split.mjs';

// The docs have no frontmatter (they read cleanly on GitHub); per-icon metadata
// lives in src/data/icons.ts and is checked against this collection at build time.
const noFrontmatter = z.object({}).strict();

export const collections = {
  icons: defineCollection({
    loader: glob({ pattern: '*.md', base: '../docs/icons' }),
    schema: noFrontmatter,
  }),
  docs: defineCollection({
    loader: guideLoader(),
    schema: z.object({
      title: z.string(),
      group: z.string(),
      description: z.string(),
      // Set when the page has live examples (see segmentsOf in guide-split.mjs)
      segments: z
        .array(
          z.union([
            z.object({ html: z.string() }),
            z.object({ example: z.string() }),
            z.object({ tabs: z.string(), lang: z.string(), code: z.string() }),
          ]),
        )
        .optional(),
    }),
  }),
};
