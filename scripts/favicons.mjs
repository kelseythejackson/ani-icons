// The docs site's favicons, from one definition (the Figma file's "Favicon" page draws the same):
// the ink heart (the heart icon's own path) on the bubblegum tile.
//   favicon.svg            16/32 px in browser tabs. In a light browser theme it adds a 1px deeper-pink
//                          edge, since bubblegum alone is 2.1:1 on white; a dark theme doesn't need it (7.7:1)
//   favicon.ico            16 + 32 px, for browsers without SVG favicons (Safari)
//   apple-touch-icon.png   180 px, full bleed (iOS rounds the corners)
//   icon-192.png, icon-512.png   web app manifest (site.webmanifest), maskable: the heart stays in the 80% safe zone
// Writes to site/public. Needs Chromium (npm run test:setup).
//
//   node scripts/favicons.mjs
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const OUT = new URL('../site/public/', import.meta.url);
const HEART =
  'M12 20c-3-2.2-8.25-5.5-8.25-10.25a4.4 4.4 0 0 1 8.25-2.15 4.4 4.4 0 0 1 8.25 2.15c0 4.75-5.25 8.05-8.25 10.25Z';
const GUM = '#ff8fc7';
const INK = '#1b1446';
const EDGE = '#d94a8f'; // 3.9:1 on white

/** The heart, `w` wide, centered in an `s` square (its path is 16.5 wide, centered near 12, 12.1) */
const heart = (s, w) =>
  `<path fill="${INK}" transform="translate(${s / 2} ${s / 2}) scale(${+(w / 16.5).toFixed(4)}) translate(-12 -12.1)" d="${HEART}"/>`;

/** The tab icon: rounded tile, with the edge drawn when `edge` is true (or left to the media query when 'auto') */
const tile = (s, rx, w, edge) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">` +
  (edge === 'auto' ? '<style>@media (prefers-color-scheme:dark){.e{display:none}}</style>' : '') +
  `<rect width="${s}" height="${s}" rx="${rx}" fill="${GUM}"/>` +
  (edge
    ? `<rect class="e" x=".5" y=".5" width="${s - 1}" height="${s - 1}" rx="${rx - 0.5}" fill="none" stroke="${EDGE}"/>`
    : '') +
  heart(s, w) +
  '</svg>';

/** Full-bleed square for home-screen and manifest icons */
const square = (s, w) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><rect width="${s}" height="${s}" fill="${GUM}"/>${heart(s, w)}</svg>`;

// The 16 px drawing is its own (bigger heart, tighter corners); the 32 serves 32 px and 2× 16 px
const tab32 = (edge) => tile(32, 9, 20, edge);
const tab16 = (edge) => tile(16, 4.5, 11.5, edge);

const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const page = await browser.newPage();
const png = async (svg, s) => {
  await page.setViewportSize({ width: s, height: s });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block}</style>${svg}`);
  return page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: s, height: s } });
};

/** An .ico holding PNG images (supported everywhere .ico is) */
const ico = (images) => {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2); // type: icon
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    head[e] = size; // width (0 would mean 256)
    head[e + 1] = size;
    head.writeUInt16LE(1, e + 4); // color planes
    head.writeUInt16LE(32, e + 6); // bits per pixel
    head.writeUInt32LE(data.length, e + 8);
    head.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map((im) => im.data)]);
};

// The SVG favicon is drawn at 32 and scaled by the browser; .ico gets the hand-tuned 16.
// Both raster tab icons keep the edge: Safari shows them on light and dark tab bars alike.
await writeFile(new URL('favicon.svg', OUT), tab32('auto') + '\n');
await writeFile(
  new URL('favicon.ico', OUT),
  ico([
    { size: 16, data: await png(tab16(true), 16) },
    { size: 32, data: await png(tab32(true), 32) },
  ]),
);
await writeFile(new URL('apple-touch-icon.png', OUT), await png(square(180, 100), 180));
await writeFile(new URL('icon-192.png', OUT), await png(square(192, 94), 192));
await writeFile(new URL('icon-512.png', OUT), await png(square(512, 250), 512));
await browser.close();
console.log('Wrote favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png and icon-512.png to site/public/');
