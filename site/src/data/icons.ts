import { resolve } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
// Same measurement the size budget uses (npm run size), run against the built package.
import { measure } from '../../../scripts/measure.mjs';
// The package's published metadata (kind, category, search keywords) is the source of truth.
import pkgMeta from '../../../meta.json';

export type Kind = 'toggle' | 'action' | 'status';
/** A preset the playground can switch to. `null` removes the attribute. */
export type State = { label: string; attrs: Record<string, string | null> };

interface Meta {
  /** Playground presets. Omit for icons with no state worth forcing (back). */
  states?: State[];
  /** Attributes that make the icon visible in a grid (check and alert are hidden at rest). */
  show?: Record<string, string>;
  /** Extra playground choices, e.g. chevron's direction. */
  options?: { attr: string; values: string[] }[];
  /** Progress gets a value slider instead of presets. */
  valueSlider?: boolean;
  /** Action icon with async states (ani-icons/status): the playground can simulate a request. */
  async?: boolean;
}

const onOff = (off: string, on: string): State[] => [{ label: off, attrs: { active: null } }, { label: on, attrs: { active: '' } }];
/** Action icons: the async states from ani-icons/status. */
const statusStates: State[] = ['Rest', 'Pending', 'Success', 'Error'].map((label, i) => ({ label, attrs: { status: i ? label.toLowerCase() : null } }));

const META: Record<string, Meta> = {
  heart: { states: onOff('Rest', 'Liked') },
  bell: { states: onOff('Off', 'On') },
  bookmark: { states: onOff('Rest', 'Saved') },
  menu: { states: onOff('Closed', 'Open') },
  play: { states: onOff('Paused', 'Playing') },
  chevron: { states: onOff('Collapsed', 'Expanded'), options: [{ attr: 'direction', values: ['down', 'right'] }] },
  search: { states: onOff('Closed', 'Open') },
  eye: { states: onOff('Hidden', 'Shown') },
  copy: { states: statusStates, async: true },
  trash: { states: statusStates, async: true },
  download: { states: statusStates, async: true },
  refresh: { states: statusStates, async: true },
  send: { states: statusStates, async: true },
  back: {},
  spinner: { states: [{ label: 'Spinning', attrs: { paused: null } }, { label: 'Paused', attrs: { paused: '' } }] },
  check: { states: onOff('Hidden', 'Success'), show: { active: '' } },
  alert: { states: onOff('Hidden', 'Error'), show: { active: '' } },
  progress: { valueSlider: true, show: { value: '65' } },
};

/**
 * What the motion strip triggers. The browser then reads the real CSS animations
 * and transitions it starts, so timings never need copying here.
 *  - from: attributes on the frames before the change (besides trigger/label)
 *  - to: attributes to set (null removes); `style` sets inline CSS
 *  - loop: the motion repeats; the strip shows one cycle
 */
export type Motion = { label: string; from?: Record<string, string>; to: Record<string, string | null>; loop?: boolean };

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
  copy: { label: 'Copying', from: { duration: '600000' }, to: { active: '' } }, // long duration: no auto-revert mid-strip
  trash: activate('Lid opening'),
  download: { label: 'Finishing (done)', to: { done: '' } },
  refresh: { label: 'Spinning (active)', to: { active: '' }, loop: true },
  send: { label: 'Sending (active)', to: { active: '' }, loop: true },
  back: { label: 'Nudge (hover, focus or --ani-nudge)', to: { style: '--ani-nudge: 1' } },
  spinner: { label: 'Spinning', to: {}, loop: true },
  check: activate('Success'),
  alert: activate('Error'),
  progress: { label: 'value 0 → 70', from: { value: '0' }, to: { value: '70' } },
};

export const KIND_LABEL: Record<Kind, string> = { toggle: 'Toggles', action: 'Actions', status: 'Status' };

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
  motion: Motion;
  entry: CollectionEntry<'icons'>;
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Inline Markdown → HTML for the intro: `code` and [links](…) (links become plain text). */
const inline = (md: string) =>
  md.split(/(`[^`]+`)/).map((p) => (p.startsWith('`') ? `<code>${esc(p.slice(1, -1))}</code>` : esc(p.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')))).join('');

let cache: Promise<{ icons: Icon[]; sizes: ReturnType<typeof measure> }> | undefined;

/** Every icon, alphabetical, with docs, metadata and real gzip sizes. Fails the build if they disagree. */
export function loadIcons() {
  return (cache ??= (async () => {
    const entries = await getCollection('icons');
    // An explicit path: once Vite bundles this module, import.meta.url no longer points into scripts/.
    const sizes = measure(resolve(process.cwd(), '../dist'));
    const docIds = new Set(entries.map((e) => e.id));
    const problems = [
      ...[...docIds].filter((id) => !META[id]).map((id) => `docs/icons/${id}.md has no entry in site/src/data/icons.ts`),
      ...Object.keys(META).filter((id) => !docIds.has(id)).map((id) => `site/src/data/icons.ts lists "${id}" but docs/icons/${id}.md is missing`),
      ...Object.keys(META).filter((id) => !pkgMeta.icons.some((m) => m.name === id)).map((id) => `meta.json has no entry for "${id}" (run node scripts/check-meta.mjs)`),
      ...Object.keys(META).filter((id) => !MOTION[id]).map((id) => `site/src/data/icons.ts: "${id}" has no MOTION entry`),
      ...Object.keys(META).filter((id) => sizes.icons[id] == null).map((id) => `dist/icons/${id}.js is missing (run npm run build in the package)`),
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
        entry,
      };
    });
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
