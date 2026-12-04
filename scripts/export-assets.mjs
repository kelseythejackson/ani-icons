// Batch-exports every icon to static and animated files, using the same
// ani-icons/export code the docs site's download buttons use, run in a real
// browser (Playwright), plus ffmpeg for video.
//
//   npm run export                         all icons, all formats → exports/
//   npm run export -- --icons heart,bell --size 128 --style ink --formats gif,mp4
//
// Options
//   --out <dir>        output folder (default: exports)
//   --icons <a,b>      icon names (default: all)
//   --size <px>        icon size in CSS px (default: 96); files are rendered at 2× (see --scale)
//   --scale <n>        pixel density for PNG / animated / video (default: 2)
//   --style <name>     line | ink | both (default: line). --theme and "default" still work (older names)
//   --formats <a,b>    svg,png,gif,apng,webp,lottie,mp4,webm,mov (default: all)
//   --no-reduced       skip the reduced-motion versions of gif/apng/webp/lottie
//   --background <c>   solid color for GIF and MP4 (default: #ffffff)
//   --browser <name>   chrome | chromium | firefox | webkit (default: chrome, then the others)
//
// Needs: `npm run build` first; ffmpeg on PATH for mp4/webm/mov (skipped with a
// warning otherwise); a Playwright browser (your installed Chrome works; or run
// `npx playwright install chromium`).
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { spawn, spawnSync } from 'node:child_process';
import { extname, join, resolve } from 'node:path';
import { chromium, firefox, webkit } from 'playwright-core';

const ROOT = resolve(import.meta.dirname, '..');
const args = parseArgs(process.argv.slice(2));
const OUT = resolve(ROOT, args.out ?? 'exports');
const SIZE = +(args.size ?? 96);
const SCALE = +(args.scale ?? 2);
const BG = args.background ?? '#ffffff';
// Styles to export. --theme and "default" are the older names for --style and "line"
const STYLE = (args.style ?? args.theme ?? 'line').replace(/^default$/, 'line');
const STYLES = STYLE == 'both' ? ['line', 'ink'] : [STYLE];
const FORMATS = new Set((args.formats ?? 'svg,png,gif,apng,webp,lottie,mp4,webm,mov').split(','));
const REDUCED = !args['no-reduced'];
const meta = JSON.parse(await readFile(join(ROOT, 'meta.json'), 'utf8'));
const ICONS = args.icons ? args.icons.split(',') : meta.icons.map((i) => i.name);

// Static states worth a file: the resting look, plus the "on" look where it differs
const STATIC = {
  check: [['', { active: '' }]], // hidden at rest
  alert: [['', { active: '' }]],
  download: [
    ['', {}],
    ['-done', { done: '' }],
  ],
  upload: [
    ['', {}],
    ['-done', { done: '' }],
  ],
  back: [['', {}]],
  undo: [['', {}]],
  edit: [['', {}]],
  external: [['', {}]],
  logout: [['', {}]],
  attach: [['', {}]],
  close: [['', {}]],
  camera: [['', {}]],
  mail: [['', {}]],
  home: [['', {}]],
  skip: [['', {}]],
  spinner: [['', {}]],
  progress: [['', { value: '65' }]],
};
const staticStates = (n) =>
  STATIC[n] ?? [
    ['', {}],
    ['-on', { active: '' }],
  ];

const hasFfmpeg = spawnSync('ffmpeg', ['-version']).status === 0;
const VIDEO = ['mp4', 'webm', 'mov'].filter((f) => FORMATS.has(f));
if (VIDEO.length && !hasFfmpeg) console.warn(`! ffmpeg not found: skipping ${VIDEO.join(', ')}`);

// ---- A tiny static server for the repo (module imports need http, not file://) ----
const TYPES = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
};
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/themes/ink.css">
<style>body{margin:0;color:#1c2554;background:transparent}#ink{color:#141414}</style></head>
<body><div id="plain"></div><div id="ink" class="ani-ink"></div>
<script type="module">
  import '/dist/index.js';
  import * as ex from '/dist/export.js';
  const b64 = async (blob) => { const u = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };
  window.__make = (name, attrs, theme) => { const el = document.createElement('ani-' + name); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); document.getElementById(theme == 'ink' ? 'ink' : 'plain').replaceChildren(el); return customElements.whenDefined('ani-' + name); };
  const el = () => document.querySelector('#plain > *, #ink > *');
  window.__svg = () => ex.toSVG(el());
  window.__png = async (scale) => b64(await ex.toPNG(el(), { scale }));
  window.__gif = async (o) => b64(await ex.toGIF(el(), o));
  window.__apng = async (o) => b64(await ex.toAPNG(el(), o));
  window.__webp = async (o) => b64(await ex.toWebP(el(), o));
  window.__lottie = async (o) => JSON.stringify(await ex.toLottie(el(), o));
  window.__frames = async (o) => { const f = await ex.toFrames(el(), o); const all = new Uint8Array(f.frames.length * f.width * f.height * 4); f.frames.forEach((fr, i) => all.set(fr.data, i * fr.data.length)); return { width: f.width, height: f.height, fps: f.fps, count: f.frames.length, data: await b64(new Blob([all])) }; };
  window.__ready = true;
</script></body></html>`;
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path == '/__export') return res.writeHead(200, { 'content-type': 'text/html' }).end(PAGE);
  try {
    const file = resolve(ROOT, '.' + path);
    if (!file.startsWith(ROOT)) throw new Error('outside root');
    const body = await readFile(file); // read first: a missing file must 404, not fail after headers
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await launch(args.browser);
const manifest = { generated: new Date().toISOString(), browser: browser.name, size: SIZE, scale: SCALE, icons: {} };
try {
  const page = await browser.instance.newPage({ viewport: { width: 400, height: 400 } });
  await page.goto(base + '/__export');
  await page.waitForFunction(() => window.__ready);

  for (const theme of STYLES)
    for (const name of ICONS) {
      const dir = join(OUT, theme == 'line' ? name : `${name}-${theme}`);
      await mkdir(dir, { recursive: true });
      const files = {};
      const save = async (file, data) => {
        await writeFile(join(dir, file), data);
        files[file] = data.length;
      };
      const make = (attrs) =>
        page.evaluate(([n, a, t]) => window.__make(n, a, t), [name, { size: String(SIZE), ...attrs }, theme]);

      for (const [suffix, attrs] of staticStates(name)) {
        await make(attrs);
        if (FORMATS.has('svg'))
          await save(`${name}${suffix}.svg`, Buffer.from(await page.evaluate(() => window.__svg())));
        if (FORMATS.has('png'))
          await save(
            `${name}${suffix}@${SCALE}x.png`,
            Buffer.from(await page.evaluate((s) => window.__png(s), SCALE), 'base64'),
          );
      }

      await make({});
      for (const reduced of REDUCED ? [false, true] : [false]) {
        const tag = reduced ? '-reduced' : '';
        const opts = { scale: SCALE, reduced };
        if (FORMATS.has('gif'))
          await save(
            `${name}${tag}.gif`,
            Buffer.from(await page.evaluate((o) => window.__gif(o), { ...opts, background: BG }), 'base64'),
          );
        if (FORMATS.has('apng'))
          await save(
            `${name}${tag}.apng.png`,
            Buffer.from(await page.evaluate((o) => window.__apng(o), opts), 'base64'),
          );
        if (FORMATS.has('lottie'))
          await save(
            `${name}${tag}.json`,
            Buffer.from(await page.evaluate((o) => window.__lottie(o), { reduced, size: SIZE })),
          );
        if (FORMATS.has('webp')) {
          try {
            await save(`${name}${tag}.webp`, Buffer.from(await page.evaluate((o) => window.__webp(o), opts), 'base64'));
          } catch (e) {
            if (!reduced && name == ICONS[0]) console.warn(`! webp skipped: ${e.message.split('\n')[0]}`);
          }
        }
      }

      let durationMs;
      if (VIDEO.length && hasFfmpeg) {
        const f = await page.evaluate((o) => window.__frames(o), { scale: SCALE, fps: 30 });
        const rgba = Buffer.from(f.data, 'base64');
        durationMs = Math.round((f.count * 1000) / f.fps);
        for (const fmt of VIDEO) await save(`${name}.${fmt}`, await encodeVideo(fmt, rgba, f));
      }
      manifest.icons[`${name}${theme == 'line' ? '' : '-' + theme}`] = { durationMs, files };
      console.log(`✓ ${theme == 'line' ? name : `${name} (${theme})`}: ${Object.keys(files).length} files`);
    }
  await writeFile(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`\nWrote ${OUT} (${browser.name})`);
} finally {
  await browser.instance.close();
  server.close();
}

/** Raw RGBA frames → video. MP4 is H.264 on a solid background; WebM (VP9) and MOV (ProRes 4444) keep transparency. */
async function encodeVideo(fmt, rgba, { width, height, fps }) {
  let input = rgba;
  let pix = 'rgba';
  if (fmt == 'mp4') {
    input = flatten(rgba, BG);
    pix = 'rgb24';
  }
  const codec = {
    mp4: ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart'],
    webm: ['-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p', '-b:v', '0', '-crf', '28', '-auto-alt-ref', '0'],
    mov: ['-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le', '-vendor', 'apl0'],
  }[fmt];
  const out = join(OUT, '.tmp.' + fmt);
  await run(
    'ffmpeg',
    [
      '-y',
      '-loglevel',
      'error',
      '-f',
      'rawvideo',
      '-pix_fmt',
      pix,
      '-s',
      `${width}x${height}`,
      '-r',
      String(fps),
      '-i',
      '-',
      ...codec,
      out,
    ],
    input,
  );
  const data = await readFile(out);
  await import('node:fs/promises').then((fs) => fs.rm(out));
  return data;
}

/** Composite RGBA over a solid color → RGB. */
function flatten(rgba, color) {
  const [r, g, b] = color
    .replace('#', '')
    .match(/../g)
    .map((h) => parseInt(h, 16));
  const out = Buffer.alloc((rgba.length / 4) * 3);
  for (let i = 0, o = 0; i < rgba.length; i += 4, o += 3) {
    const a = rgba[i + 3] / 255;
    out[o] = Math.round(rgba[i] * a + r * (1 - a));
    out[o + 1] = Math.round(rgba[i + 1] * a + g * (1 - a));
    out[o + 2] = Math.round(rgba[i + 2] * a + b * (1 - a));
  }
  return out;
}

function run(cmd, argv, stdin) {
  return new Promise((ok, fail) => {
    const p = spawn(cmd, argv, { stdio: ['pipe', 'inherit', 'pipe'] });
    let err = '';
    p.stderr.on('data', (d) => (err += d));
    p.on('close', (code) => (code === 0 ? ok() : fail(new Error(`${cmd} exited ${code}: ${err}`))));
    p.stdin.end(stdin);
  });
}

async function launch(preferred) {
  const tries = {
    chrome: () => chromium.launch({ channel: 'chrome' }),
    chromium: () => chromium.launch(),
    firefox: () => firefox.launch(),
    webkit: () => webkit.launch(),
  };
  const order = preferred ? [preferred] : ['chrome', 'chromium', 'firefox', 'webkit'];
  for (const name of order) {
    try {
      return { name, instance: await tries[name]() };
    } catch (e) {
      if (preferred) throw e;
    }
  }
  throw new Error('No browser available: install Chrome, or run `npx playwright install chromium`');
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const m = /^--([\w-]+)(?:=(.*))?$/.exec(argv[i]);
    if (!m) continue;
    if (m[2] != null) out[m[1]] = m[2];
    else if (argv[i + 1] && !argv[i + 1].startsWith('--')) out[m[1]] = argv[++i];
    else out[m[1]] = true;
  }
  return out;
}
