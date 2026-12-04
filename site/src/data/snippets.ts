// Framework versions of the README's examples. The README marks a code block with
// <!-- docs-tabs: name --> (invisible on GitHub and npm); the site shows that block as the HTML tab
// and these as the others. Keep each one equivalent to the README's, and complete enough to paste.
import { snippets, type Tab } from '../lib/frameworks';

type Others = Omit<Record<Tab['fw'], string>, 'html'>;
const langs = { react: 'jsx', vue: 'vue', svelte: 'svelte', angular: 'angular-ts' } as const;
const tabs = (o: Others): Tab[] =>
  (Object.keys(langs) as (keyof Others)[]).map((fw) => ({ fw, lang: langs[fw], code: o[fw] }));
const fromGenerator = (t: Tab[]) => t.filter((x) => x.fw !== 'html');

export const SNIPPETS: Record<string, Tab[]> = {
  // Getting started: the README's first example
  intro: fromGenerator(
    snippets(
      [
        {
          tag: 'ani-heart',
          attrs: [
            ['size', '32'],
            ['color', 'crimson'],
          ],
        },
      ],
      ['ani-icons/heart'],
    ),
  ),

  // Playback: the four modes
  'playback-modes': tabs({
    react: `import 'ani-icons/bell';
import 'ani-icons/check';
import 'ani-icons/send';
import 'ani-icons/playback';

export function Example() {
  return (
    <>
      <ani-bell trigger="hover" />  {/* plays while hovered or focused */}
      <a className="card" href="/alerts">
        <ani-bell trigger="hover" target=".card" />  {/* hovering the whole card plays it */}
        Alerts
      </a>
      <ani-check trigger="in-view" label="Verified" />  {/* plays once when scrolled into view */}
      <ani-send trigger="loop" />  {/* plays, rests, repeats */}
    </>
  );
}`,
    vue: `<script setup>
import 'ani-icons/bell';
import 'ani-icons/check';
import 'ani-icons/send';
import 'ani-icons/playback';
</script>

<template>
  <ani-bell trigger="hover" />  <!-- plays while hovered or focused -->
  <a class="card" href="/alerts">
    <ani-bell trigger="hover" target=".card" />  <!-- hovering the whole card plays it -->
    Alerts
  </a>
  <ani-check trigger="in-view" label="Verified" />  <!-- plays once when scrolled into view -->
  <ani-send trigger="loop" />  <!-- plays, rests, repeats -->
</template>`,
    svelte: `<script>
  import 'ani-icons/bell';
  import 'ani-icons/check';
  import 'ani-icons/send';
  import 'ani-icons/playback';
</script>

<!-- plays while hovered or focused -->
<ani-bell trigger="hover"></ani-bell>

<!-- hovering the whole card plays it -->
<a class="card" href="/alerts">
  <ani-bell trigger="hover" target=".card"></ani-bell>
  Alerts
</a>

<!-- plays once when scrolled into view -->
<ani-check trigger="in-view" label="Verified"></ani-check>

<!-- plays, rests, repeats -->
<ani-send trigger="loop"></ani-send>`,
    angular: `import { Component } from '@angular/core';
import { ANI_ICONS } from 'ani-icons-angular';
import 'ani-icons/bell';
import 'ani-icons/check';
import 'ani-icons/send';
import 'ani-icons/playback';

@Component({
  selector: 'app-example',
  standalone: true, // the default from Angular 19
  imports: [ANI_ICONS],
  template: \`
    <ani-bell trigger="hover"></ani-bell>
    <a class="card" href="/alerts">
      <ani-bell trigger="hover" target=".card"></ani-bell>
      Alerts
    </a>
    <ani-check trigger="in-view" label="Verified"></ani-check>
    <ani-send trigger="loop"></ani-send>
  \`,
})
export class ExampleComponent {}`,
  }),

  // Async states: track() from the click
  'async-track': tabs({
    react: `import 'ani-icons/send';
import 'ani-icons/status';

export function SendButton({ body }) {
  return (
    <ani-send
      onani-toggle={(e) =>
        e.currentTarget
          .track(fetch('/api/messages', { method: 'POST', body }))
          .catch(() => {}) // the icon shows the error
      }
    />
  );
}`,
    vue: `<script setup>
import 'ani-icons/send';
import 'ani-icons/status';

const props = defineProps(['body']);
const send = (e) =>
  e.currentTarget
    .track(fetch('/api/messages', { method: 'POST', body: props.body }))
    .catch(() => {}); // the icon shows the error
</script>

<template>
  <ani-send @ani-toggle="send" />
</template>`,
    svelte: `<script>
  import 'ani-icons/send';
  import 'ani-icons/status';

  let { body } = $props();
  const send = (e) =>
    e.currentTarget
      .track(fetch('/api/messages', { method: 'POST', body }))
      .catch(() => {}); // the icon shows the error
</script>

<ani-send onani-toggle={send}></ani-send>`,
    angular: `import { Component, input } from '@angular/core';
import { ANI_ICONS } from 'ani-icons-angular';
import type { AniSend } from 'ani-icons';
import 'ani-icons/send';
import 'ani-icons/status';

@Component({
  selector: 'app-send',
  standalone: true, // the default from Angular 19
  imports: [ANI_ICONS],
  template: \`<ani-send #icon (aniToggle)="send(icon)"></ani-send>\`,
})
export class SendComponent {
  body = input('');
  send(icon: AniSend) {
    icon
      .track(fetch('/api/messages', { method: 'POST', body: this.body() }))
      .catch(() => {}); // the icon shows the error
  }
}`,
  }),

  // Async states: driven from your own state
  'async-status': tabs({
    react: `import 'ani-icons/download';
import 'ani-icons/status';

export function DownloadButton({ busy }) {
  return <ani-download status={busy ? 'pending' : undefined} />;
}`,
    vue: `<script setup>
import 'ani-icons/download';
import 'ani-icons/status';

defineProps(['busy']);
</script>

<template>
  <!-- null removes the attribute -->
  <ani-download :status="busy ? 'pending' : null" />
</template>`,
    svelte: `<script>
  import 'ani-icons/download';
  import 'ani-icons/status';

  let { busy } = $props();
</script>

<ani-download status={busy ? 'pending' : undefined}></ani-download>`,
    angular: `import { Component, input } from '@angular/core';
import { ANI_ICONS } from 'ani-icons-angular';
import 'ani-icons/download';
import 'ani-icons/status';

@Component({
  selector: 'app-download',
  standalone: true, // the default from Angular 19
  imports: [ANI_ICONS],
  template: \`<ani-download [status]="busy() ? 'pending' : null"></ani-download>\`,
})
export class DownloadComponent {
  busy = input(false);
}`,
  }),
};
