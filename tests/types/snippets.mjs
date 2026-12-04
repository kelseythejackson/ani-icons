// Writes every framework snippet the docs site shows as a real source file, so run.mjs can compile
// them with each framework's own checker: the docs examples (site/src/data/snippets.ts), each icon
// page's usage block, the home page's, and a spread of playground states per icon (all generated
// by site/src/lib/frameworks.ts).
//
//   React  → generated/snippets/react/*.jsx     (tsc, checkJs, React 19 types)
//   Vue    → generated/snippets/vue/*.vue       (vue-tsc, strictTemplates)
//   Svelte → generated/snippets/svelte/*.svelte (svelte-check)
//   Angular → angular/.snippets-check/*.ts      (ngc, strictTemplates; there so @angular resolves)
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const here = new URL('./', import.meta.url);
const gen = new URL('./generated/snippets/', import.meta.url);
const ngDir = new URL('angular/.snippets-check/', root);

// The site's modules are TypeScript: bundle them for Node with the repo's esbuild
const lib = new URL('./generated/snippets-lib.mjs', import.meta.url);
mkdirSync(new URL('./generated/', import.meta.url), { recursive: true });
const esbuild = new URL('node_modules/.bin/esbuild', root).pathname;
const built = spawnSync(
  esbuild,
  ['--bundle', '--format=esm', '--platform=node', `--outfile=${lib.pathname}`, '--log-level=warning'],
  {
    input: `export * from '../../site/src/lib/frameworks.ts'; export { SNIPPETS } from '../../site/src/data/snippets.ts';`,
    cwd: here.pathname,
    encoding: 'utf8',
  },
);
if (built.status !== 0) throw new Error(built.stderr);
const { snippets, parseEl, SNIPPETS } = await import(lib.href + `?t=${Date.now()}`);

const meta = JSON.parse(readFileSync(new URL('meta.json', root), 'utf8'));
const STATUS = readFileSync(new URL('src/status.js', root), 'utf8');
const hasStatus = (n) => STATUS.includes(`'ANI-${n.toUpperCase()}'`);

/** @type {{ id: string, tabs: { fw: string, code: string }[] }[]} */
const all = [];
for (const [name, tabs] of Object.entries(SNIPPETS)) all.push({ id: `docs-${name}`, tabs });
for (const { name, kind } of meta.icons) {
  const md = readFileSync(new URL(`docs/icons/${name}.md`, root), 'utf8');
  const el = parseEl(md.match(/```html\n([\s\S]*?)```/)?.[1] ?? '');
  if (!el) throw new Error(`docs/icons/${name}.md: no usage snippet`);
  const tag = `ani-${name}`;
  const imp = [`ani-icons/${name}`];
  all.push({ id: `icon-${name}`, tabs: snippets([el], imp) });
  // Playground: the attributes it can echo, in the forms it echoes them
  const own =
    {
      download: [['done', true]],
      upload: [['done', true]],
      chevron: [['direction', 'right']],
      progress: [['value', '65']],
      spinner: [['paused', true]],
    }[name] ?? [];
  const on = kind !== 'indicator' || ['check', 'alert', 'clock', 'wifi'].includes(name) ? [['active', true]] : [];
  all.push({
    id: `play-${name}`,
    tabs: snippets(
      [
        {
          tag,
          attrs: [['size', '96'], ['speed', '1.5'], ['motion', 'reduce'], ...on, ...own],
          style: '--ani-active-color: #ff5a6a',
        },
      ],
      imp,
    ),
  });
  if (!['spinner', 'progress'].includes(name))
    all.push({
      id: `play-${name}-loop`,
      tabs: snippets([{ tag, attrs: [['trigger', 'loop']] }], [...imp, 'ani-icons/playback']),
    });
  if (hasStatus(name))
    all.push({
      id: `play-${name}-status`,
      tabs: snippets([{ tag, attrs: [['status', 'pending']] }], [...imp, 'ani-icons/status']),
    });
}

// The README's own Angular examples (### Angular), compiled with the site's Angular snippets
const readme = readFileSync(new URL('../../README.md', import.meta.url), 'utf8');
const ngSection = readme.slice(
  readme.indexOf('\n### Angular\n'),
  readme.indexOf('\n## ', readme.indexOf('\n### Angular\n')),
);
const readmeNg = [...ngSection.matchAll(/```ts\n([\s\S]*?)```/g)]
  .map((m) => m[1])
  .filter((c) => c.includes('@Component'));
if (!readmeNg.length) throw new Error('README.md: no Angular @Component examples found under ### Angular');

// ---- Write one file per snippet and framework ----
for (const dir of [gen, ngDir]) rmSync(dir, { recursive: true, force: true });
const ext = { react: 'jsx', vue: 'vue', svelte: 'svelte' };
for (const fw of Object.keys(ext)) mkdirSync(new URL(fw + '/', gen), { recursive: true });
mkdirSync(ngDir, { recursive: true });
let files = 0;
for (const { id, tabs } of all) {
  for (const { fw, code } of tabs) {
    if (fw === 'html') continue;
    if (fw === 'angular') writeFileSync(new URL(`${id}.ts`, ngDir), code + '\n');
    else writeFileSync(new URL(`${fw}/${id}.${ext[fw]}`, gen), code + '\n');
    files++;
  }
}
readmeNg.forEach((code, i) => {
  writeFileSync(new URL(`readme-${i + 1}.ts`, ngDir), code);
  files++;
});
// Angular: compile from inside angular/, where @angular/* and ani-icons are installed
writeFileSync(
  new URL('tsconfig.json', ngDir),
  JSON.stringify(
    {
      compilerOptions: {
        strict: true,
        noEmit: true,
        target: 'es2022',
        module: 'es2022',
        moduleResolution: 'bundler',
        lib: ['dom', 'es2022'],
        skipLibCheck: true,
        allowJs: false,
        paths: { 'ani-icons-angular': ['../src/public-api.ts'] },
      },
      angularCompilerOptions: { strictTemplates: true, strictInjectionParameters: true },
      files: readdirSync(ngDir).filter((f) => f.endsWith('.ts')),
    },
    null,
    2,
  ),
);
console.log(`Wrote ${files} snippet files (${all.length} snippets × 4 frameworks)`);
