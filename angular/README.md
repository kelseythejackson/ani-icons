# ani-icons-angular

Angular directives for the `ani-icons` package. They give the `<ani-*>` Web Components typed inputs and outputs, so Angular's `strictTemplates` checks every binding, and `[(active)]` two-way binding works.

Without this package, Angular only types `$event` and template refs on custom elements. It never checks property bindings, so `[trigger]="'hovr'"` would compile.

```bash
npm install ani-icons ani-icons-angular
```

Needs Angular 17.3 or newer. CI builds the wrapper and compiles the examples below with Angular 19.2 (strict templates); other versions, and apps without zone.js, haven't been tested yet. The directives are standalone; no NgModule is needed.

**On Angular 17 or 18**, components aren't standalone by default, so add `standalone: true` to any component that lists `ANI_ICONS` in `imports` (Angular 19 made it the default). To use the directives from an NgModule instead, put `ANI_ICONS` in the module's `imports`.

## Usage

```ts
import { Component, signal } from '@angular/core';
import { ANI_ICONS } from 'ani-icons-angular';
import type { AniToggleEvent } from 'ani-icons';

// Register only the icons you use (the directives don't register anything)
import 'ani-icons/menu';
import 'ani-icons/heart';

@Component({
  selector: 'app-nav',
  imports: [ANI_ICONS], // no CUSTOM_ELEMENTS_SCHEMA needed
  template: `
    <ani-menu [(active)]="open"></ani-menu>
    @if (open()) { <nav>…</nav> }

    <ani-heart [active]="liked()" (aniToggle)="onLike($event)"></ani-heart>
  `,
})
export class NavComponent {
  open = signal(false);
  liked = signal(false);

  // Controlled mode: keep the heart unchanged until the server confirms
  async onLike(e: AniToggleEvent) {
    e.preventDefault();
    const res = await fetch('/api/like', { method: e.detail.active ? 'POST' : 'DELETE' });
    if (res.ok) this.liked.set(e.detail.active);
  }
}
```

**Use signals for state you change after an async step**, as `onLike` does above. Angular 21 apps are zoneless by default, so setting a plain field after an `await` or a timer doesn't re-render, and the heart would stay unchanged. Signals re-render with or without zone.js, on every supported version. `[(active)]` binds directly to a signal (`open` above), and plain fields still work with `[(active)]` itself.

You can also import the directives one by one: `AniToggleIconDirective`, `AniPlayDirective`, `AniChevronDirective`, `AniCopyDirective`, `AniProgressDirective`, `AniDownloadDirective` and `AniSpinnerDirective`.

## API

### All icons

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number \| string \| null` | `null` (24px) | Number (px) or any CSS length |
| `color` | `string \| null` | `null` (`currentColor`) | Any CSS color |
| `speed` | `number \| string \| null` | `null` (1) | Speed multiplier; `2` is twice as fast |
| `label` | `string \| null` | `null` (icon default) | Accessible name. `''` makes a non-interactive icon decorative |
| `motion` | `'reduce' \| 'full' \| null` | `null` (follow OS) | Override reduced motion for this instance |

### `<ani-heart>`, `<ani-menu>`, `<ani-bell>`, `<ani-check>`, `<ani-alert>`, `<ani-trash>`, `<ani-refresh>`, `<ani-bookmark>`, `<ani-send>`, `<ani-back>`, `<ani-search>`, `<ani-eye>`, `<ani-share>`, `<ani-undo>`, `<ani-pin>`, `<ani-lock>`, `<ani-filter>`, `<ani-theme>`, `<ani-star>`, `<ani-plus>`, `<ani-volume>`, `<ani-settings>`, `<ani-edit>`, `<ani-external>`, `<ani-logout>`, `<ani-cart>`, `<ani-fullscreen>`, `<ani-more>`, `<ani-mic>`, `<ani-folder>`, `<ani-thumbs>`, `<ani-code>`, `<ani-comment>`, `<ani-link>`, `<ani-attach>`, `<ani-close>`, `<ani-info>`, `<ani-sort>`, `<ani-location>`, `<ani-calendar>`, `<ani-camera>`, `<ani-mail>`, `<ani-sidebar>`, `<ani-flag>`, `<ani-repeat>`, `<ani-wifi>`, `<ani-sparkle>`, `<ani-home>`, `<ani-globe>`, `<ani-clock>`, `<ani-skip>`, `<ani-shield>`, `<ani-rocket>`: `AniToggleIconDirective`

For `<ani-trash>`, `<ani-refresh>`, `<ani-send>`, `<ani-share>`, `<ani-settings>`, `<ani-cart>`, `<ani-comment>`, `<ani-link>`, `<ani-location>`, `<ani-sparkle>` and `<ani-rocket>`, `(aniToggle)` fires on every click (delete, refresh or send there) and clicks don't change `active`. On the trash it holds the lid open (`[active]="dragOver()"`); on refresh it means syncing and on send it means sending (`[active]="busy()"`). `<ani-back>`, `<ani-undo>`, `<ani-edit>`, `<ani-external>`, `<ani-logout>`, `<ani-attach>`, `<ani-close>`, `<ani-camera>`, `<ani-mail>`, `<ani-home>` and `<ani-skip>` just emit `(aniToggle)`: act there.

| Input / output | Type | Description |
| --- | --- | --- |
| `active` | `boolean`, two-way (`[(active)]`) | On, pressed, or expanded state. Updated after the user toggles, unless the event was cancelled |
| `disabled` | `boolean` (bare attribute works) | Disables the toggle button |
| `trigger` | `AniTrigger \| null` | `'click'` (default) is a toggle button; `'manual'` is presentational. `'hover'`, `'in-view'` and `'loop'` are playback modes: add `import 'ani-icons/playback'` once (see the main README) |
| `target` | `string \| null` | With `trigger="hover"`: the closest ancestor matching this selector drives the hover |
| `(aniToggle)` | `AniToggleEvent` | Fires before the state changes. `preventDefault()` keeps the current state |

### `<ani-play>`: `AniPlayDirective`

Everything from `AniToggleIconDirective`, where `active` means playing, plus:

| Input | Type | Description |
| --- | --- | --- |
| `activeLabel` | `string \| null` | Label while playing, naming the pause action. Default "Pause". `label` names the play action |

```html
<ani-play [(active)]="playing" label="Play video" activeLabel="Pause video"></ani-play>
```

### `<ani-chevron>`: `AniChevronDirective`

Everything from `AniToggleIconDirective`, where `active` means expanded, plus:

| Input | Type | Description |
| --- | --- | --- |
| `direction` | `'down' \| 'right' \| null` | Resting direction. `'down'` (default) flips to up; `'right'` turns to point down |

```html
<ani-chevron [(active)]="open" label="Order details" direction="right"></ani-chevron>
```

### `<ani-copy>`: `AniCopyDirective`

All-icon inputs, plus the following. There's deliberately no `[(active)]`: the icon reverts itself after `duration`, so a two-way binding would go stale. For the controlled pattern, set `active` through a template ref.

| Input / output | Type | Description |
| --- | --- | --- |
| `disabled` | `boolean` | Disables the button |
| `trigger` | `AniTrigger \| null` | `'click'` (default), presentational `'manual'`, or a playback mode (`'hover'`, `'in-view'`, `'loop'`; needs `ani-icons/playback`) |
| `target` | `string \| null` | With `trigger="hover"`: the closest ancestor matching this selector drives the hover |
| `activeLabel` | `string \| null` | Announced when the check appears. Default "Copied" |
| `duration` | `number \| null` | How long the check shows, in ms. Default 1500 |
| `(aniToggle)` | `AniToggleEvent` | Fires on every click: copy here. `preventDefault()` to show the check only after success |

```html
<ani-copy #copy label="Copy link" activeLabel="Link copied"
  (aniToggle)="onCopy($event, copy)"></ani-copy>
```

```ts
onCopy(event: AniToggleEvent, copy: AniCopy) {
  event.preventDefault();
  navigator.clipboard.writeText(location.href).then(() => (copy.active = true));
}
```

### `<ani-progress>`: `AniProgressDirective`

All-icon inputs, plus:

| Input | Type | Description |
| --- | --- | --- |
| `value` | `number \| null` | Current progress, 0 to `max`; clamped |
| `max` | `number \| null` | The value that means "done". Default 100 |

```html
<ani-progress [value]="uploaded()" label="Uploading report.pdf"></ani-progress>
```

### `<ani-download>`, `<ani-upload>`: `AniDownloadDirective`

Everything from `AniToggleIconDirective`, where `active` means downloading (or uploading), plus the following. `(aniToggle)` fires on every click (start the download there), and clicks don't change `active` or `done`.

| Input | Type | Description |
| --- | --- | --- |
| `done` | `boolean` (bare attribute works) | Finished state: a check replaces the arrow |

```html
<ani-download label="Download report.pdf" [active]="busy()" [done]="finished()" (aniToggle)="start()"></ani-download>
```

### `<ani-spinner>`: `AniSpinnerDirective`

| Input | Type | Description |
| --- | --- | --- |
| `paused` | `boolean` (bare attribute works) | Freezes the animation |

### Async states on action icons: `AniStatusDirective`

On `<ani-cart>`, `<ani-comment>`, `<ani-copy>`, `<ani-download>`, `<ani-link>`, `<ani-location>`, `<ani-refresh>`, `<ani-rocket>`, `<ani-send>`, `<ani-share>`, `<ani-sparkle>`, `<ani-trash>` and `<ani-upload>`, alongside each icon's own directive. Import `ani-icons/status` once for these to take effect.

| Input | Type | Description |
| --- | --- | --- |
| `status` | `'pending' \| 'success' \| 'error' \| null` | The operation's state; `null` returns to rest |
| `pendingLabel`, `successLabel`, `errorLabel` | `string \| null` | Announcements, overriding each icon's defaults ("Sending…", "Sent", "Couldn't send") |

```html
<ani-send [status]="state()" successLabel="Message sent"></ani-send>
```

For a promise, `el.track(promise)` on a template ref does the same with no state of your own.

## Notes

- **Use `(aniToggle)`, not `(ani-toggle)`.** Both fire, but `(aniToggle)` is declared on the directive, so it's typed even without Angular's strict DOM event checking.
- **`active` takes a binding.** Write `[active]="true"` or `[(active)]`. A bare `active` attribute is a type error, because model inputs can't transform strings. `disabled` and `paused` do accept bare attributes.
- **Inputs are written as attributes**, and `null` removes one. This works even if the icon is registered after Angular renders it.
- **Async states (`ani-icons/status`) have no inputs yet.** `status`, `pending-label`, `success-label` and `error-label` aren't declared on the directives, so `[status]="…"` fails under `strictTemplates`. Call `track()` on the element instead, through a template ref; importing `ani-icons/status` types it:

  ```ts
  import { Component, inject } from '@angular/core';
  import { HttpClient } from '@angular/common/http';
  import { firstValueFrom } from 'rxjs';
  import { ANI_ICONS } from 'ani-icons-angular';
  import type { AniSend } from 'ani-icons';
  import 'ani-icons/send';
  import 'ani-icons/status';

  @Component({
    selector: 'app-send',
    imports: [ANI_ICONS],
    template: `<ani-send #send label="Send message" (aniToggle)="onSend(send)"></ani-send>`,
  })
  export class SendComponent {
    private http = inject(HttpClient);
    onSend(send: AniSend) {
      // pending → success or error, announced; clicks are ignored while pending
      send.track(firstValueFrom(this.http.post('/api/messages', { text: '…' }))).catch(() => {});
    }
  }
  ```
- **Cancelling from any listener is safe.** The directive reads the element's real state after the event has finished, so `[(active)]` stays correct even if a separate `(ani-toggle)` handler calls `preventDefault()`.

## Development

```bash
npm install
npm run build   # ng-packagr → dist/ (Ivy partial compilation); publish from dist/
```

MIT licensed.
