// Gzip sizes of the built package, counting the shared base once (it's
// downloaded once, however many icons a page uses). Used by scripts/size.mjs
// for the budget check and by the docs site to show real numbers.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const gz = (files) => gzipSync(files.map((p) => readFileSync(p)).join('\n'), { level: 9 }).length;

/** A module plus its static imports, recursively. */
function graph(file, seen = new Set()) {
  if (seen.has(file)) return seen;
  seen.add(file);
  for (const [, spec] of readFileSync(file, 'utf8').matchAll(/from\s*"(\.[^"]+)"/g))
    graph(resolve(dirname(file), spec), seen);
  return seen;
}

/**
 * @returns {{ base: number, icons: Record<string, number>, total: number, playback: number, status: number}}
 *   base: the shared base chunk; icons: each icon's own code (keyed by file
 *   name without .js); total: what a page using every icon downloads;
 *   playback / status: the optional add-ons' own code.
 */
export function measure(dist = resolve(ROOT, 'dist')) {
  // The base chunk is whatever dist/base.js (the "ani-icons/base" entry) re-exports.
  const baseFiles = [...graph(resolve(dist, 'base.js'))];
  const baseSet = new Set(baseFiles);
  const allFiles = new Set(baseFiles);
  const icons = {};
  for (const f of readdirSync(resolve(dist, 'icons')).sort()) {
    const files = [...graph(resolve(dist, 'icons', f))];
    files.forEach((p) => allFiles.add(p));
    icons[f.replace(/\.js$/, '')] = gz(files.filter((p) => !baseSet.has(p)));
  }
  // Optional add-on (ani-icons/playback): its own code, the base counted once as for icons
  const playback = gz([...graph(resolve(dist, 'playback.js'))].filter((p) => !baseSet.has(p)));
  const status = gz([...graph(resolve(dist, 'status.js'))].filter((p) => !baseSet.has(p)));
  return { base: gz(baseFiles), icons, total: gz([...allFiles]), playback, status };
}
