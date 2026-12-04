// Checks every icon's Lottie export in lottie-ios, the player iOS apps use, against the live
// icon. macOS with Xcode only, so it isn't part of CI: run it by hand before a release.
//
//   npm run check:ios                              all icons, both renderers, iPhone 17 Pro
//   npm run check:ios -- --device "iPhone 16e" --limit 1.5
//
// Steps:
//   1. Export (headless Chrome, the package's own ani-icons/export): every icon's Lottie file at
//      56 px, plus Ink versions of a few, into LottieCheck/ (the app bundles that folder); and
//      reference frames of the live icon at 3× on white, up to 5 per icon through rest, on and off.
//   2. Build LottieCheck (a tiny UIKit app on lottie-ios, pinned by Package.resolved) and run it in
//      the Simulator, once per page of 30 cells and per renderer (Core Animation, the default on
//      devices, and Main Thread), taking a screenshot each time.
//   3. Compare each cell with its reference: a pixel differs when its darkness on white differs
//      by more than 64 (the rule tests/lottie.html uses). Fails if any file's worst frame differs
//      on more than --limit % of painted pixels (default 1).
//
// Needs: npm run build first; Xcode (xcode-select pointing at Xcode.app, not the Command Line
// Tools); an installed Google Chrome or Playwright Chromium. Output goes to tests/ios/out/.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { extname, resolve, join } from 'node:path';
import { chromium } from 'playwright-core';

const HERE = new URL('.', import.meta.url).pathname;
const ROOT = resolve(HERE, '../..');
const APP_SRC = join(HERE, 'LottieCheck'); // synchronized folder: every .json in it is bundled
const OUT = join(HERE, 'out');
const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const m = /^--([\w-]+)(?:=(.*))?$/.exec(process.argv[i]);
  if (m) args[m[1]] = m[2] ?? (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[++i] : true);
}
const DEVICE = args.device ?? 'iPhone 17 Pro';
const LIMIT = +(args.limit ?? 1);
const INK = ['bell', 'heart', 'wifi', 'attach']; // the Ink theme's shadow is drawn as an offset copy: check a few
const CELL = 56,
  SCALE = 3,
  PER_PAGE = 30;
const ENGINES = ['coreAnimation', 'mainThread'];
const run = (cmd, argv, opts = {}) =>
  execFileSync(cmd, argv, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts });
const step = (s) => console.log(`\n▸ ${s}`);

const xcode = run('xcode-select', ['-p']).trim();
if (!xcode.includes('Xcode')) {
  console.error(
    `xcode-select points at ${xcode}; the Simulator needs Xcode. Run:\n  sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`,
  );
  process.exit(1);
}

// ---- A static server for the repo, and a page with the built package ----
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
const PAGE = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/themes/ink.css">
<style>body{margin:0;color:#1c2554;background:#fff}.ani-ink{color:#141414}</style><div id="stage"></div>
<script type="module">import '/dist/index.js'; import * as ex from '/dist/export.js'; window.ex = ex; window.__ready = true;</script>`;
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path == '/__page') return res.writeHead(200, { 'content-type': 'text/html' }).end(PAGE);
  const file = resolve(ROOT, '.' + path);
  try {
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
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const page = await browser.newPage();
await page.goto(base + '/__page');
await page.waitForFunction(() => window.__ready);

let failed;
try {
  // ---- 1. Export ----
  step('Exporting Lottie files and reference frames');
  const meta = JSON.parse(readFileSync(join(ROOT, 'meta.json'), 'utf8'));
  const items = [
    ...meta.icons.map((i) => ({ file: i.name, name: i.name, ink: false })),
    ...INK.map((n) => ({ file: n + '-ink', name: n, ink: true })),
  ];
  for (const f of await readdir(APP_SRC)) if (f.endsWith('.json')) await rm(join(APP_SRC, f));
  await rm(OUT, { recursive: true, force: true });
  await mkdir(join(OUT, 'ref'), { recursive: true });
  await mkdir(join(OUT, 'shots'), { recursive: true });
  const cells = [];
  for (const it of items) {
    const out = await page.evaluate(
      async ({ name, ink, CELL, SCALE }) => {
        const stage = document.getElementById('stage');
        stage.className = ink ? 'ani-ink' : '';
        const el = document.createElement('ani-' + name);
        el.setAttribute('size', String(CELL));
        stage.replaceChildren(el);
        await customElements.whenDefined('ani-' + name);
        await new Promise((r) => setTimeout(r, 50));
        const json = await window.ex.toLottie(el, { size: CELL });
        const fr = await window.ex.toFrames(el, { size: CELL, scale: SCALE, fps: 30, startShown: false });
        const m = Object.fromEntries(json.markers.map((k) => [k.cm, k.tm]));
        const N = json.op;
        // Rest, two frames into "on", two into "off" (spinner, with no markers: spread over its cycle)
        const pick =
          m.on == null
            ? [0, 0.2, 0.4, 0.6, 0.8].map((x) => Math.round(N * x))
            : [0, m.on + 3, m.on + 8, m.off + 2, m.off + 7];
        const frames = [...new Set(pick.map((f) => Math.min(Math.max(0, f), N - 1)))];
        const pngs = {};
        for (const f of frames) {
          const c = new OffscreenCanvas(fr.width, fr.height),
            x = c.getContext('2d');
          x.fillStyle = '#fff';
          x.fillRect(0, 0, c.width, c.height);
          const tmp = new OffscreenCanvas(fr.width, fr.height);
          tmp.getContext('2d').putImageData(fr.frames[f], 0, 0);
          x.drawImage(tmp, 0, 0);
          const b = new Uint8Array(await (await c.convertToBlob({ type: 'image/png' })).arrayBuffer());
          let s = '';
          for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
          pngs[f] = btoa(s);
        }
        return { json: JSON.stringify(json), frames, pngs, count: fr.frames.length, N };
      },
      { ...it, CELL, SCALE },
    );
    if (out.count !== out.N) throw new Error(`${it.file}: ${out.count} raster frames but ${out.N} Lottie frames`);
    await writeFile(join(APP_SRC, it.file + '.json'), out.json);
    for (const f of out.frames) {
      await writeFile(join(OUT, 'ref', `${it.file}-${f}.png`), Buffer.from(out.pngs[f], 'base64'));
      cells.push({ file: it.file, frame: f });
    }
  }
  const pages = [];
  for (let i = 0; i < cells.length; i += PER_PAGE) pages.push(cells.slice(i, i + PER_PAGE));
  await writeFile(join(APP_SRC, 'cells.json'), JSON.stringify(pages));
  console.log(`  ${items.length} files, ${cells.length} cells, ${pages.length} pages`);

  // ---- 2. Build and run in the Simulator ----
  step(`Building LottieCheck for ${DEVICE}`);
  const devices = JSON.parse(run('xcrun', ['simctl', 'list', 'devices', 'available', '-j'])).devices;
  const device = Object.entries(devices)
    .filter(([rt]) => rt.includes('iOS'))
    .flatMap(([, d]) => d)
    .find((d) => d.name == DEVICE);
  if (!device) throw new Error(`No available simulator named "${DEVICE}" (see xcrun simctl list devices)`);
  run(
    'xcodebuild',
    [
      '-project',
      join(HERE, 'LottieCheck.xcodeproj'),
      '-scheme',
      'LottieCheck',
      '-sdk',
      'iphonesimulator',
      '-destination',
      `id=${device.udid}`,
      '-derivedDataPath',
      join(OUT, 'build'),
      '-quiet',
      'build',
    ],
    { maxBuffer: 64 << 20 },
  );
  const app = join(OUT, 'build/Build/Products/Debug-iphonesimulator/LottieCheck.app');
  const bundle = run('/usr/libexec/PlistBuddy', ['-c', 'Print CFBundleIdentifier', join(app, 'Info.plist')]).trim();
  const lottie = /"lottie-spm"[\s\S]*?"version" : "([^"]+)"/.exec(
    readFileSync(join(HERE, 'LottieCheck.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved'), 'utf8'),
  )?.[1];

  step(`Running in the Simulator (${device.name}, lottie-ios ${lottie ?? '?'})`);
  try {
    run('xcrun', ['simctl', 'boot', device.udid]);
  } catch {
    /* already booted */
  }
  run('xcrun', ['simctl', 'bootstatus', device.udid, '-b']);
  try {
    run('xcrun', ['simctl', 'status_bar', device.udid, 'override', '--time', '9:41']);
  } catch {
    /* cosmetic */
  }
  run('xcrun', ['simctl', 'install', device.udid, app]);
  for (const engine of ENGINES) {
    for (let p = 0; p < pages.length; p++) {
      try {
        run('xcrun', ['simctl', 'terminate', device.udid, bundle]);
      } catch {
        /* not running */
      }
      run('xcrun', ['simctl', 'launch', device.udid, bundle, '-page', String(p), '-engine', engine]);
      await new Promise((r) => setTimeout(r, 2500)); // first paint and Lottie layout
      run('xcrun', ['simctl', 'io', device.udid, 'screenshot', '--type=png', join(OUT, 'shots', `${engine}-${p}.png`)]);
    }
  }
  try {
    run('xcrun', ['simctl', 'terminate', device.udid, bundle]);
  } catch {
    /* fine */
  }

  // ---- 3. Compare ----
  step('Comparing with the live icons');
  const result = await page.evaluate(
    async ({ pages, ENGINES, CELL, SCALE }) => {
      const S = CELL * SCALE;
      const load = async (src) => {
        const i = new Image();
        i.src = src;
        await i.decode();
        return i;
      };
      const pixels = (img, sx, sy) => {
        const c = new OffscreenCanvas(S, S),
          x = c.getContext('2d');
        x.drawImage(img, sx, sy, S, S, 0, 0, S, S);
        return x.getImageData(0, 0, S, S).data;
      };
      const dark = (d, i) => 255 - (d[i] + d[i + 1] + d[i + 2]) / 3;
      const worst = {};
      for (const engine of ENGINES)
        for (let p = 0; p < pages.length; p++) {
          const shot = await load(`/tests/ios/out/shots/${engine}-${p}.png`);
          for (let i = 0; i < pages[p].length; i++) {
            const { file, frame } = pages[p][i];
            // Cell layout from AppDelegate.swift: 6 columns, 64 pt apart, from (13, 100) pt
            const a = pixels(shot, (13 + (i % 6) * 64) * SCALE, (100 + Math.floor(i / 6) * 64) * SCALE);
            const b = pixels(await load(`/tests/ios/out/ref/${file}-${frame}.png`), 0, 0);
            let painted = 0,
              bad = 0;
            for (let k = 0; k < a.length; k += 4) {
              const da = dark(a, k),
                db = dark(b, k);
              if (da > 32 || db > 32) painted++;
              if (Math.abs(da - db) > 64) bad++;
            }
            const pct = painted ? (bad / painted) * 100 : 0;
            const key = `${file} ${engine}`;
            if (!worst[key] || pct > worst[key].pct) worst[key] = { file, engine, pct, frame };
          }
        }
      return Object.values(worst);
    },
    { pages, ENGINES, CELL, SCALE },
  );
  await writeFile(
    join(OUT, 'result.json'),
    JSON.stringify({ device: device.name, lottie, limit: LIMIT, result }, null, 1),
  );

  const byFile = {};
  for (const r of result) (byFile[r.file] ??= {})[r.engine] = r;
  const rows = Object.entries(byFile)
    .map(([file, e]) => ({ file, e, max: Math.max(...ENGINES.map((k) => e[k].pct)) }))
    .sort((a, b) => b.max - a.max);
  const fmt = (r) =>
    ENGINES.map((k) => `${k} ${r.e[k].pct.toFixed(2).padStart(5)}% (frame ${r.e[k].frame})`).join('   ');
  for (const r of rows.slice(0, 8)) console.log(`  ${r.max > LIMIT ? '✗' : '✓'} ${r.file.padEnd(12)} ${fmt(r)}`);
  const over = rows.filter((r) => r.max > LIMIT);
  for (const r of over.slice(8)) console.log(`  ✗ ${r.file.padEnd(12)} ${fmt(r)}`);
  failed = over.length > 0;
  console.log(
    failed
      ? `\n${over.length} of ${rows.length} files differ on more than ${LIMIT}% of painted pixels. Screenshots: tests/ios/out/shots/`
      : `\nAll ${rows.length} files within ${LIMIT}% in both renderers (lottie-ios ${lottie}, ${device.name}).`,
  );
} catch (e) {
  failed = true;
  console.error(`\n✗ ${e.stderr?.toString().trim().split('\n').slice(-15).join('\n') || e.message}`);
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
