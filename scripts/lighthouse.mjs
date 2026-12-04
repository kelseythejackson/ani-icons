// Lighthouse CI over the built docs site, with the assertions in lighthouserc.yml.
// Needs site/dist (`npm run test:site` builds it) and Chromium (`npm run test:setup`): it uses the
// Playwright Chromium the other tests use, unless CHROME_PATH points elsewhere.
//
//   npm run test:lighthouse
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';

if (!existsSync(new URL('../site/dist/index.html', import.meta.url))) {
  console.error('No site/dist: run `npm --prefix site run build` (or `npm run test:site`) first.');
  process.exit(1);
}
const env = { ...process.env, CHROME_PATH: process.env.CHROME_PATH || chromium.executablePath() };
// Pinned, and run through npx so its ~200 dependencies stay out of everyone's npm ci
const { status } = spawnSync('npx', ['-y', '@lhci/cli@0.16.1', 'autorun'], { stdio: 'inherit', env });
process.exit(status ?? 1);
