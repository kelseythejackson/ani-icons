// Type-checks the framework typings with each framework's own checker.
//   npm run typecheck   (from the repo root, after `npm ci --prefix tests/types` once)
//
// React 19 and 18 (tsc, one fixture each), Vue 3 (vue-tsc with strictTemplates), Svelte 5
// (svelte-check), plus the plain-DOM tag map and the status/playback augmentations. The
// fixtures are generated from meta.json (generate.mjs), so a new icon missing from any typing
// file fails here.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const bin = (b) => new URL(`./node_modules/.bin/${b}`, import.meta.url).pathname;
const cwd = new URL('.', import.meta.url).pathname;
const run = (cmd, args) => spawnSync(bin(cmd), args, { cwd, encoding: 'utf8' });

spawnSync(process.execPath, ['generate.mjs'], { cwd, stdio: 'inherit' });
let failed = 0;
const report = (name, ok, out) => {
  console.log(`${ok ? '✓' : '✗'} ${name}`);
  if (!ok) { failed++; console.log(out.trim().split('\n').slice(0, 40).map((l) => '    ' + l).join('\n')); }
};
for (const [name, cmd, args] of [
  ['DOM + React 19 (tsc)', 'tsc', ['-p', 'tsconfig.react19.json']],
  ['React 18 (tsc)', 'tsc', ['-p', 'tsconfig.react18.json']],
  ['Vue 3 (vue-tsc, strictTemplates)', 'vue-tsc', ['-p', 'tsconfig.vue.json']],
  ['Svelte 5 (svelte-check)', 'svelte-check', ['--tsconfig', 'tsconfig.svelte.json', '--fail-on-warnings', '--output', 'human']],
]) {
  const r = run(cmd, args);
  report(name, r.status === 0, r.stdout + r.stderr);
}
// svelte-check has no expect-error comments in markup: the bad fixture must produce exactly its 3 errors
const bad = run('svelte-check', ['--tsconfig', 'tsconfig.svelte-bad.json', '--output', 'machine']);
const errors = (bad.stdout.match(/^\d+ ERROR /gm) ?? []).length;
report(`Svelte rejects wrong props (3 expected errors, got ${errors})`, errors === 3, bad.stdout);

// Angular: the wrapper's directives list their tags by hand; every icon needs one
const meta = JSON.parse(readFileSync(new URL('../../meta.json', import.meta.url), 'utf8'));
const ng = readFileSync(new URL('../../angular/src/lib/icons.ts', import.meta.url), 'utf8');
const selectors = new Set([...ng.matchAll(/selector: '([^']+)'/g)].flatMap((m) => m[1].split(/,\s*/)));
const missing = meta.icons.map((i) => i.tag).filter((t) => !selectors.has(t));
report(`Angular directives cover every icon${missing.length ? ` (missing: ${missing.join(', ')})` : ''}`, !missing.length, '');

console.log(failed ? `\n${failed} check(s) failed` : '\nAll typings checks passed');
process.exit(failed ? 1 : 0);
