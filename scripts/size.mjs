// Size budget, counting the shared base once (it's downloaded once, however
// many icons a page uses):
//   - the shared base chunk must stay under BASE_BUDGET bytes gzipped
//   - each icon's OWN code (its entry + chunks other than the base) must stay
//     under ICON_BUDGET bytes gzipped
// Also prints what a page using every icon downloads, for reference.
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { measure } from './measure.mjs';

const BASE_BUDGET = 1960; // ~1.9 KB. Raised from 1900 for the style contract (the fill layer rule, and token defaults Ink can supply). Before that, raised from 1740 for in-place hydration of server-rendered icons (ani-icons/ssr), then from 1780 for the Bold accent rules (--ani-accent-color) and the rules every icon shared but repeated (the ani-fade reduced-motion swap, the hidden .D dash), moved out of 20 icons
const PLAYBACK_BUDGET = 1320; // +20 B for upload and undo in the motion map (24 icons). Optional ani-icons/playback add-on (hover / in-view / loop / play()); only pages that import it pay. Includes the motion module it shares with ani-icons/export
// Optional ani-icons/status add-on (pending / success / error, track(), shared check + shake
// styles); only pages that import it pay. Code plus ~25 B per async icon (measured: 5 → 12 icons added 172 B) (its row of
// announcements), so adding an async icon doesn't need a budget change but code growth still fails.
const STATUS_ICONS = (
  readFileSync(new URL('../src/status.js', import.meta.url), 'utf8').match(/^ {2}'ANI-[A-Z]+': \{/gm) ?? []
).length;
const STATUS_BUDGET = 1760 + 25 * STATUS_ICONS; // +20 B for Windows High Contrast (system colors for the check and the error)
const ICON_BUDGET = 660; // raised from 640 for the fill layer (.L) under each main outline, and from 614 when every icon gained ::part() names
// Per-icon exceptions. Keep each one justified; everything else gets ICON_BUDGET.
const ICON_OVERRIDES = {
  // Carries behavior the others don't: auto-revert timer, a live region outside
  // the button for the "Copied" announcement, and repeat-copy handling.
  copy: 910, // ~0.9 KB (two outlines, so two fill layers; its check takes --ani-success-color like every success check)
};

let failed = false;
const line = (ok, name, bytes, budget, note = '') => {
  failed ||= !ok;
  console.log(`${ok ? '✓' : '✗'} ${name.padEnd(18)} ${String(bytes).padStart(5)} B gzip (budget ${budget})${note}`);
};

const { base, icons, total, playback, status } = measure();
line(base <= BASE_BUDGET, 'shared base', base, BASE_BUDGET, ', downloaded once');
for (const [name, own] of Object.entries(icons)) {
  const budget = ICON_OVERRIDES[name] ?? ICON_BUDGET;
  line(
    own <= budget,
    `icons/${name}.js`,
    own,
    budget,
    budget === ICON_BUDGET ? ', own code' : ', own code (exception)',
  );
}
line(playback <= PLAYBACK_BUDGET, 'playback add-on', playback, PLAYBACK_BUDGET, ', optional, own code');
line(status <= STATUS_BUDGET, 'status add-on', status, STATUS_BUDGET, ', optional, own code');
console.log(`  every icon + base  ${String(total).padStart(5)} B gzip (what a page using all icons downloads)`);

// The docs quote these measurements (and the budgets); keep them in step. KB = 1000 B, one
// decimal, the same rule the site uses (site/src/data/icons.ts fmtBytes), so every page agrees.
const kb = (n) => `${(n / 1000).toFixed(1)} KB`;
const ink = gzipSync(readFileSync(new URL('../themes/ink.css', import.meta.url)), { level: 9 }).length;
const largest = Math.max(
  ...Object.entries(icons)
    .filter(([n]) => !(n in ICON_OVERRIDES))
    .map(([, b]) => b),
);
const docs = {
  'README.md': [
    `A shared base (**${kb(base)} gzipped**)`,
    `each icon adds **at most ${largest} B**`,
    `\`<ani-copy>\` (${icons.copy} B)`,
    `All sixty icons together come to about ${kb(total)}`,
    `about ${kb(playback)} gzipped, on top of the base`,
    `about ${kb(status)} gzipped, only on pages that use it`,
    `a stylesheet, about ${kb(ink)} gzipped`,
  ],
  'demo/index.html': [`a ${kb(base)} shared base plus at most ${largest} B per icon (copy: ${icons.copy} B)`],
  'CONTRIBUTING.md': [
    `exceeds ${BASE_BUDGET} B or any icon's own code exceeds ${ICON_BUDGET} B (copy: ${ICON_OVERRIDES.copy} B)`,
  ],
};
for (const [file, phrases] of Object.entries(docs)) {
  const text = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  for (const p of phrases)
    if (!text.includes(p)) {
      failed = true;
      console.log(`✗ ${file} should say: ${p}`);
    }
}
if (failed) process.exit(1);
