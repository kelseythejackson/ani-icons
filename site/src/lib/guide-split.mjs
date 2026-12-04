// The guide's pages come from the repo's README.md, split by heading, so the README stays the
// one source of truth (it's what GitHub and npm show) while the site gets a page per topic.
// angular/README.md becomes one more page. Both the content loader (content.config.ts) and the
// link rewriter (docs-plugin.mjs) use the map below, so a link to README.md#parts lands on
// /docs/customizing/#parts wherever it's written.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// From the site's root (Astro's working directory), not import.meta.url: pages get bundled
// into dist/.prerender, which would move the relative path.
export const README = resolve(process.cwd(), '../README.md');
export const ANGULAR_README = resolve(process.cwd(), '../angular/README.md');
const repoFile = (rel) => resolve(process.cwd(), '..', rel);

/** docs/*.md files that are part of a docs page (via `append` or `replace`) → that page's id. */
export const DOC_FILES = () =>
  Object.fromEntries(PAGES.flatMap((p) => [p.append, p.replace].filter(Boolean).map((f) => [f, p.id])));

/**
 * Pages in sidebar order. `heading` is the README heading (by slug) the page starts at; it
 * becomes the page title, so it's left out of the body. Headings that aren't listed stay on
 * whichever page came before them. `group` is the sidebar group. `append` adds a Markdown file
 * from docs/ after the README section; `replace` uses the file instead of the README section.
 * @type {{ id: string, title: string, group: string, description: string, heading?: string, keep?: string[], source?: 'angular', append?: string, replace?: string }[]}
 */
export const PAGES = [
  {
    id: 'index',
    title: 'Getting started',
    group: 'Start',
    description: 'Install ani-icons, import the icons you use, and put the tags in your HTML.',
    keep: ['why-this-stack', 'install-and-import'],
  },
  {
    id: 'api',
    title: 'Shared API',
    group: 'Use',
    description: 'The attributes, properties, methods and events every icon shares.',
    heading: 'shared-api-all-icons',
  },
  {
    id: 'playback',
    title: 'Playback',
    group: 'Use',
    description: 'Play an icon on hover, when it scrolls into view, or on a loop, with ani-icons/playback.',
    heading: 'playback-hover-in-view-loop',
  },
  {
    id: 'async-states',
    title: 'Async states',
    group: 'Use',
    description: 'Pending, success and error states for action icons, with ani-icons/status.',
    heading: 'async-states-pending-success-error',
  },
  {
    id: 'ssr',
    title: 'Server rendering',
    group: 'Use',
    description: 'Render icons on the server with ani-icons/ssr: no pop-in, and a no-JS fallback.',
    heading: 'server-rendering-ssr-and-no-js-fallback',
  },
  {
    id: 'exports',
    title: 'Static and animated files',
    group: 'Use',
    description: 'Export any icon as SVG, PNG, GIF, APNG, WebP, video or Lottie.',
    heading: 'static-and-animated-files-svg-png-gif-apng-webp-video',
  },
  {
    id: 'customizing',
    title: 'Customizing',
    group: 'Style',
    description: 'Restyle icons with CSS custom properties and ::part().',
    heading: 'customizing',
  },
  {
    id: 'styles',
    title: 'Styles',
    group: 'Style',
    description: 'Line and Ink: two interchangeable styles for the whole set, like the faces of a typeface.',
    heading: 'styles',
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    group: 'Style',
    description: 'Roles, states, labels, focus and reduced motion for every icon.',
    heading: 'accessibility',
    append: 'docs/accessibility.md',
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    group: 'Use',
    description: 'Fixes for common problems: icons not showing, booleans, framework warnings, styling.',
    heading: 'troubleshooting',
    replace: 'docs/troubleshooting.md',
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    group: 'Frameworks',
    description: 'Using ani-icons with React, Vue, Svelte and Angular.',
    heading: 'framework-usage',
  },
  {
    id: 'frameworks/react',
    title: 'React',
    group: 'Frameworks',
    description: 'ani-icons in React 18 and 19, with JSX typings.',
    heading: 'react',
  },
  {
    id: 'frameworks/vue',
    title: 'Vue',
    group: 'Frameworks',
    description: 'ani-icons in Vue 3, with template typings.',
    heading: 'vue',
  },
  {
    id: 'frameworks/svelte',
    title: 'Svelte',
    group: 'Frameworks',
    description: 'ani-icons in Svelte 4 and 5, with element typings.',
    heading: 'svelte',
  },
  {
    id: 'frameworks/angular',
    title: 'Angular',
    group: 'Frameworks',
    description: 'ani-icons in Angular, with or without the typed directives.',
    heading: 'angular',
  },
  {
    id: 'frameworks/angular-directives',
    title: 'Angular directives',
    group: 'Frameworks',
    description: 'ani-icons-angular: typed inputs, outputs and two-way binding for every icon.',
    source: 'angular',
  },
];

/** README sections the site shows elsewhere: the icon table is the icon browser, contributing lives on GitHub. */
const ELSEWHERE = { icons: 'icons/', contributing: null };

/** github-slugger's rules for the characters these headings use (checked against the rendered ids). */
export const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[\u2000-\u206F\u2E00-\u2E7F\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~’]/g, '')
    .replace(/\s/g, '-');

const HEADING = /^(#{1,6})\s+(.*)$/;

/** Every heading in a Markdown string, skipping fenced code. */
function headings(md) {
  const out = [];
  let fence = false;
  md.split('\n').forEach((line, i) => {
    if (/^\s*```/.test(line)) fence = !fence;
    const m = !fence && line.match(HEADING);
    if (m) out.push({ line: i, depth: m[1].length, text: m[2], slug: slugify(m[2]) });
  });
  return out;
}

/**
 * Where each README heading ends up: slug → { page, root }. `root` means the heading is the page
 * itself, so links to it drop the hash. Pages listed in ELSEWHERE map to a fixed URL.
 */
export function anchorMap(md = readFileSync(README, 'utf8')) {
  const byHeading = new Map(PAGES.filter((p) => p.heading).map((p) => [p.heading, p.id]));
  const kept = new Map(PAGES.flatMap((p) => (p.keep ?? []).map((s) => [s, p.id])));
  const map = new Map();
  let page = 'index';
  for (const h of headings(md)) {
    if (h.depth === 1) continue;
    if (byHeading.has(h.slug)) {
      page = byHeading.get(h.slug);
      map.set(h.slug, { page, root: true });
      continue;
    }
    if (kept.has(h.slug)) {
      page = kept.get(h.slug);
    } else if (h.slug in ELSEWHERE) {
      page = `!${h.slug}`;
    }
    map.set(h.slug, { page, root: false });
  }
  for (const [file, id] of Object.entries(DOC_FILES())) {
    for (const h of headings(readFileSync(repoFile(file), 'utf8')))
      if (h.depth > 1 && !map.has(h.slug)) map.set(h.slug, { page: id, root: false });
  }
  return map;
}

/** Where a link to README.md#slug (or #slug inside the README) should go, relative to the site base. */
export function resolveAnchor(slug, map) {
  if (!slug) return 'docs/';
  const hit = map.get(slug);
  if (!hit) return null;
  if (hit.page.startsWith('!')) {
    const to = ELSEWHERE[hit.page.slice(1)];
    return to === null ? null : to;
  }
  const path = hit.page === 'index' ? 'docs/' : `docs/${hit.page}/`;
  return hit.root ? path : `${path}#${slug}`;
}

/** Shift heading levels so a page's top-level sections are H2s, and drop its H1. */
function reshape(lines, shift) {
  let fence = false;
  return lines
    .map((line) => {
      if (/^\s*```/.test(line)) fence = !fence;
      const m = !fence && line.match(HEADING);
      if (!m) return line;
      return `${'#'.repeat(Math.max(2, m[1].length - shift))} ${m[2]}`;
    })
    .join('\n')
    .trim();
}

/** The README (and the Angular README) as one Markdown body per page. */
export function splitPages() {
  const md = readFileSync(README, 'utf8');
  const lines = md.split('\n');
  const map = anchorMap(md);
  const hs = headings(md);
  const bodies = new Map(PAGES.map((p) => [p.id, []]));
  const shiftOf = new Map(PAGES.map((p) => [p.id, 0]));

  // Lines before the first H2 (the intro, after the H1) open the Getting started page
  let page = 'index';
  let next = 0;
  lines.forEach((line, i) => {
    const h = hs[next]?.line === i ? hs[next++] : null;
    if (h) {
      if (h.depth === 1) return;
      const hit = map.get(h.slug);
      page = hit.page;
      if (hit.root) {
        shiftOf.set(page, h.depth - 1);
        return;
      } // the page title, rendered by the layout
    }
    if (!page.startsWith('!')) bodies.get(page).push(line);
  });

  return PAGES.map((p) => {
    if (p.source === 'angular') {
      const a = readFileSync(ANGULAR_README, 'utf8');
      // Drop the H1 and the package's own development notes and license line
      const body = a.replace(/^# .*\n/, '').replace(/\n## Development\n[\s\S]*$/, '\n');
      return { ...p, body: reshape(body.split('\n'), 0), file: ANGULAR_README };
    }
    // A docs/*.md file joins the page: its H1 is dropped and its sections become the page's H2s
    const extra = (rel) => readFileSync(repoFile(rel), 'utf8').replace(/^# .*\n/, '');
    const own = p.replace ? '' : reshape(bodies.get(p.id), shiftOf.get(p.id));
    const more = p.append || p.replace ? reshape(extra(p.append ?? p.replace).split('\n'), 0) : '';
    return { ...p, body: [own, more].filter(Boolean).join('\n\n'), file: README };
  });
}

/**
 * `<!-- docs-example: name -->` lines in the README (invisible on GitHub and npm) mark where the
 * site shows a live example component. A page with markers is stored as segments: rendered
 * Markdown chunks, with example names between them.
 */
const EXAMPLE = /^<!-- docs-example: ([a-z-]+) -->$/;
/** `<!-- docs-tabs: name -->` before a code block: the site shows it with framework tabs (data/snippets.ts) */
const TABS = /^<!-- docs-tabs: ([a-z-]+) -->$/;
const MARKER = /^<!-- docs-(?:example|tabs): [a-z-]+ -->$/;
export function segmentsOf(body) {
  const out = [];
  let chunk = [];
  const flush = () => {
    const md = chunk.join('\n').trim();
    if (md) out.push({ md });
    chunk = [];
  };
  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    let m;
    if ((m = line.match(EXAMPLE))) {
      flush();
      out.push({ example: m[1] });
      continue;
    }
    if ((m = line.match(TABS))) {
      // The next fenced block becomes the HTML tab
      const open = lines.findIndex((l, j) => j > i && /^```\w*/.test(l.trim()));
      const close = lines.findIndex((l, j) => j > open && l.trim() === '```');
      if (open < 0 || close < 0) throw new Error(`docs-tabs: ${m[1]} has no code block after it`);
      flush();
      out.push({
        tabs: m[1],
        lang: lines[open].trim().slice(3) || 'html',
        code: lines.slice(open + 1, close).join('\n'),
      });
      i = close;
      continue;
    }
    chunk.push(lines[i]);
  }
  flush();
  return out.some((s) => s.example || s.tabs) ? out : null;
}

/**
 * An Astro content loader for the split pages.
 * @returns {import('astro/loaders').Loader}
 */
export function guideLoader() {
  return {
    name: 'ani-icons-guide',
    async load({ store, parseData, renderMarkdown, generateDigest, watcher }) {
      const sync = async () => {
        store.clear();
        for (const p of splitPages()) {
          // The hash tells the link rewriter which page it's on, so in-page anchors stay local
          const fileURL = new URL(`file://${p.file}#page=${p.id}`);
          // Pages with examples also keep their Markdown in rendered chunks around them
          const parts = segmentsOf(p.body);
          const segments =
            parts &&
            (await Promise.all(
              parts.map(async (s) =>
                s.md
                  ? { html: (await renderMarkdown(s.md, { fileURL })).html }
                  : s.tabs
                    ? { tabs: s.tabs, lang: s.lang, code: s.code }
                    : { example: s.example },
              ),
            ));
          const full = p.body
            .split('\n')
            .filter((l) => !MARKER.test(l.trim()))
            .join('\n');
          const data = await parseData({
            id: p.id,
            data: { title: p.title, group: p.group, description: p.description, ...(segments ? { segments } : {}) },
          });
          store.set({
            id: p.id,
            data,
            body: full,
            digest: generateDigest(p.body),
            rendered: await renderMarkdown(full, { fileURL }),
          });
        }
      };
      await sync();
      const files = [README, ANGULAR_README, ...Object.keys(DOC_FILES()).map(repoFile)];
      watcher?.add(files);
      watcher?.on('change', (f) => {
        if (files.includes(f)) sync();
      });
    },
  };
}
