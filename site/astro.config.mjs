// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import docsPlugin from './src/lib/docs-plugin.mjs';

// Set BASE to a sub-path when deploying somewhere like GitHub Pages (e.g. '/ani-icons/').
const BASE = process.env.BASE ?? '/';
// Optional: links in the Markdown to repo files (src/…, angular/README.md, LICENSE) point here.
// Without it they render as plain text instead of broken links.
const REPO_URL = process.env.REPO_URL ?? '';

export default defineConfig({
  base: BASE,
  trailingSlash: 'always',
  markdown: {
    processor: satteri({ mdastPlugins: [docsPlugin({ base: BASE, repo: REPO_URL })] }),
    shikiConfig: { theme: 'github-dark-default' },
  },
  // The site reads the package one level up (dist/, themes/, docs/); let the dev server serve it.
  vite: { server: { fs: { allow: ['..'] } } },
});
