// Size budget, counting the shared base once (it's downloaded once, however
// many icons a page uses):
//   - the shared base chunk must stay under BASE_BUDGET bytes gzipped
//   - each icon's OWN code (its entry + chunks other than the base) must stay
//     under ICON_BUDGET bytes gzipped
// Also prints what a page using every icon downloads, for reference.
import { readFileSync } from 'node:fs';
import { measure } from './measure.mjs';

const BASE_BUDGET = 1780; // ~1.75 KB. Raised from 1740 for in-place hydration of server-rendered icons (ani-icons/ssr)
const PLAYBACK_BUDGET = 1320; // +20 B for upload and undo in the motion map (24 icons). Optional ani-icons/playback add-on (hover / in-view / loop / play()); only pages that import it pay. Includes the motion module it shares with ani-icons/export
// Optional ani-icons/status add-on (pending / success / error, track(), shared check + shake
// styles); only pages that import it pay. Code plus ~25 B per async icon (measured: 5 → 12 icons added 172 B) (its row of
// announcements), so adding an async icon doesn't need a budget change but code growth still fails.
const STATUS_ICONS = (readFileSync(new URL('../src/status.js', import.meta.url), 'utf8').match(/^  'ANI-[A-Z]+': \{/gm) ?? []).length;
const STATUS_BUDGET = 1740 + 25 * STATUS_ICONS;
const ICON_BUDGET = 640; // raised from 614 when every icon gained ::part() names
// Per-icon exceptions. Keep each one justified; everything else gets ICON_BUDGET.
const ICON_OVERRIDES = {
  // Carries behavior the others don't: auto-revert timer, a live region outside
  // the button for the "Copied" announcement, and repeat-copy handling.
  copy: 870, // 0.85 KB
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
  line(own <= budget, `icons/${name}.js`, own, budget, budget === ICON_BUDGET ? ', own code' : ', own code (exception)');
}
line(playback <= PLAYBACK_BUDGET, 'playback add-on', playback, PLAYBACK_BUDGET, ', optional, own code');
line(status <= STATUS_BUDGET, 'status add-on', status, STATUS_BUDGET, ', optional, own code');
console.log(`  every icon + base  ${String(total).padStart(5)} B gzip (what a page using all icons downloads)`);
if (failed) process.exit(1);
