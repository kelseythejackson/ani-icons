import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
// Same measurement the size budget uses (npm run size), run against the built package.
import { measure } from '../../../scripts/measure.mjs';
// The package's published metadata (kind, category, search keywords) is the source of truth.
import pkgMeta from '../../../meta.json';

export type Kind = 'toggle' | 'action' | 'indicator';
/** A preset the playground can switch to. `null` removes the attribute. */
export type State = { label: string; attrs: Record<string, string | null> };

interface Meta {
  /** Playground presets. Omit for icons with no state worth forcing (back). */
  states?: State[];
  /** Attributes that make the icon visible in a grid (check and alert are hidden at rest). */
  show?: Record<string, string>;
  /** Extra attributes for decorative copies (grid, sidebar, page badge) so nothing moves on its own there. */
  still?: Record<string, string>;
  /** Extra playground choices, e.g. chevron's direction. */
  options?: { attr: string; values: string[] }[];
  /** Progress gets a value slider, plus its presets as jumps that show the easing between values. */
  valueSlider?: boolean;
  /** Legend for the presets, when "State" doesn't fit (progress: "Jump to"). */
  statesLabel?: string;
  /** Action icon with async states (ani-icons/status): the playground can simulate a request. */
  async?: boolean;
}

// Labels: the first names the rest state, the second what `active` means for this icon. A plain
// "Off" is the rest state when "on" has no natural opposite; busy icons rest at "Idle".
const onOff = (off: string, on: string): State[] => [
  { label: off, attrs: { active: null } },
  { label: on, attrs: { active: '' } },
];
/** Action icons: the async states from ani-icons/status. */
const statusStates: State[] = ['Idle', 'Pending', 'Success', 'Error'].map((label, i) => ({
  label,
  attrs: { status: i ? label.toLowerCase() : null },
}));

const META: Record<string, Meta> = {
  heart: { states: onOff('Off', 'Liked') },
  bell: { states: onOff('Off', 'On') },
  bookmark: { states: onOff('Off', 'Saved') },
  menu: { states: onOff('Closed', 'Open') },
  play: { states: onOff('Paused', 'Playing') },
  chevron: { states: onOff('Collapsed', 'Expanded'), options: [{ attr: 'direction', values: ['down', 'right'] }] },
  search: { states: onOff('Closed', 'Open') },
  eye: { states: onOff('Hidden', 'Shown') },
  pin: { states: onOff('Off', 'Pinned') },
  lock: { states: onOff('Unlocked', 'Locked') },
  filter: { states: onOff('Off', 'On') },
  theme: { states: onOff('Light', 'Dark') },
  star: { states: onOff('Off', 'Starred') },
  plus: { states: onOff('Closed', 'Open') },
  volume: { states: onOff('Sound on', 'Muted') },
  settings: { states: onOff('Idle', 'Working') },
  fullscreen: { states: onOff('Windowed', 'Full screen') },
  more: { states: onOff('Closed', 'Open') },
  mic: { states: onOff('Live', 'Muted') },
  folder: { states: onOff('Closed', 'Open') },
  thumbs: { states: onOff('Off', 'Helpful') },
  code: { states: onOff('Hidden', 'Shown') },
  comment: { states: statusStates, async: true },
  link: { states: statusStates, async: true },
  location: { states: statusStates, async: true },
  info: { states: onOff('Closed', 'Open') },
  sort: { states: onOff('Ascending', 'Descending') },
  calendar: { states: onOff('Closed', 'Open') },
  sidebar: { states: onOff('Closed', 'Open') },
  flag: { states: onOff('Off', 'Flagged') },
  repeat: { states: onOff('Off', 'On') },
  wifi: { states: onOff('Idle', 'Connecting') },
  sparkle: { states: statusStates, async: true },
  rocket: { states: statusStates, async: true },
  globe: { states: onOff('Closed', 'Open') },
  clock: { states: onOff('Idle', 'Waiting') },
  shield: { states: onOff('Off', 'Protected') },
  cart: { states: statusStates, async: true },
  copy: { states: statusStates, async: true },
  trash: { states: statusStates, async: true },
  download: { states: statusStates, async: true },
  refresh: { states: statusStates, async: true },
  send: { states: statusStates, async: true },
  upload: { states: statusStates, async: true },
  share: { states: statusStates, async: true },
  back: {},
  undo: {},
  edit: {},
  external: {},
  logout: {},
  attach: {},
  close: {},
  camera: {},
  mail: {},
  home: {},
  skip: {},
  spinner: {
    states: [
      { label: 'Spinning', attrs: { paused: null } },
      { label: 'Paused', attrs: { paused: '' } },
    ],
    still: { paused: '' },
  },
  check: { states: onOff('Hidden', 'Success'), show: { active: '' } },
  alert: { states: onOff('Hidden', 'Error'), show: { active: '' } },
  progress: {
    valueSlider: true,
    show: { value: '65' },
    statesLabel: 'Jump to',
    states: ['0', '25', '70', '100'].map((v) => ({ label: `${v}%`, attrs: { value: v } })),
  },
};

/**
 * What the motion strip triggers. The browser then reads the real CSS animations
 * and transitions it starts, so timings never need copying here.
 *  - from: attributes on the frames before the change (besides trigger/label)
 *  - to: attributes to set (null removes); `style` sets inline CSS
 *  - loop: the motion repeats; the strip shows one cycle
 */
export type Motion = {
  label: string;
  from?: Record<string, string>;
  to: Record<string, string | null>;
  loop?: boolean;
};

const activate = (label: string): Motion => ({ label, to: { active: '' } });

const MOTION: Record<string, Motion> = {
  heart: activate('Liking'),
  bell: activate('Turning on'),
  bookmark: activate('Saving'),
  menu: activate('Opening'),
  play: activate('Play → pause'),
  chevron: activate('Expanding'),
  search: activate('Opening'),
  eye: activate('Showing'),
  pin: activate('Pinning'),
  lock: activate('Locking'),
  filter: activate('Turning on'),
  theme: activate('Light → dark'),
  star: activate('Starring'),
  plus: activate('Opening'),
  volume: activate('Muting'),
  settings: { label: 'Working (active)', to: { active: '' }, loop: true },
  edit: { label: 'Writing (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  external: { label: 'Lift (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  logout: { label: 'Slide out (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  cart: { label: 'Adding (active)', to: { active: '' }, loop: true },
  fullscreen: activate('Entering full screen'),
  more: activate('Opening'),
  mic: activate('Muting'),
  folder: activate('Opening'),
  thumbs: activate('Turning on'),
  code: activate('Showing'),
  comment: { label: 'Posting (active)', to: { active: '' }, loop: true },
  link: { label: 'Copying (active)', to: { active: '' }, loop: true },
  attach: { label: 'Swing (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  close: { label: 'Turn (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  camera: { label: 'Zoom (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  mail: { label: 'Open (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  home: { label: 'Door opens (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  skip: { label: 'Nudge (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  globe: activate('Opening'),
  clock: { label: 'Waiting (active)', to: { active: '' }, loop: true },
  shield: activate('Turning on'),
  rocket: { label: 'Deploying (active)', to: { active: '' }, loop: true },
  sidebar: activate('Opening'),
  flag: activate('Flagging'),
  repeat: activate('Turning on'),
  wifi: { label: 'Connecting (active)', to: { active: '' }, loop: true },
  sparkle: { label: 'Generating (active)', to: { active: '' }, loop: true },
  location: { label: 'Locating (active)', to: { active: '' }, loop: true },
  info: activate('Opening'),
  sort: activate('Ascending → descending'),
  calendar: activate('Opening'),
  copy: { label: 'Copying', from: { duration: '600000' }, to: { active: '' } }, // long duration: no auto-revert mid-strip
  trash: activate('Lid opening'),
  download: { label: 'Finishing (done)', to: { done: '' } },
  refresh: { label: 'Spinning (active)', to: { active: '' }, loop: true },
  send: { label: 'Sending (active)', to: { active: '' }, loop: true },
  back: { label: 'Nudge (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  undo: { label: 'Swing (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  upload: { label: 'Uploading (active)', to: { active: '' }, loop: true },
  share: { label: 'Sharing (active)', to: { active: '' }, loop: true },
  spinner: { label: 'Spinning', to: {}, loop: true },
  check: activate('Success'),
  alert: activate('Error'),
  progress: { label: 'value 0 → 70', from: { value: '0' }, to: { value: '70' } },
};

export const KIND_LABEL: Record<Kind, string> = { toggle: 'Toggles', action: 'Actions', indicator: 'Indicators' };

export type Icon = Meta & {
  id: string;
  tag: AniTag;
  title: string;
  /** Intro paragraph from the doc, as HTML (inline code only). */
  intro: string;
  bytes: number;
  trigger: string;
  kind: Kind;
  category: string;
  keywords: string[];
  /** Has an "on" state, so --ani-active-color shows (false for hover-nudge actions, spinner, progress). */
  activeColor: boolean;
  /** Takes --ani-accent-color (has an accent part, or paints with the token) */
  accent: boolean;
  motion: Motion;
  entry: CollectionEntry<'icons'>;
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Inline Markdown → HTML for the intro: `code` and [links](…) (links become plain text). */
const inline = (md: string) =>
  md
    .split(/(`[^`]+`)/)
    .map((p) =>
      p.startsWith('`') ? `<code>${esc(p.slice(1, -1))}</code>` : esc(p.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')),
    )
    .join('');

let cache: Promise<{ icons: Icon[]; sizes: ReturnType<typeof measure> }> | undefined;

/** Every icon, alphabetical, with docs, metadata and real gzip sizes. Fails the build if they disagree. */
export function loadIcons() {
  return (cache ??= (async () => {
    const entries = await getCollection('icons');
    // An explicit path: once Vite bundles this module, import.meta.url no longer points into scripts/.
    const sizes = measure(resolve(process.cwd(), '../dist'));
    const docIds = new Set(entries.map((e) => e.id));
    const problems = [
      ...[...docIds]
        .filter((id) => !META[id])
        .map((id) => `docs/icons/${id}.md has no entry in site/src/data/icons.ts`),
      ...Object.keys(META)
        .filter((id) => !docIds.has(id))
        .map((id) => `site/src/data/icons.ts lists "${id}" but docs/icons/${id}.md is missing`),
      ...Object.keys(META)
        .filter((id) => !pkgMeta.icons.some((m) => m.name === id))
        .map((id) => `meta.json has no entry for "${id}" (run node scripts/check-meta.mjs)`),
      ...Object.keys(META)
        .filter((id) => !MOTION[id])
        .map((id) => `site/src/data/icons.ts: "${id}" has no MOTION entry`),
      ...Object.keys(META)
        .filter((id) => sizes.icons[id] == null)
        .map((id) => `dist/icons/${id}.js is missing (run npm run build in the package)`),
    ];
    const icons = entries.map((entry): Icon => {
      const body = entry.body ?? '';
      const intro = body.match(/^#[^\n]*\n+((?:[^\n]+\n?)+)/)?.[1]?.trim();
      const trigger = body.match(/\| Default trigger \| `(\w+)`/)?.[1];
      if (!intro) problems.push(`docs/icons/${entry.id}.md: no intro paragraph under the title`);
      if (!trigger) problems.push(`docs/icons/${entry.id}.md: no "Default trigger" row`);
      return {
        ...META[entry.id]!,
        id: entry.id,
        tag: `ani-${entry.id}` as AniTag,
        title: entry.id[0]!.toUpperCase() + entry.id.slice(1),
        intro: inline(intro ?? ''),
        bytes: sizes.icons[entry.id] ?? 0,
        trigger: trigger ?? 'click',
        motion: MOTION[entry.id]!,
        ...pick(entry.id),
        // Read from the icon's own CSS: icons without an [active] style never show the active color
        activeColor: /:host\(\[active\]/.test(
          readFileSync(resolve(process.cwd(), `../src/icons/${entry.id}.js`), 'utf8'),
        ),
        // Icons with an accent part, or that paint with the accent token (play), take --ani-accent-color
        accent: /part="accent"|var\(--_a\)/.test(
          readFileSync(resolve(process.cwd(), `../src/icons/${entry.id}.js`), 'utf8'),
        ),
        entry,
      };
    });
    // The README names the icons --ani-active-color doesn't affect; keep that list true to the source
    const readmeRow =
      readFileSync(resolve(process.cwd(), '../README.md'), 'utf8').match(/^\| `--ani-active-color` \|.*$/m)?.[0] ?? '';
    const noActive = icons.filter((i) => !i.activeColor).map((i) => i.id);
    const named = new Set(
      [...readmeRow.matchAll(/\b([a-z]+)\b/g)].map((m) => m[1]).filter((w) => icons.some((i) => i.id === w)),
    );
    for (const id of noActive)
      if (!named.has(id))
        problems.push(`README.md: the --ani-active-color row should name "${id}" (it has no on state)`);
    for (const id of named)
      if (!noActive.includes(id))
        problems.push(`README.md: the --ani-active-color row names "${id}", which does have an on state`);
    if (problems.length) throw new Error(`Icon docs and site metadata disagree:\n  - ${problems.join('\n  - ')}`);
    return { icons: icons.sort((a, b) => a.id.localeCompare(b.id)), sizes };
  })());
}

/** "1.7 KB" / "595 B" */
export const fmtBytes = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)} KB` : `${n} B`);

/** kind, category and keywords from the package's meta.json */
function pick(id: string): { kind: Kind; category: string; keywords: string[] } {
  const m = pkgMeta.icons.find((i) => i.name === id);
  return { kind: (m?.kind ?? 'toggle') as Kind, category: m?.category ?? '', keywords: m?.keywords ?? [] };
}
