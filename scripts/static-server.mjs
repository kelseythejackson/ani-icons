// A static file server for the repo, shared by `npm run dev` (scripts/serve.mjs) and the test
// runners (tests/run.mjs, tests/ios/run.mjs). No caching, nothing outside `root`.
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';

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
const send = (res, type, body) => res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }).end(body);

/**
 * @param {string} root  the folder to serve
 * @param {{ listing?: boolean, pages?: Record<string, string> }} [opts]
 *   listing: list folders that have no index.html; pages: extra HTML pages by path (e.g. a test page)
 */
export function staticServer(root, { listing = false, pages = {} } = {}) {
  root = resolve(root);
  return createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path in pages) return send(res, TYPES['.html'], pages[path]);
    const file = resolve(root, '.' + path);
    if (file !== root && !file.startsWith(root + sep)) return res.writeHead(403).end();
    try {
      if ((await stat(file)).isDirectory()) {
        // Relative links in a folder's index.html need the trailing slash
        if (!path.endsWith('/')) return res.writeHead(301, { location: path + '/' }).end();
        const index = join(file, 'index.html');
        try {
          return send(res, TYPES['.html'], await readFile(index));
        } catch (e) {
          if (!listing) throw e;
          const names = (await readdir(file, { withFileTypes: true }))
            .filter((d) => !d.name.startsWith('.'))
            .map((d) => d.name + (d.isDirectory() ? '/' : ''));
          const list = names.map((n) => `<li><a href="${esc(encodeURI(n))}">${esc(n)}</a></li>`).join('');
          return send(
            res,
            TYPES['.html'],
            `<!doctype html><meta charset="utf-8"><title>${esc(path)}</title><ul>${list}</ul>`,
          );
        }
      }
      send(res, TYPES[extname(file)] ?? 'application/octet-stream', await readFile(file));
    } catch {
      res.writeHead(404).end('Not found');
    }
  });
}

/** Starts `server` on a free local port and returns its base URL. */
export async function listen(server) {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  return `http://127.0.0.1:${server.address().port}`;
}
