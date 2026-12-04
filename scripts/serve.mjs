// `npm run dev`: serves the repo as static files, no build step and no dependencies.
//   http://localhost:5190/demo/              playground
//   http://localhost:5190/demo/review.html   review sheet
// Run `npm run build` first if a page imports from dist/. Port: PORT=5191 npm run dev
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const PORT = Number(process.env.PORT ?? 5190);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.wasm': 'application/wasm',
  '.woff2': 'font/woff2',
  '.md': 'text/plain; charset=utf-8',
};
const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = resolve(ROOT, '.' + path);
  if (file !== ROOT && !file.startsWith(ROOT + sep)) return res.writeHead(403).end();
  try {
    if ((await stat(file)).isDirectory()) {
      // Relative links in demo/index.html need the trailing slash
      if (!path.endsWith('/')) return res.writeHead(301, { location: path + '/' }).end();
      try {
        return send(res, join(file, 'index.html'), await readFile(join(file, 'index.html')));
      } catch {
        const names = (await readdir(file, { withFileTypes: true }))
          .filter((d) => !d.name.startsWith('.'))
          .map((d) => d.name + (d.isDirectory() ? '/' : ''));
        const list = names.map((n) => `<li><a href="${esc(encodeURI(n))}">${esc(n)}</a></li>`).join('');
        return res
          .writeHead(200, { 'content-type': TYPES['.html'] })
          .end(`<!doctype html><meta charset="utf-8"><title>${esc(path)}</title><ul>${list}</ul>`);
      }
    }
    send(res, file, await readFile(file));
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(PORT, () => console.log(`Serving the repo at http://localhost:${PORT}/demo/`));

function send(res, file, body) {
  res
    .writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' })
    .end(body);
}
