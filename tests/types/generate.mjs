// Writes one fixture per framework using EVERY icon in meta.json, with the props users
// actually write, plus deliberate mistakes that must fail (@ts-expect-error /
// @vue-expect-error). A tag missing from a typing file fails the check.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const meta = JSON.parse(readFileSync(new URL('../../meta.json', import.meta.url), 'utf8'));
const names = meta.icons.map((i) => i.name);
const Cls = (n) => 'Ani' + n[0].toUpperCase() + n.slice(1);
// Icons with their own props (and no `active` / `ani-toggle` for spinner and progress)
const EXTRA = {
  download: { done: true },
  upload: { done: true },
  play: { 'active-label': 'Pause' },
  chevron: { direction: 'right' },
  copy: { duration: 2000, 'active-label': 'Copied' },
};
const PASSIVE = { spinner: { paused: true }, progress: { value: 40, max: 80 } };

mkdirSync(new URL('./generated/', import.meta.url), { recursive: true });
const out = (file, text) => writeFileSync(new URL('./generated/' + file, import.meta.url), text);

// ---- Plain DOM: tag map, element classes, add-on augmentations ----
out(
  'dom.ts',
  `import type { ${names.map(Cls).join(', ')}, AniToggleEvent } from 'ani-icons';
import type {} from 'ani-icons/status';
import type {} from 'ani-icons/playback';
${names.map((n) => `const ${n}: ${Cls(n)} = document.createElement('ani-${n}');`).join('\n')}
heart.active = true; heart.toggle(); heart.label = 'Like';
heart.motion = 'reduce'; heart.motion = null; heart.target = '.card';
// @ts-expect-error not a motion value
heart.motion = 'slow';
heart.addEventListener('ani-toggle', (e) => { const on: boolean = e.detail.active; void on; });
const ev: AniToggleEvent = new CustomEvent('ani-toggle', { detail: { active: true } });
progress.value = 50;
// ani-icons/status adds status and track() to the action icons only; playback augments every icon
send.status = 'pending';
// @ts-expect-error heart isn't an action icon: track() would do nothing
void heart.track(fetch('/'));
void send.track(fetch('/'), { success: 'Sent', reset: false });
void heart.play();
// @ts-expect-error not a status
send.status = 'done';
void ev;
`,
);

// ---- React (19 takes booleans, 18 takes '' / undefined) ----
const jsx = (bool) => {
  const B = (v) => (bool ? (v ? '' : ' active={false}') : '');
  const attr = (k, v) =>
    v === true ? (bool ? ` ${k}` : ` ${k}=""`) : typeof v == 'number' ? ` ${k}={${v}}` : ` ${k}="${v}"`;
  const tag = (n) => {
    if (PASSIVE[n])
      return `<ani-${n} size={24} label="x"${Object.entries(PASSIVE[n])
        .map(([k, v]) => attr(k, v))
        .join('')} />`;
    return `<ani-${n} size={24} speed={1.5} label="x"${attr('active', true)} trigger="click" motion="full" status="pending" pending-label="Busy"${Object.entries(
      EXTRA[n] ?? {},
    )
      .map(([k, v]) => attr(k, v))
      .join('')} onani-toggle={on} style={{ '--ani-color': 'red', '--ani-size': 32 }} />`;
  };
  void B;
  return `import type {} from 'ani-icons/react';
import { useRef } from 'react';
import type { AniHeart, AniToggleEvent } from 'ani-icons';
const on = (e: AniToggleEvent) => { const a: boolean = e.detail.active; void a; };
export function All() {
  const ref = useRef<AniHeart>(null);
  return (
    <>
      <ani-heart ref={ref} />
${names.map((n) => '      ' + tag(n)).join('\n')}
      {/* @ts-expect-error spinner has no active state */}
      <ani-spinner active${bool ? '' : '=""'} />
      {/* @ts-expect-error not a trigger */}
      <ani-heart trigger="hovering" />
      {/* @ts-expect-error not a direction */}
      <ani-chevron direction="up" />
      {/* @ts-expect-error event handlers get an AniToggleEvent */}
      <ani-heart onani-toggle={(e: KeyboardEvent) => e} />
      {/* @ts-expect-error unknown icon */}
      <ani-nope />
    </>
  );
}
`;
};
out('react19.tsx', jsx(true));
out('react18.tsx', jsx(false));

// ---- Vue (vue-tsc with strictTemplates) ----
const vueAttr = (k, v) => (v === true ? ` :${k}="true"` : typeof v == 'number' ? ` :${k}="${v}"` : ` ${k}="${v}"`);
const vueTag = (n) =>
  PASSIVE[n]
    ? `<ani-${n} size="24" label="x"${Object.entries(PASSIVE[n])
        .map(([k, v]) => vueAttr(k, v))
        .join('')} />`
    : `<ani-${n} size="24" label="x" :active="true" trigger="click" motion="full" status="pending"${Object.entries(
        EXTRA[n] ?? {},
      )
        .map(([k, v]) => vueAttr(k, v))
        .join('')} @ani-toggle="on" />`;
out(
  'App.vue',
  `<script setup lang="ts">
import type {} from 'ani-icons/vue';
import type { AniToggleEvent } from 'ani-icons';
const on = (e: AniToggleEvent) => { const a: boolean = e.detail.active; void a; };
</script>

<template>
${names.map((n) => '  ' + vueTag(n)).join('\n')}
  <!-- @vue-expect-error spinner has no active state -->
  <ani-spinner :active="true" />
  <!-- @vue-expect-error not a trigger -->
  <ani-heart trigger="hovering" />
  <!-- @vue-expect-error not a direction -->
  <ani-chevron direction="up" />
</template>
`,
);

// ---- Svelte 5 (svelte-check) ----
const svAttr = (k, v) => (v === true ? ` ${k}={true}` : typeof v == 'number' ? ` ${k}={${v}}` : ` ${k}="${v}"`);
const svTag = (n) =>
  PASSIVE[n]
    ? `<ani-${n} size={24} label="x"${Object.entries(PASSIVE[n])
        .map(([k, v]) => svAttr(k, v))
        .join('')}></ani-${n}>`
    : `<ani-${n} size={24} label="x" active={true} trigger="click" motion="full" status="pending"${Object.entries(
        EXTRA[n] ?? {},
      )
        .map(([k, v]) => svAttr(k, v))
        .join('')} onani-toggle={on}></ani-${n}>`;
out(
  'App.svelte',
  `<script lang="ts">
  import type {} from 'ani-icons/svelte';
  import type { AniToggleEvent } from 'ani-icons';
  import type { SvelteHTMLElements } from 'svelte/elements';
  const on = (e: AniToggleEvent) => { const a: boolean = e.detail.active; void a; };
  // Svelte accepts unknown custom elements with any attributes, so markup alone can't tell a
  // missing tag: assert each one's props are really typed (an unknown tag's are \`any\`)
  type IsAny<T> = 0 extends 1 & T ? true : false;
${names.map((n) => `  const _${n}: IsAny<SvelteHTMLElements['ani-${n}']['label']> = false;`).join('\n')}
</script>

${names.map(svTag).join('\n')}
`,
);
// Mistakes svelte-check must report (run.mjs requires exactly this many errors)
out(
  'Bad.svelte',
  `<script lang="ts">
  import type {} from 'ani-icons/svelte';
</script>

<ani-spinner active={true}></ani-spinner>
<ani-heart trigger="hovering"></ani-heart>
<ani-chevron direction="up"></ani-chevron>
`,
);
console.log(`generated fixtures for ${names.length} icons`);
