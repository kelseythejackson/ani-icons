// Accessibility and mobile checks over every page of the built docs site (site/dist):
//   - axe (WCAG 2.0/2.1/2.2 A and AA, including 2.5.8 target size) in light and dark, desktop and phone
//   - no sideways scrolling at 320, 375 and 768 px
//   - the site's own controls are at least 44×44 px on a phone (inline text links excepted)
// Fails on any finding. Needs `npm --prefix site run build` first, and Chromium (npm run test:setup).
//
//   npm run test:site
//   npm run test:site -- --pages /,/icons/heart/      a subset
import { readdir } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';
import { chromium } from 'playwright-core';
import { AxeBuilder } from '@axe-core/playwright';
import { staticServer, listen } from '../scripts/static-server.mjs';

const DIST = resolve(import.meta.dirname, '../site/dist');
const args = Object.fromEntries(
  process.argv
    .slice(2)
    .join(' ')
    .split(/\s*--/)
    .filter(Boolean)
    .map((a) => a.split(/[\s=]+/)),
);

/** Every built page, as a URL path */
async function pages(dir = DIST) {
  const out = [];
  for (const d of await readdir(dir, { withFileTypes: true })) {
    if (d.isDirectory()) out.push(...(await pages(join(dir, d.name))));
    else if (d.name === 'index.html')
      out.push('/' + relative(DIST, dir).split(sep).join('/') + (dir === DIST ? '' : '/'));
    else if (d.name === '404.html' && dir === DIST) out.push('/404.html'); // GitHub Pages' not-found page
  }
  return out.map((p) => p.replace(/^\/\//, '/'));
}

const PAGES = args.pages ? args.pages.split(',') : (await pages()).sort();
const VIEWS = [
  { name: 'desktop light', width: 1280, height: 900, colorScheme: 'light' },
  { name: 'desktop dark', width: 1280, height: 900, colorScheme: 'dark' },
  { name: 'phone light', width: 375, height: 812, colorScheme: 'light', touch: true },
];
const OVERFLOW_WIDTHS = [320, 375, 768];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const server = staticServer(DIST);
const base = await listen(server);
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));

/** rule → { help, pages: Set, nodes: Map(target → html) } */
const findings = new Map();
const add = (id, help, page, target, html) => {
  const f = findings.get(id) ?? { help, pages: new Set(), nodes: new Map() };
  f.pages.add(page);
  if (!f.nodes.has(target)) f.nodes.set(target, html.slice(0, 160));
  findings.set(id, f);
};

async function check(path) {
  for (const v of VIEWS) {
    const ctx = await browser.newContext({
      viewport: { width: v.width, height: v.height },
      colorScheme: v.colorScheme,
      hasTouch: !!v.touch,
      reducedMotion: 'reduce', // a steady page, so contrast is measured on settled colors
    });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'load' });
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    for (const r of violations)
      for (const n of r.nodes) add(`axe ${r.id}`, `${r.help} (${v.name})`, path, n.target.join(' > '), n.html);

    if (v.touch) {
      // Controls under 44×44 px. Links inside running text are exempt (WCAG 2.5.8's inline exception).
      const small = await page.evaluate(() => {
        const out = [];
        const all = (root) => [
          root,
          ...[...root.querySelectorAll('*')].flatMap((e) => (e.shadowRoot ? all(e.shadowRoot) : [])),
        ];
        for (const root of all(document))
          for (const el of root.querySelectorAll(
            'a[href], button, input, select, textarea, [role=button], [tabindex="0"]',
          )) {
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height || getComputedStyle(el).visibility === 'hidden') continue;
            if (el.matches('a') && el.closest('p, li, td, th, dd, blockquote, figcaption')) continue;
            if (r.width < 44 || r.height < 44) {
              const host = root.host ? root.host.localName + ' >>> ' : '';
              const id =
                host +
                el.localName +
                (el.className && typeof el.className === 'string'
                  ? '.' + el.className.trim().split(/\s+/).join('.')
                  : '');
              out.push([id, `${Math.round(r.width)}×${Math.round(r.height)}`, el.outerHTML]);
            }
          }
        return out;
      });
      for (const [id, size, html] of small)
        add(
          'target under 44×44 px (phone)',
          'Controls should be at least 44×44 px on touch screens',
          path,
          `${id} ${size}`,
          html,
        );
    }
    await ctx.close();
  }

  for (const width of OVERFLOW_WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 } });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'load' });
    const over = await page.evaluate(() => {
      const extra = document.documentElement.scrollWidth - innerWidth;
      if (extra <= 0) return null;
      // The widest offenders: elements whose right edge is past the viewport
      const wide = [...document.body.querySelectorAll('*')]
        .filter(
          (e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('[style*="overflow"], pre, table'),
        )
        .slice(0, 3)
        .map(
          (e) =>
            e.localName +
            (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : ''),
        );
      return { extra, wide };
    });
    if (over)
      add(
        `sideways scroll at ${width}px`,
        'The page scrolls sideways',
        path,
        `${over.extra}px: ${over.wide.join(', ')}`,
        '',
      );
    await ctx.close();
  }
}

// A few pages at a time
const queue = [...PAGES];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await check(queue.shift());
  }),
);
await browser.close();
server.close();

for (const [id, f] of findings) {
  console.log(`\n✗ ${id}: ${f.help}`);
  console.log(`  ${f.pages.size} page(s), e.g. ${[...f.pages].slice(0, 3).join(' ')}`);
  for (const [target, html] of [...f.nodes].slice(0, 8)) console.log(`    ${target}${html ? `\n      ${html}` : ''}`);
  if (f.nodes.size > 8) console.log(`    … and ${f.nodes.size - 8} more`);
}
console.log(
  findings.size
    ? `\n${findings.size} kind(s) of problem on ${PAGES.length} pages`
    : `\n✓ ${PAGES.length} pages: no accessibility or mobile layout problems found`,
);
process.exit(findings.size ? 1 : 0);
