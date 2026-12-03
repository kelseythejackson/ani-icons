# Troubleshooting

Common problems and their fixes, roughly in the order people hit them.

## The icon doesn't show up

- **The icon isn't registered.** Each tag needs its import, once, somewhere that runs in the browser: `import 'ani-icons/heart';`. Until then `<ani-heart>` is an empty unknown element. `import 'ani-icons'` registers every icon.
- **The import was type-only.** `import type { AniHeart } from 'ani-icons'` is erased at compile time and registers nothing. Keep a plain `import 'ani-icons/heart'` next to it.
- **It's hidden at rest by design.** Check and alert only draw when `active`. Set `active` (or use `trigger="in-view"`) to see them.

## Clicking does nothing

- **It isn't a button.** Only `trigger="click"` (the default) renders a button. `trigger="manual"` and the playback modes (`hover`, `in-view`, `loop`) render an image, by design.
- **It's `disabled`.**
- **You're listening for the wrong event.** The event is `ani-toggle`, not `click` or `change`. In Angular with `ani-icons-angular`, use `(aniToggle)`.
- **Something calls `preventDefault()` on it.** A cancelled `ani-toggle` leaves `active` unchanged; that's how controlled mode works.
- **Action icons don't toggle.** Copy, send, trash and the other actions keep a constant state; `active` on them means "busy", and only your code sets it.

## `active="false"` still shows the icon as on

`active` is a boolean attribute: any value, including `"false"`, means on. Remove the attribute to turn it off.

- **Plain HTML / JS:** `el.active = false`, or `el.removeAttribute('active')`.
- **React 18:** pass `active={on ? '' : undefined}`; `active={false}` renders `active="false"`. React 19 sets the property, so `true`/`false` work.
- **Vue:** bind `:active="on || null"`; `null` removes the attribute.

## The `ani-toggle` handler never runs

- **React 18** ignores custom-event props such as `onani-toggle`. Attach the listener with a ref and `addEventListener`. React 19 supports the prop. See the [React page](../README.md#react).
- **Vue:** use `@ani-toggle`, with the hyphen.
- **Svelte 4 or legacy mode:** use `on:ani-toggle`; Svelte 5 uses `onani-toggle`.

## Framework warnings

- **Vue: "Failed to resolve component: ani-heart".** Tell Vue that `ani-*` tags are custom elements: `vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('ani-') } } })` in `vite.config`. See the [Vue page](../README.md#vue).
- **Angular: "'ani-heart' is not a known element".** Import `ANI_ICONS` from `ani-icons-angular` in the component, or add `CUSTOM_ELEMENTS_SCHEMA` to its `schemas`. See the [Angular page](../README.md#angular).
- **Angular 17 or 18: an error about `imports` on a component that isn't standalone.** Add `standalone: true` to any component that lists `ANI_ICONS` in `imports`. Angular 19 made it the default.
- **Svelte warns about a self-closing tag.** Write `<ani-heart></ani-heart>`, not `<ani-heart />`.
- **TypeScript doesn't know `<ani-*>` tags or props.** Opt into the typings once: `ani-icons/react`, `ani-icons/vue` or `ani-icons/svelte`. See [Framework usage](../README.md#framework-usage).

## Hover, in-view or loop does nothing

- **The playback add-on isn't loaded.** Import it once: `import 'ani-icons/playback'`.
- **Reduced motion is on.** `loop` and `in-view` don't animate under `prefers-reduced-motion: reduce`, and `hover` switches state instantly. That's intended. Use `motion="full"` on an instance only if you have a reason to override the visitor's setting.
- **A loop is off-screen or in a background tab.** Loops pause there and resume when visible.
- **`active` is set on a playback icon.** In playback modes the mode owns the state; don't set `active` yourself.

## `status` or `track()` does nothing

- **The status add-on isn't loaded.** Import it once: `import 'ani-icons/status'`.
- **The icon isn't an action icon.** Async states work on cart, comment, copy, download, link, location, refresh, rocket, send, share, sparkle, trash and upload.
- **A 404 shows as success.** `fetch` only rejects on network errors. Throw on `!res.ok` inside the work you pass to `track()`.

## Styling doesn't apply, or breaks the motion

- **Outside CSS can't reach inside the icon.** Use the `--ani-*` custom properties or `::part(shape | detail | accent)`. See [Customizing](../README.md#customizing).
- **The motion broke after styling a part.** A `::part()` rule overrides the icon's own styles. Only set colors, strokes, opacity and static filters there, never `transform`, `transition`, `animation` or the dash properties.
- **Ink icons vanish on a dark background.** Plain Ink is black ink. Add `ani-ink-invert` next to `ani-ink` on dark surfaces. See [Styles](../README.md#styles).

## `aria-controls` doesn't connect to the panel

Attributes on `<ani-menu>` or `<ani-chevron>` stay on the outer element and don't reach the inner button across the shadow boundary. The state that matters, `aria-expanded`, is already on the button. If you need `aria-controls`, use your own `<button>` with the icon inside as decoration (`trigger="manual" label=""`).

## Icons pop in after the page loads

Custom elements render once their script runs. Render them on the server with `ani-icons/ssr` so they paint with the HTML; the client then reuses that markup without re-rendering. See [Server rendering](../README.md#server-rendering-ssr-and-no-js-fallback).

## Still stuck?

[Open an issue](https://github.com/kelseythejackson/ani-icons/issues) with the icon, your framework and version, and a minimal example.
