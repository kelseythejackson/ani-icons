// Runs the self-checking test pages in tests/ in real browsers (Playwright) and fails if
// any check fails or a page throws. Each page publishes window.__results and sets
// document.title = 'done'.
//
//   npm test                                   every page, Chromium + Firefox + WebKit
//   npm test -- --engines chromium --pages core,playback
//
// Needs `npm run build` first. Browsers: `npx playwright-core install chromium firefox webkit`
// (CI does this); locally an installed Google Chrome is used if Playwright's Chromium isn't.
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { chromium, firefox, webkit } from 'playwright-core';

const ROOT = resolve(import.meta.dirname, '..');
const args = Object.fromEntries(
  process.argv
    .slice(2)
    .join(' ')
    .split(/\s*--/)
    .filter(Boolean)
    .map((a) => a.split(/[\s=]+/)),
);
const PAGES = (
  args.pages ??
  (await readdir(resolve(ROOT, 'tests')))
    .filter((f) => f.endsWith('.html'))
    .map((f) => f.slice(0, -5))
    .join(',')
).split(',');
const ENGINES = (args.engines ?? 'chromium,firefox,webkit').split(',');
const TIMEOUT = 300_000;

const TYPES = {
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
};
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  try {
    const file = resolve(ROOT, '.' + path);
    if (!file.startsWith(ROOT)) throw new Error('outside root');
    const body = await readFile(file);
    res
      .writeHead(200, {
        'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
        'cache-control': 'no-store',
      })
      .end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const launchers = {
  chromium: async () => {
    try {
      return await chromium.launch();
    } catch {
      return chromium.launch({ channel: 'chrome' });
    }
  },
  firefox: () => firefox.launch(),
  webkit: () => webkit.launch(),
};

let failed = 0;
const summary = [];
try {
  for (const engine of ENGINES) {
    const browser = await launchers[engine]();
    try {
      for (const name of PAGES) {
        const page = await browser.newPage({ viewport: { width: 1000, height: 800 } });
        const errors = [];
        page.on('pageerror', (e) => errors.push(String(e)));
        const started = Date.now();
        let r = null;
        try {
          await page.goto(`${base}/tests/${name}.html`);
          await page.waitForFunction(() => document.title === 'done', null, { timeout: TIMEOUT });
          r = await page.evaluate(() => window.__results);
        } catch (e) {
          errors.push(`did not finish: ${e.message.split('\n')[0]}`);
        }
        const secs = ((Date.now() - started) / 1000).toFixed(1);
        const fails = r ? r.results.filter((x) => !x.ok) : [];
        const ok = r && !fails.length && !errors.length;
        if (!ok) failed++;
        summary.push(
          `${ok ? '✓' : '✗'} ${engine.padEnd(8)} ${name.padEnd(9)} ${r ? `${r.passed}/${r.total}` : '—'}  (${secs}s)`,
        );
        for (const f of fails) summary.push(`    ✗ ${f.name}\n      ${f.got.slice(0, 400)}`);
        for (const e of errors) summary.push(`    ! ${e.slice(0, 400)}`);
        console.log(summary.slice(-1 - fails.length - errors.length).join('\n'));
        await page.close();
      }
    } finally {
      await browser.close();
    }
  }
} finally {
  server.close();
}
console.log(failed ? `\n${failed} page run(s) failed` : `\nAll ${ENGINES.length * PAGES.length} page runs passed`);
process.exit(failed ? 1 : 0);
