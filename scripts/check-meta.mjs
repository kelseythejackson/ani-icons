// Checks meta.json against the icons that actually exist (src/icons/*.js) and
// their docs (docs/icons/*.md), so the published metadata can't drift. Also checks the style
// contract that keeps Line and Ink interchangeable (like the faces of a font):
//  - fill: true exactly where the icon's drawing has a fill layer (.L)
//  - themes/ink.css covers every icon
// And that the README's CDN snippet pins the version in package.json, and that each icon's
// subpath has its own type file (types/icons/<name>.d.ts) exporting only its class.
import { readFileSync, readdirSync } from 'node:fs';

const KINDS = new Set(['toggle', 'action', 'indicator']);
const ink = readFileSync('themes/ink.css', 'utf8');
const meta = JSON.parse(readFileSync('meta.json', 'utf8'));
const sources = readdirSync('src/icons')
  .filter((f) => f.endsWith('.js'))
  .map((f) => f.slice(0, -3));
const docs = new Set(
  readdirSync('docs/icons')
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.slice(0, -3)),
);
const names = meta.icons.map((i) => i.name);

const problems = [];
for (const n of sources) if (!names.includes(n)) problems.push(`src/icons/${n}.js has no entry in meta.json`);
for (const n of names)
  if (!sources.includes(n)) problems.push(`meta.json lists "${n}" but src/icons/${n}.js is missing`);
for (const n of sources) if (!docs.has(n)) problems.push(`src/icons/${n}.js has no docs/icons/${n}.md`);
if (new Set(names).size !== names.length) problems.push('meta.json has duplicate names');
for (const i of meta.icons) {
  if (i.tag !== `ani-${i.name}`) problems.push(`${i.name}: tag should be "ani-${i.name}"`);
  if (!KINDS.has(i.kind)) problems.push(`${i.name}: kind must be one of ${[...KINDS].join(', ')}`);
  if (!i.category) problems.push(`${i.name}: missing category`);
  if (!Array.isArray(i.keywords) || i.keywords.length < 3) problems.push(`${i.name}: needs at least 3 keywords`);
  if (i.keywords?.some((k) => k !== k.toLowerCase())) problems.push(`${i.name}: keywords should be lowercase`);
  if (!sources.includes(i.name)) continue;
  const src = readFileSync(`src/icons/${i.name}.js`, 'utf8');
  const svg = src.slice(src.indexOf('static svg'), src.indexOf('static styles'));
  const layered = /class="(?:[^"]* )?L(?: [^"]*)?"/.test(svg);
  if (!!i.fill !== layered)
    problems.push(`${i.name}: fill is ${!!i.fill} but the drawing ${layered ? 'has' : 'has no'} fill layer (.L)`);
  if (!new RegExp(`\\b${i.tag}\\b`).test(ink)) problems.push(`${i.name}: missing from themes/ink.css`);
}

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
for (const { name } of meta.icons) {
  const cls = `Ani${name[0].toUpperCase()}${name.slice(1)}`;
  const file = `types/icons/${name}.d.ts`;
  if (pkg.exports[`./${name}`]?.types !== `./${file}`)
    problems.push(`package.json: exports["./${name}"].types should be "./${file}"`);
  let dts;
  try {
    dts = readFileSync(file, 'utf8');
  } catch {
    problems.push(`${file} is missing`);
    continue;
  }
  if (!dts.includes(`export { ${cls} } from '../index.js'`))
    problems.push(`${file}: should export only ${cls} from '../index.js'`);
}

// ani-icons/status: the icons typed with status/track() are exactly the ones the add-on drives
const statusRuntime = [...readFileSync('src/status.js', 'utf8').matchAll(/^ {2}'ANI-([A-Z]+)': \{/gm)]
  .map((m) => m[1].toLowerCase())
  .sort();
const statusTyped = [
  ...readFileSync('types/status.d.ts', 'utf8').matchAll(/interface Ani(\w+) extends AniStatusMembers/g),
]
  .map((m) => m[1].toLowerCase())
  .sort();
if (statusRuntime.join() !== statusTyped.join())
  problems.push(
    `types/status.d.ts types status/track() on [${statusTyped}], but src/status.js drives [${statusRuntime}]`,
  );

// The CDN snippet is copied as-is, so a stale pin would load an older release than the README describes
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
for (const [, v] of readFileSync('README.md', 'utf8').matchAll(/ani-icons@([\w.-]+)/g)) {
  if (v !== version) problems.push(`README.md: CDN snippet pins ani-icons@${v}, but package.json is ${version}`);
}
// The release being prepared is the changelog's newest entry, and the Angular wrapper accepts it
const top = /^## \[([^\]]+)\]/m.exec(readFileSync('CHANGELOG.md', 'utf8'))?.[1];
if (top !== version) problems.push(`CHANGELOG.md: newest entry is ${top}, but package.json is ${version}`);
const peer = JSON.parse(readFileSync('angular/package.json', 'utf8')).peerDependencies?.['ani-icons'] ?? '';
const [major, minor] = version.split('.');
if (!peer.split('||').some((r) => r.trim() === `^${major}.${minor}.0`))
  problems.push(`angular/package.json: peer range "${peer}" doesn't include ani-icons ^${major}.${minor}.0`);

if (problems.length) {
  console.error(`✗ meta.json:\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✓ meta.json covers all ${names.length} icons, and the style contract holds`);
