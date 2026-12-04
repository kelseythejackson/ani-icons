// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import docsPlugin from './src/lib/docs-plugin.mjs';
import pkg from '../package.json' with { type: 'json' };
import { existsSync } from 'node:fs';

// Astro doesn't load .env into its own config, so read site/.env here (see .env.example).
// Variables already set in the shell win.
const envFile = new URL('./.env', import.meta.url);
if (existsSync(envFile)) process.loadEnvFile(envFile);

// Set BASE to a sub-path when deploying somewhere like GitHub Pages (e.g. '/ani-icons/').
const BASE = process.env.BASE ?? '/';
// Links in the Markdown to repo files (src/…, angular/README.md, LICENSE) point here. Defaults to
// the package's repository; set REPO_URL='' to render them as plain text instead (e.g. for a fork).
const REPO_URL = process.env.REPO_URL ?? pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '');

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
