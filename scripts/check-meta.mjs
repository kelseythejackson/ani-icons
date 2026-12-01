// Checks meta.json against the icons that actually exist (src/icons/*.js) and
// their docs (docs/icons/*.md), so the published metadata can't drift.
import { readFileSync, readdirSync } from 'node:fs';

const KINDS = new Set(['toggle', 'action', 'status']);
const meta = JSON.parse(readFileSync('meta.json', 'utf8'));
const sources = readdirSync('src/icons').filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
const docs = new Set(readdirSync('docs/icons').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)));
const names = meta.icons.map((i) => i.name);

const problems = [];
for (const n of sources) if (!names.includes(n)) problems.push(`src/icons/${n}.js has no entry in meta.json`);
for (const n of names) if (!sources.includes(n)) problems.push(`meta.json lists "${n}" but src/icons/${n}.js is missing`);
for (const n of sources) if (!docs.has(n)) problems.push(`src/icons/${n}.js has no docs/icons/${n}.md`);
if (new Set(names).size !== names.length) problems.push('meta.json has duplicate names');
for (const i of meta.icons) {
  if (i.tag !== `ani-${i.name}`) problems.push(`${i.name}: tag should be "ani-${i.name}"`);
  if (!KINDS.has(i.kind)) problems.push(`${i.name}: kind must be one of ${[...KINDS].join(', ')}`);
  if (!i.category) problems.push(`${i.name}: missing category`);
  if (!Array.isArray(i.keywords) || i.keywords.length < 3) problems.push(`${i.name}: needs at least 3 keywords`);
  if (i.keywords?.some((k) => k !== k.toLowerCase())) problems.push(`${i.name}: keywords should be lowercase`);
}

if (problems.length) {
  console.error(`✗ meta.json:\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✓ meta.json covers all ${names.length} icons`);
