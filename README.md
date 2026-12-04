# ani-icons

Tiny, accessible, animated SVG icons as **Web Components**. They work in plain HTML, React, Vue, Svelte, and Angular, with zero runtime dependencies. A shared base (**2.0 KB gzipped**) is downloaded once, then each icon adds **at most 657 B**. The one exception is `<ani-copy>` (902 B), which carries extra behavior: an auto-revert timer and its own screen-reader announcement. All sixty icons together come to about 13.0 KB.

<!-- docs-tabs: intro -->
```html
<script type="module">import 'ani-icons/heart';</script>
<ani-heart size="32" color="crimson"></ani-heart>
```

## Why this stack

| Choice | Why | Tradeoff |
| --- | --- | --- |
| **Inline SVG + CSS animations** | GPU-friendly transforms and opacity, no animation runtime, themeable with `currentColor` and CSS variables, honors `prefers-reduced-motion` in pure CSS | Complex timelines (sequencing, physics) are harder than in GSAP or Framer Motion |
| **Web Components (Shadow DOM)** | One implementation for every framework; styles can't leak in or out | React 18 passes non-string props as attributes (React 19 is fine). Server rendering needs `ani-icons/ssr` (declarative shadow DOM); without it, icons appear only once JS runs |
| **Constructable stylesheets** | One parsed stylesheet per icon type, shared by every instance | Evergreen browsers only (by design) |
| Not Lottie (on the web) | ~60 KB player, JSON from After Effects, hard to recolor or theme | For native apps, `toLottie()` exports each icon as Lottie (see [Lottie](#lottie-for-native-apps)) |

Target: the last 2 versions of Chrome, Edge, Firefox, and Safari.

## Install and import

```sh
npm install ani-icons
```

```js
// Tree-shakable: only the icons you import are bundled and registered
import 'ani-icons/spinner';
import 'ani-icons/heart';

// Or register everything at once
import 'ani-icons';

// Classes are exported for subclassing and instanceof checks
import { AniHeart } from 'ani-icons';
```

Importing an icon module registers its tag (a deliberate side effect, declared in `package.json#sideEffects`).

### From a CDN (no build step)

Each icon is a standard ES module whose shared code loads through relative imports, so it works straight from a CDN. Pin the version you tested with:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/ani-icons@0.1.0/dist/icons/heart.js"></script>
<!-- or every icon: .../ani-icons@0.1.0/dist/index.js -->
<!-- optional Ink style: -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/ani-icons@0.1.0/themes/ink.css">

<ani-heart label="Like post"></ani-heart>
```

### Icon metadata

`ani-icons/meta.json` lists every icon's tag, kind (`toggle`, `action` or `indicator`), category and search keywords (`trash` → "delete", "remove", "bin"…), for icon pickers, design tools and code assistants:

```js
import meta from 'ani-icons/meta.json' with { type: 'json' };
const match = meta.icons.find((i) => i.keywords.includes('delete')); // → { name: 'trash', tag: 'ani-trash', … }
```

## Shared API (all icons)

| Attribute / property | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | number (px) or CSS length | `24px` | Width and height |
| `color` | CSS color | `currentColor` | Stroke and fill color |
| `speed` | number | `1` | Animation speed multiplier (`2` is twice as fast) |
| `active` | boolean | `false` | The icon's "on" state. What that means depends on its kind: toggles are on, pressed or expanded; action icons are busy or held open; indicators show what they report (check and alert appear, wifi is connecting, clock is waiting) |
| `trigger` | `"click"` \| `"manual"` \| `"hover"` \| `"in-view"` \| `"loop"` | per icon | `click` renders a toggle `<button>`; `manual` is presentational and app-driven. The last three are [playback modes](#playback-hover-in-view-loop) |
| `target` | CSS selector | — | With `trigger="hover"`: the closest ancestor matching it drives the hover (e.g. `".card"`) |
| `label` | string | per icon | Accessible name. `label=""` makes a non-interactive icon decorative |
| `disabled` | boolean | `false` | Disables the toggle button |
| `motion` | `"reduce"` \| `"full"` | — | Override the OS reduced-motion setting for this instance |

**Method:** `el.toggle(force?)`. **Event:** `ani-toggle` with `detail: { active }`. It bubbles, is composed, and is **cancelable**: call `preventDefault()` to control `active` yourself.

### Playback: hover, in-view, loop

For marketing pages, onboarding and empty states, where the icon is decoration rather than a control. Import the add-on once (about 1.3 KB gzipped, on top of the base; pages that don't import it don't pay for it):

```js
import 'ani-icons/playback';
```

<!-- docs-tabs: playback-modes -->
```html
<ani-bell trigger="hover"></ani-bell>                    <!-- plays while hovered or focused -->
<a class="card" href="/alerts">
  <ani-bell trigger="hover" target=".card"></ani-bell>  <!-- hovering the whole card plays it -->
  Alerts
</a>
<ani-check trigger="in-view" label="Verified"></ani-check>  <!-- plays once when scrolled into view -->
<ani-send trigger="loop"></ani-send>                        <!-- plays, rests, repeats -->
```

| Mode | Plays | Stops |
| --- | --- | --- |
| `hover` | While the pointer is over the icon, or over its `target` ancestor, or keyboard focus is inside that ancestor | On leave (it reverses back to rest) |
| `in-view` | Once, the first time the icon is at least half visible | After one play. The checkmark and alert are hidden at rest, so they stay shown |
| `loop` | Continuously: the motion, a hold, back to rest, a pause | Pauses while off-screen and in background tabs |

**`el.play()`** plays the motion once (on, hold, back to rest) in any mode except `click`, and returns a promise that resolves at rest. Calls during a run share it. Use it to draw attention to a manual icon, e.g. `bell.play()` when a notification arrives.

- **Accessibility:** in these modes the icon is an image (`role="img"` with its `label`, or decorative with `label=""`), never a button or a live region, so a looping checkmark doesn't keep announcing. The mode owns the visual state: don't set `active` yourself. Put any real action on the surrounding link or button.
- **Reduced motion:** `loop` and `in-view` don't animate (in-view still reveals the checkmark and alert, without motion). `hover` switches state instantly. `motion="full"` opts an instance out, as everywhere else.
- **What "the motion" is:** the same change a user would trigger: `active` for most icons, `done` for download, the `--ani-nudge` for back. Spinner and progress show live state, so they ignore playback.
- **Speed:** `speed` scales the hold and the pause between loops as well as the motion.


### Async states: pending, success, error

The action icons (cart, comment, copy, download, link, location, refresh, rocket, send, share, sparkle, trash, upload) can show an operation's progress: busy while it runs, then a check or an error, then back to rest. Import the add-on once (about 2.1 KB gzipped, only on pages that use it):

<!-- docs-tabs: async-track -->
```js
import 'ani-icons/status';

sendIcon.addEventListener('ani-toggle', async () => {
  try {
    const res = await sendIcon.track(fetch('/api/messages', { method: 'POST', body })); // the response, as usual
  } catch (err) {
    // the icon has already shown the error; your code still decides what else to do
  }
});
```

<!-- docs-tabs: async-status -->
```html
<!-- or drive it yourself, e.g. from framework state -->
<ani-download status="pending"></ani-download>
```

| State | Looks like | Announced (default) |
| --- | --- | --- |
| `pending` | The icon's own busy motion: download drops, refresh spins, send flies, trash holds its lid open. Repeat clicks are ignored | "Sending…", "Downloading…" (politely) |
| `success` | A check: download's, upload's and copy's own, or one that draws in while the glyph shrinks away (cart, comment, link, location, refresh, rocket, send, share, sparkle, trash) | "Sent", "Downloaded" (copy says "Copied" itself) |
| `error` | A short shake in `--ani-error-color` (default `#d92d20`) | "Couldn't send" (assertively) |

- **`el.track(work, opts)`** takes a promise or a function. It sets `pending`, then `success` or `error`, and returns to rest after `reset` ms (default 2000; `false` keeps the final state). It returns the same promise, so errors still reach your code. A newer call takes over from an older one.
- **`status` attribute / property** sets a state directly. Remove it to return to rest.
- **Announcement text:** per call (`track(p, { success: 'Message sent', error: 'Not sent: you\'re offline' })`) or with `pending-label`, `success-label` and `error-label` attributes. Decorative icons (`label=""`) stay silent.
- **Styling:** `--ani-success-color` colors every success check, the shared one and copy's, download's and upload's own (default: the accent color), and `--ani-error-color` the error. `::part(status)` targets the shared check. In Ink, the shared check gets the same shadow as the icon. Reduced motion: the glyph swaps instantly and errors don't shake.
- **Download and upload** also have a `done` attribute: the finished look on its own, with no announcement. With the add-on, use `status` or `track()` instead; `success` sets `done` for you and announces it.
- Other icons ignore `status`: a toggle's state is `active`.

### Server rendering (SSR) and no-JS fallback

`ani-icons/ssr` renders icons on the server with [declarative shadow DOM](https://developer.mozilla.org/docs/Web/HTML/Element/template#shadowrootmode), so they paint with the HTML: no pop-in, no layout shift, and they show (in their resting or active state) even if JavaScript never loads. It runs in any JS runtime (Node, Deno, Bun, edge workers) and needs no DOM.

```js
import { renderIcon, injectShadowRoots } from 'ani-icons/ssr';

renderIcon('heart', { size: 32, label: 'Like post', active: true });
// → '<ani-heart size="32" … ><template shadowrootmode="open">…</template></ani-heart>'

injectShadowRoots(html); // the same for every <ani-*> tag in a rendered page
```

**Astro** (works for every page, static or on-demand), in `src/middleware.ts`:

```ts
import { defineMiddleware } from 'astro:middleware';
import { injectShadowRoots } from 'ani-icons/ssr';

export const onRequest = defineMiddleware(async (_, next) => {
  const res = await next();
  if (!res.headers.get('content-type')?.includes('text/html')) return res;
  const headers = new Headers(res.headers);
  headers.delete('content-length'); // the body grows, so the old length would truncate it
  return new Response(injectShadowRoots(await res.text()), { status: res.status, statusText: res.statusText, headers });
});
```

The same post-processing works anywhere you get the HTML as a string (Express, Fastify, Eleventy transforms, SvelteKit's `transformPageChunk`). In React server components, render the string: `<span dangerouslySetInnerHTML={{ __html: renderIcon('heart', props) }} />`.

- **Hydration:** load the client modules as usual. Each icon keeps the server-rendered DOM instead of re-rendering it, so nothing moves and an animation that's already running (a liked heart's pulse) doesn't replay.
- **Without JavaScript:** icons render in the state their attributes describe. Clicks, motion triggered by state changes, and announcements need the client modules.
- **Weight:** declarative shadow roots can't share a stylesheet, so each icon carries its own (about 1.5–2.5 KB of HTML, mostly repeated CSS that gzip/brotli compress well; on the docs site, a page with about 60 icons gains roughly 120 KB of HTML, or 10 KB gzipped).
- Comments, `<script>`, `<style>`, `<textarea>` and `<title>` are skipped, and elements that already have a shadow root are left alone.

### Static and animated files (SVG, PNG, GIF, APNG, WebP, video)

`ani-icons/export` turns a live icon into files for email, slides, docs, design tools and native apps, in its current look (size, color, style, text direction). Browser only.

```js
import { toSVG, toPNG, toGIF, toAPNG, toWebP, toLottie, toFrames } from 'ani-icons/export';

const el = document.querySelector('ani-heart');
toSVG(el);                                   // string, current state
await toPNG(el, { scale: 2 });               // Blob, current state
await toGIF(el, { scale: 2 });               // Blob, animated, on white
await toAPNG(el, { scale: 2, reduced: true }); // Blob, reduced-motion version
JSON.stringify(await toLottie(el));          // Lottie JSON, for native apps
```

- **Static SVG** uses plain presentation attributes (no CSS): transforms are baked into matrices, clip-paths become `<clipPath>` shapes, and the Ink style's shadow and tilt become an SVG filter and transform. It renders the same in `<img>`, design tools and converters.
- **Animated files play the real motion**, captured frame by frame from the icon's CSS: rest → on → hold → back → pause, looping. Icons that repeat (spinner) export one cycle. The checkmark and alert are hidden at rest, so their animations start on the shown state: email clients that show only the first frame (Outlook on Windows) still show the icon.
- **`reduced: true`** exports the reduced-motion version, for places that can't follow the OS setting themselves (email, native apps). Offer it alongside.
- **Which format:** GIF for email and chat (on white by default; GIF transparency is on/off only, which leaves jagged edges); APNG for transparent animation on the web and in slides (it's usually the smallest for flat icons, and lossless when the animation has 256 colors or fewer); WebP where you need it (needs Chrome, Edge or Firefox to encode).
- **Options:** `size`, `scale` (pixel density), `fps`, `reduced`, `background` (a color, or `null` for transparent), `hold` and `pause` (ms), and `quality` for WebP. `toFrames()` returns the raw frames if you want your own encoder.

Every icon page on the docs site has **SVG**, **PNG**, **GIF**, **APNG**, **WebP** and **Lottie** download buttons for the playground's current settings.

#### Every icon, every format: `npm run export`

From a clone of this repo, `npm run export` writes all of the above (Lottie included) for every icon to `exports/`, plus video made with ffmpeg: **MP4** (H.264 on a solid background, for slides and video tools), **WebM** (VP9 with transparency, for the web) and **MOV** (ProRes 4444 with transparency, for Keynote and Final Cut). It runs the same `ani-icons/export` code in a real browser via Playwright (your installed Chrome, or `npx playwright install chromium`), and writes a `manifest.json` with every file's size.

```bash
npm run build
npm run export                                   # all icons, all formats, 96 px at 2×
npm run export -- --icons heart,bell --size 128 --style ink --formats gif,apng,mp4
```

Options: `--out`, `--icons`, `--size`, `--scale`, `--style line|ink|both`, `--formats svg,png,gif,apng,webp,lottie,mp4,webm,mov`, `--no-reduced`, `--background`, `--browser chrome|chromium|firefox|webkit`. Video needs `ffmpeg` on your PATH (skipped with a warning otherwise).

#### Lottie (for native apps)

`toLottie(el)` exports the icon's motion as [Lottie](https://airbnb.io/lottie/) JSON for lottie-ios, lottie-android, lottie-react-native, Flutter's `lottie` and lottie-web: vector, so it's sharp at any size, and usually 2–12 KB.

- **Markers** `rest`, `on` and `off` let an app play just the half it needs, which is how you make it interactive natively (the web component's `active` state, as playback segments):

  ```swift
  // iOS (lottie-ios 4): play the marker's range
  likeView.play(marker: liked ? "on" : "off")
  ```

  ```kotlin
  // Android (lottie-android)
  likeView.setMinAndMaxFrame(if (liked) "on" else "off")
  likeView.playAnimation()
  ```

  The `on` marker covers the motion and the hold; `off` covers going back to rest.

  The file starts at rest (unlike the GIF, the checkmark and alert start hidden). The spinner is one seamless cycle with no markers.
- **`reduced: true`** exports the reduced-motion version. Check the platform setting (`UIAccessibility.isReduceMotionEnabled` on iOS, the animator duration scale on Android) and load that file instead. The web component does this for you; native code has to.
- **Accessibility is yours on native:** a Lottie view is just a picture. Give it a label (`accessibilityLabel` / `contentDescription`) and, for toggles, the selected/checked state, as the web component's `<button aria-pressed>` does.
- **What's in the file:** shape layers, transforms, opacity, trim paths (the line-drawing effects) and masks (the play and bookmark clips), which are supported by every Lottie player. Colors are baked in as exported; recolor in code with the player's value providers, or export again. The Ink style's drop shadow becomes an offset copy of the shapes, which matches at rest; mid-fade frames of a translucent shape differ slightly from the browser's shadow.
- **How it's checked:** every icon's Lottie file is rendered frame by frame and compared pixel by pixel with the live icon:
  - **Skia's Skottie:** within 1.5% of painted pixels on every frame (`npm test` enforces this).
  - **lottie-web:** within 6.5% (its anti-aliased edges sit a fraction of a pixel differently; icons with many short strokes, like the theme icon's rays, show it most).
  - **lottie-ios 4.6.1** in the iOS 26.2 Simulator (iPhone 17 Pro), with both renderers (Core Animation, the default on device, and Main Thread): all 60 icons plus 4 in the Ink style, up to 5 frames each through rest, on and off, every one within 1% of the live icon (worst: 0.95%, the Ink Wi-Fi icon). `npm run check:ios` reruns it (macOS with Xcode only, so not in CI; run it before a release).
  - **lottie-android** hasn't been run.
- **Written for lottie-ios's quirks:** masked shapes carry their transform in their points (lottie-ios doesn't move a mask with an animated layer transform), and a fully trimmed stroke is also made transparent (its Core Animation renderer draws the round caps of a zero-length trim).
## Customizing

There are two ways to customize the icons, from simplest to most specific: **CSS custom properties** and **parts**. For different artwork or motion, subclass an icon instead (see [Adding an icon](CONTRIBUTING.md#adding-an-icon)).

<!-- docs-example: parts-varied -->

### CSS custom properties (theme-wide or per instance)

```css
/* Sample values; the defaults are in the table below */
:root {
  --ani-size: 20px;
  --ani-color: currentColor;
  --ani-active-color: #e11d48; /* every on state: liked, saved, open, copied… */
  --ani-accent-color: #2f4bff; /* the one accent mark per icon (two-color look) */
  --ani-speed: 1;
  --ani-stroke: 2.5;           /* stroke width in a 24-unit viewBox */
  --ani-focus-color: #2563eb;  /* focus ring */
  --ani-focus-radius: 6px;
}
ani-spinner, ani-progress { --ani-track-opacity: .15; }
a:hover ani-back { --ani-nudge: 1; }
```

| Property | Default | Applies to |
| --- | --- | --- |
| `--ani-size` | `24px` | All icons |
| `--ani-color` | `currentColor` | All icons |
| `--ani-active-color` | the icon's color | Icons with an on state, while `active` (liked, saved, open, copied, playing…). For action icons, `active` means busy or held open, so it recolors those states too. No effect on icons that never turn on: the hover-nudge actions (attach, back, camera, close, edit, external, home, logout, mail, skip, undo), spinner and progress. Color those with `--ani-color` |
| `--ani-accent-color` | the icon's color | Each icon's accent mark: the heart's inner heart, the bell's clapper, the arrowheads, the check's tick. Set it to give the set a second color (e.g. `#2f4bff`). While an icon is on, `--ani-active-color` (when set) colors the accent too. Icons without an accent (chevron, close, plus, more, fullscreen) ignore it |
| `--ani-speed` | `1` | All animations (a multiplier) |
| `--ani-stroke` | `2.5` | All stroke widths, on the 24-unit grid |
| `--ani-focus-color` / `--ani-focus-radius` | `Highlight` / `4px` | Focus ring on clickable icons |
| `--ani-track-opacity` | `.2` | Spinner, progress |
| `--ani-nudge` | `0` | Icons with a hover nudge: attach, back, camera, close, edit, external, home, logout, mail, skip, undo (`1` = nudged, for use inside links) |

**Which color goes where.** Three tokens color an icon, and which one applies depends on whether the icon is on (`active`). Each cell lists the first token that's set:

| | At rest | While on (`active`) |
| --- | --- | --- |
| **Lines** | `--ani-color`, else the style's default (the text color in Line, `--ani-ink` in Ink) | `--ani-active-color`, else the rest color |
| **Accent mark** | `--ani-accent-color`, else the line color | `--ani-active-color`, else `--ani-accent-color`, else the line color |

So `--ani-accent-color` gives the set a second color, and `--ani-active-color` is the color of "on": when you set it, the whole icon takes it while on, accent included.

<!-- docs-example: property-gallery -->

Attributes take precedence over inherited variables. In React, the bundled typings accept `style={{ '--ani-color': 'red' }}` without a cast.

<!-- docs-example: theme-scope -->

### Parts

Every icon labels its pieces with the same three content parts (`shape`, `detail` and `accent`), plus `svg` and `wrapper` for the containers, so one stylesheet can theme the whole set. `accent` has two roles: the icon's accent mark, and flourishes that appear only during an animation.

| Part | What it is | Examples |
| --- | --- | --- |
| `::part(shape)` | The main silhouette | the heart, the bell's body, the menu bars, the trash can |
| `::part(detail)` | Secondary lines and marks | the trash can's slats, the clock's hour hand, the progress and spinner tracks |
| `::part(accent)` | The accent mark (colored by `--ani-accent-color`), and flourishes that appear during an animation | the check's tick, the trash lid, the arrowheads, the bell's clapper; the heart's burst ring, the copy and download checks |
| `::part(svg)` / `::part(wrapper)` | The `<svg>`, and the `<span>` or `<button>` around it | |

<!-- docs-example: parts-anatomy -->

Not every icon has all three; each icon's doc page lists its parts.

```css
/* Softer secondary marks */
ani-clock::part(detail), ani-lock::part(detail) { stroke: #94a3b8; }
/* A second color for the accent: use the token, not ::part(accent), because accent marks
   mix lines and solids (a fill rule would also fill open lines like the check's tick) */
ani-bell, ani-check { --ani-accent-color: #2f4bff; }
/* Style a state from outside: host attributes still work */
ani-bookmark[active]::part(accent) { fill: gold; }
ani-heart::part(accent) { stroke-width: 1.5; }
```

<!-- docs-example: parts-whole-set -->

**Use parts for colors, strokes, opacity and static filters only:** `fill`, `stroke`, `stroke-width`, `opacity`, `color`, `filter` (e.g. a `drop-shadow`). Don't set `transform`, `translate`, `rotate`, `scale`, `transition`, `animation`, `stroke-dasharray` or `stroke-dashoffset`. A `::part()` rule overrides the icon's own styles, so those properties would break its motion. A `transition` or `animation` could also bring motion back for users who asked for reduced motion.

<!-- docs-example: parts-do-dont -->

The part names are a stable API. The internal class names behind them are not, so don't target those.

### Styles

The set comes in two styles that work like the faces of a typeface: every icon exists in every style with the same structure, and switching style changes only the drawing. Parts, motion, states, labels and every token above (`--ani-color`, `--ani-stroke`, `--ani-accent-color`, `--ani-active-color`, `--ani-size`, `--ani-speed`) work exactly the same in each. A style only supplies defaults, the way a typeface has its own weight; a token you set anywhere wins.

| Style | Turn it on | Costs | What it changes |
| --- | --- | --- | --- |
| **Line** | nothing (the default) | nothing | Clean, even strokes |
| **Ink** | `import 'ani-icons/themes/ink.css'`, then `class="ani-ink"` | a stylesheet, about 1.8 KB gzipped; no JavaScript | Bold black ink, paper inside the outlines, a solid offset shadow and a slight hand-placed tilt. For high-contrast, graphic UI |

"Style" is the one name for Line and Ink everywhere: in these docs, the `ani-line` / `ani-ink` classes and the export script's `--style` option. Only the stylesheet's path says `themes/`, an older name kept so imports don't break.

```html
<!-- Opt in per section, or per icon. Loading a style alone changes nothing -->
<nav class="ani-ink">
  <ani-menu></ani-menu> <ani-search></ani-search>
  <!-- The nearest style class wins, like font-family: ani-line switches back to
       the plain drawing inside a styled area -->
  <ani-bell class="ani-line"></ani-bell>
</nav>
```

- **One style at a time.** The nearest `ani-line` or `ani-ink` class wins; styles never stack. Put one style class on an element. (`ani-ink-invert`, below, isn't a style: it's a modifier that goes alongside `ani-ink`.)
- **The fill layer.** Icons with a closed main outline (the heart, the bell, the folder…: `fill: true` in `meta.json`) have a fill layer under it, the same in both styles: empty in Line, paper in Ink.
- **Colors are the same in both styles.** `--ani-accent-color` colors the accent at rest and while on (unless `--ani-active-color` is set), and `--ani-active-color` colors the lines and the accent while an icon is on, whichever style it's in.
- **Your rules always win.** Ink's selectors have zero specificity (`:where()`), and a `color` attribute or `--ani-color` still sets the line color.
- **Windows High Contrast:** the fill layer and Ink's shadow switch off, so system colors apply.
- **Exports** draw the icon as the page shows it, style included (`npm run export -- --style ink`). **Server rendering** sends the same markup in both styles; Ink applies as soon as its stylesheet loads.

**Ink tokens** (set them anywhere):

| Token | Default | |
| --- | --- | --- |
| `--ani-ink` | `#141414` | Lines (unless `--ani-color` is set), shadow |
| `--ani-paper` | `#ffffff` | The fill layer; match your surface |
| `--ani-tilt` | per icon (−6° to 7°) | Overrides every icon's tilt; `0deg` turns tilting off |

- **Dark surfaces:** plain Ink is black ink, which disappears on a dark surface. Add `ani-ink-invert` alongside `ani-ink`, or follow the OS automatically:
  ```css
  @media (prefers-color-scheme: dark) { :root { --ani-ink: #f2f2ee; --ani-paper: #1b1b1b; } }
  ```
- **The tilt rotates the whole element,** including its focus ring and click area. In dense toolbars, consider `--ani-tilt: 0deg`.
- **The shadow scales with `--ani-size`** (or the `size` attribute). If you size icons with plain `width`/`height` instead, set `--ani-size` too.
- **Angular:** add `node_modules/ani-icons/themes/ink.css` to the `styles` array in `angular.json`.

## Icons

| Tag | Default trigger | ARIA | Notes |
| --- | --- | --- | --- |
| `<ani-spinner>` | manual | `role="status"`, label "Loading" | `paused` attribute stops the motion ([docs](docs/icons/spinner.md)) |
| `<ani-heart>` | click | `<button aria-pressed>`, label "Like" | Pulse and burst ring on activate ([docs](docs/icons/heart.md)) |
| `<ani-menu>` | click | `<button aria-expanded>`, label "Menu" | Hamburger morphs to × ([docs](docs/icons/menu.md)) |
| `<ani-check>` | manual | `role="status"`, label "Success" (announced when `active` turns on) | Circle and tick draw in, then a pop ([docs](docs/icons/check.md)) |
| `<ani-play>` | click | `<button>`, label swaps "Play" / "Pause" (`active-label`) | Triangle morphs into pause bars; `active` = playing ([docs](docs/icons/play.md)) |
| `<ani-chevron>` | click | `<button aria-expanded>`, label "Details" | Rotates on expand; `direction="down"` or `"right"` ([docs](docs/icons/chevron.md)) |
| `<ani-copy>` | click | `<button>` label "Copy" + live region announcing "Copied" | Sheets shrink, check draws in, reverts after `duration` ([docs](docs/icons/copy.md)) |
| `<ani-alert>` | manual | `role="alert"`, label "Error" (announced assertively when `active` turns on) | Triangle shakes, then the "!" fades in ([docs](docs/icons/alert.md)) |
| `<ani-progress>` | manual | `role="progressbar"`, `aria-valuenow` as a percentage, label "Progress" | Arc eases to `value` / `max` ([docs](docs/icons/progress.md)) |
| `<ani-trash>` | click | `<button>`, label "Delete", no pressed state | Lid lifts on hover/focus, drops shut on press; `active` holds it open ([docs](docs/icons/trash.md)) |
| `<ani-download>` | click | `<button>`, label "Download", no pressed state | Arrow drops into the tray while `active`; check when `done` ([docs](docs/icons/download.md)) |
| `<ani-refresh>` | click | `<button>`, label "Refresh", no pressed state | One full turn per press; spins while `active` ([docs](docs/icons/refresh.md)) |
| `<ani-bookmark>` | click | `<button aria-pressed>`, label "Bookmark" | Fills bottom to top with a small bounce; `--ani-active-color` ([docs](docs/icons/bookmark.md)) |
| `<ani-send>` | click | `<button>`, label "Send", no pressed state | Plane flies off and a fresh one fades in while `active` ([docs](docs/icons/send.md)) |
| `<ani-back>` | click | `<button>`, label "Back", no pressed state | Nudges back on hover/press; flips in RTL; `--ani-nudge` for use inside links ([docs](docs/icons/back.md)) |
| `<ani-search>` | click | `<button aria-expanded>`, label "Search" | Magnifier morphs into × ([docs](docs/icons/search.md)) |
| `<ani-eye>` | click | `<button aria-pressed>`, label "Show password" | Slashed eye while hidden; opens and the slash retracts when shown ([docs](docs/icons/eye.md)) |
| `<ani-bell>` | click | `<button aria-pressed>`, label "Notifications" | Rings and fills when on; `--ani-active-color` ([docs](docs/icons/bell.md)) |
| `<ani-upload>` | click | `<button>`, label "Upload", no pressed state | Arrow rises out of the tray while `active`; check when `done` ([docs](docs/icons/upload.md)) |
| `<ani-share>` | click | `<button>`, label "Share", no pressed state | Links draw out and the nodes pop while `active` ([docs](docs/icons/share.md)) |
| `<ani-undo>` | click | `<button>`, label "Undo", no pressed state | Swings back on hover/press; flips in RTL; `--ani-nudge` for use inside your own button ([docs](docs/icons/undo.md)) |
| `<ani-pin>` | click | `<button aria-pressed>`, label "Pin" | A pushpin (for the map pin, see `<ani-location>`): drops in, presses down and fills; `--ani-active-color` ([docs](docs/icons/pin.md)) |
| `<ani-lock>` | click | `<button aria-pressed>`, label "Lock" | Shackle drops shut with a bounce; lifts when unlocked ([docs](docs/icons/lock.md)) |
| `<ani-filter>` | click | `<button aria-pressed>`, label "Filter" | Funnel fills with a small squeeze ([docs](docs/icons/filter.md)) |
| `<ani-theme>` | click | `<button aria-pressed>`, label "Dark theme" | A light/dark switch, not a style picker: sun turns away as a moon turns in; `active` = dark ([docs](docs/icons/theme.md)) |
| `<ani-star>` | click | `<button aria-pressed>`, label "Favorite" | Fills, twirls one point round and pops ([docs](docs/icons/star.md)) |
| `<ani-plus>` | click | `<button aria-expanded>`, label "Add" | + spins 135° into × ([docs](docs/icons/plus.md)) |
| `<ani-volume>` | click | `<button aria-pressed>`, label "Mute" | Waves retract and an × draws in when muted ([docs](docs/icons/volume.md)) |
| `<ani-settings>` | click | `<button>`, label "Settings", no pressed state | Turns one tooth on hover; spins slowly while `active` ([docs](docs/icons/settings.md)) |
| `<ani-edit>` | click | `<button>`, label "Edit", no pressed state | Pencil lifts and a stroke draws on hover; `--ani-nudge` for use inside your own button ([docs](docs/icons/edit.md)) |
| `<ani-external>` | click | `<button>`, label "Open in new tab", no pressed state | Arrow lifts out of the box on hover; `--ani-nudge` for use inside links ([docs](docs/icons/external.md)) |
| `<ani-logout>` | click | `<button>`, label "Sign out", no pressed state | Arrow slides out through the door on hover; flips in RTL ([docs](docs/icons/logout.md)) |
| `<ani-cart>` | click | `<button>`, label "Add to cart", no pressed state | Item drops in and the cart bumps while `active` ([docs](docs/icons/cart.md)) |
| `<ani-fullscreen>` | click | `<button aria-pressed>`, label "Full screen" | Corners turn inward when on ([docs](docs/icons/fullscreen.md)) |
| `<ani-more>` | click | `<button aria-expanded>`, label "More options" | ⋯ turns to ⋮ as the dots pop ([docs](docs/icons/more.md)) |
| `<ani-mic>` | click | `<button aria-pressed>`, label "Mute microphone" | A slash draws through when muted ([docs](docs/icons/mic.md)) |
| `<ani-folder>` | click | `<button aria-expanded>`, label "Folder" | Front panel tips forward and fills when open ([docs](docs/icons/folder.md)) |
| `<ani-thumbs>` | click | `<button aria-pressed>`, label "Helpful" | A thumbs-up: tilts up with a bounce and fills ([docs](docs/icons/thumbs.md)) |
| `<ani-code>` | click | `<button aria-pressed>`, label "Show code" | Brackets spread and the slash redraws ([docs](docs/icons/code.md)) |
| `<ani-comment>` | click | `<button>`, label "Comment", no pressed state | Dots bounce like a typing indicator while `active` ([docs](docs/icons/comment.md)) |
| `<ani-link>` | click | `<button>`, label "Copy link", no pressed state | Halves pull apart and snap together while `active` ([docs](docs/icons/link.md)) |
| `<ani-attach>` | click | `<button>`, label "Attach file", no pressed state | Paperclip swings on hover; `--ani-nudge` for use inside your own button ([docs](docs/icons/attach.md)) |
| `<ani-close>` | click | `<button>`, label "Close", no pressed state | × turns a quarter turn on hover, pinches on press ([docs](docs/icons/close.md)) |
| `<ani-info>` | click | `<button aria-expanded>`, label "More info" | The "i" hops and the circle tints when open ([docs](docs/icons/info.md)) |
| `<ani-sort>` | click | `<button aria-pressed>`, label "Descending" | Bars swap lengths and the arrow dips; `active` = descending ([docs](docs/icons/sort.md)) |
| `<ani-location>` | click | `<button>`, label "Use my location", no pressed state | A map pin: bounces with a pulse ring while `active` ([docs](docs/icons/location.md)) |
| `<ani-calendar>` | click | `<button aria-expanded>`, label "Choose date" | Rings hop and a picked day pops in when open ([docs](docs/icons/calendar.md)) |
| `<ani-camera>` | click | `<button>`, label "Take photo", no pressed state | Lens zooms on hover; the shutter snaps on press ([docs](docs/icons/camera.md)) |
| `<ani-mail>` | click | `<button>`, label "Email", no pressed state | Flap flips open on hover; `--ani-nudge` for use inside links ([docs](docs/icons/mail.md)) |
| `<ani-sidebar>` | click | `<button aria-expanded>`, label "Sidebar" | Divider slides out and the panel tints; mirrors in RTL ([docs](docs/icons/sidebar.md)) |
| `<ani-flag>` | click | `<button aria-pressed>`, label "Flag" | Waves and fills when flagged ([docs](docs/icons/flag.md)) |
| `<ani-repeat>` | click | `<button aria-pressed>`, label "Repeat" | Arrows turn half a turn; a center dot shows it's on ([docs](docs/icons/repeat.md)) |
| `<ani-wifi>` | manual | `role="img"`, label "Wi-Fi" | Arcs light up inside out while `active` (connecting) ([docs](docs/icons/wifi.md)) |
| `<ani-sparkle>` | click | `<button>`, label "Generate", no pressed state | A four-point sparkle: twinkles while `active` (generating) ([docs](docs/icons/sparkle.md)) |
| `<ani-home>` | click | `<button>`, label "Home", no pressed state | Door swings open on hover; `--ani-nudge` for nav links ([docs](docs/icons/home.md)) |
| `<ani-globe>` | click | `<button aria-expanded>`, label "Language" | Meridian sweeps round when opened ([docs](docs/icons/globe.md)) |
| `<ani-clock>` | manual | `role="img"`, label "Scheduled" | Minute hand sweeps while `active` (waiting) ([docs](docs/icons/clock.md)) |
| `<ani-skip>` | click | `<button>`, label "Next", no pressed state | Skip to next (triangle and bar): the triangle nudges toward the bar on hover ([docs](docs/icons/skip.md)) |
| `<ani-shield>` | click | `<button aria-pressed>`, label "Protection" | Check draws in and the shield pulses when on ([docs](docs/icons/shield.md)) |
| `<ani-rocket>` | click | `<button>`, label "Deploy", no pressed state | A flame lights and flickers and it shakes while `active` (deploying) ([docs](docs/icons/rocket.md)) |

Each icon links to its own page in `docs/icons/`. Use `docs/ICON_TEMPLATE.md` when adding one.

## Accessibility

- **Interactive icons are real `<button>`s** inside the shadow root: native Enter and Space, focus, and `disabled`. `delegatesFocus` means `el.focus()` works.
- **State** is exposed with `aria-pressed` (heart, bell, bookmark, eye, pin, lock, filter, theme, star, volume, fullscreen, mic, thumbs, code, sort, flag, repeat, shield) or `aria-expanded` (menu, chevron, search, plus, more, folder, info, calendar, sidebar, globe). Labels stay constant, so screen readers announce "Menu, collapsed/expanded". Play/pause is the exception: like most media players, it swaps its label between "Play" and "Pause" instead. Copy, trash, download, upload, refresh, send, share, settings, edit, cart, comment, link, attach, location, camera, close, mail, sparkle, rocket, home, skip, external, logout, back and undo are plain action buttons with no state.
- **Focus ring** uses `:focus-visible` (keyboard only), and you can theme it.
- **Non-interactive icons** get `role="img"` and a label, or `aria-hidden` when `label=""`. The spinner and checkmark are polite live regions (`role="status"`); the alert is assertive (`role="alert"`). The progress ring is a `role="progressbar"`.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, every icon swaps in a designed, quieter version of its motion instead of just stopping, so state changes stay visible (each icon's page lists its version). Force it per instance with `motion="reduce"`, or opt out with `motion="full"`.
- **Forced colors** (Windows High Contrast): strokes switch to `CanvasText`.

The [accessibility guide](docs/accessibility.md) covers the decisions that stay with you: control or decoration, labels, pausing loops, and announcements.

## Framework usage

The icons are standard custom elements, so they work in any framework that renders HTML. What differs is how each one passes booleans, listens for `ani-toggle`, and types the tags.

### React

**React 19** sets properties on custom elements and attaches `on<event>` props as listeners, so the icons work like any other element:

```jsx
import { useState } from 'react';
import 'ani-icons/heart';

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <ani-heart
      active={liked}
      size={24}
      onani-toggle={(e) => setLiked(e.detail.active)}
    />
  );
}
```

**React 18** only sets string attributes and ignores custom-event props. Pass `''` or `undefined` for booleans (`active={false}` would render `active="false"`, which counts as on), and attach the listener with a ref:

```jsx
import { useEffect, useRef, useState } from 'react';
import 'ani-icons/heart';

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const onToggle = (e) => setLiked(e.detail.active);
    el.addEventListener('ani-toggle', onToggle);
    return () => el.removeEventListener('ani-toggle', onToggle);
  }, []);

  return <ani-heart ref={ref} active={liked ? '' : undefined} size="24" />;
}
```

**TypeScript:** the package ships JSX typings for every tag, their props and the `ani-toggle` event. Opt in once, in any `.ts` or `.d.ts` file:

```ts
import type {} from 'ani-icons/react';
```

Or in `tsconfig.json`: `"compilerOptions": { "types": ["ani-icons/react"] }`. Note that `types` replaces the default list of global types, so list any others you rely on.

The typings work with `@types/react` 18 and 19 and accept both boolean styles (`true`/`false` for React 19, `''`/`undefined` for React 18). Refs are typed to the element class, so in TypeScript write `useRef<AniHeart>(null)`, importing `AniHeart` as a type from `ani-icons`. `<ani-spinner>` only accepts the props it uses, such as `paused`, and rejects `active` and `onani-toggle`.

### Vue

```vue
<!-- Vue 3. In vite.config.js, tell Vue that ani-* tags are custom elements:
     vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('ani-') } } }) -->
<script setup>
import { ref } from 'vue';
import 'ani-icons/menu';

const open = ref(false);
</script>

<template>
  <!-- `|| null` removes the attribute when closed (active="false" would still count as on) -->
  <ani-menu :active="open || null" @ani-toggle="open = $event.detail.active" />
  <nav v-show="open">…</nav>
</template>
```

The icon only animates and reports state. Your component shows and hides the panel. Don't put `aria-controls` on `<ani-menu>`: it stays on the outer element and never reaches the inner button (see [menu docs](docs/icons/menu.md#accessibility-notes)).

**TypeScript (Vue):** the package also ships template typings, so `vue-tsc` and the Vue VS Code extension check `ani-*` props and type `$event` in `@ani-toggle`. Opt in once, for example in `env.d.ts`:

```ts
import type {} from 'ani-icons/vue';
```

Or add `"ani-icons/vue"` to `compilerOptions.types` in `tsconfig.json`. You still need the `isCustomElement` setting above, because the typings don't change how Vue renders. Booleans accept `true`, `false` or `null`, so `:active="open || null"` type-checks.

By default Vue lets unknown attributes pass through, so a prop an icon doesn't support (like `active` on `<ani-spinner>`) is only an error with `"vueCompilerOptions": { "strictTemplates": true }` in `tsconfig.json`. Wrong values for known props, such as `trigger="hovering"`, are always errors.

### Svelte

```svelte
<!-- Svelte 5. No config needed: Svelte passes hyphenated tags through as custom elements. -->
<script>
  import 'ani-icons/menu';

  let open = $state(false);
</script>

<ani-menu active={open} onani-toggle={(e) => (open = e.detail.active)}></ani-menu>
{#if open}<nav>…</nav>{/if}
```

In Svelte 4, or a component in legacy mode, listen with `on:ani-toggle={(e) => (open = e.detail.active)}` and use a plain `let open = false`. Svelte sets `active` as a property once the element is defined, so `true`/`false` work directly. Close custom elements with an explicit end tag: Svelte warns about self-closing non-void elements.

**TypeScript (Svelte):** the package ships element typings for `svelte-check` and the Svelte VS Code extension. Opt in once, for example in `src/app.d.ts`:

```ts
import type {} from 'ani-icons/svelte';
```

Or add `"ani-icons/svelte"` to `compilerOptions.types` in `tsconfig.json`. Both `onani-toggle` (Svelte 5) and `on:ani-toggle` (Svelte 4) get a typed event, and unsupported props, like `active` on `<ani-spinner>`, are errors.

### Angular

```ts
// Angular 17.2+ standalone component (signal viewChild)
import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import 'ani-icons/menu';
import type { AniMenu, AniToggleEvent } from 'ani-icons';

@Component({
  selector: 'app-nav',
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // lets Angular render <ani-*> tags
  template: `
    <ani-menu #menu [active]="open" (ani-toggle)="onToggle($event)"></ani-menu>
    @if (open) { <nav>…</nav> }
  `,
})
export class NavComponent {
  open = false;
  menu = viewChild.required<ElementRef<AniMenu>>('menu');

  onToggle(e: AniToggleEvent) {
    this.open = e.detail.active;
  }
}
```

**TypeScript (Angular):** there's no separate entry to opt into. Importing any icon, as above, loads the package's global types, and Angular's `strictTemplates` uses them for:
- `$event` in `(ani-toggle)`, which is an `AniToggleEvent`.
- Template refs like `#menu`, which are typed as `AniMenu`, so `menu.toggle()` is checked.

Angular doesn't type-check property bindings on custom elements, so values like `[trigger]="'hovering'"` aren't caught. That's a limit of Angular itself (it offers no hook for this), not something a typings file can add.

**For fully typed bindings, use the companion package [`ani-icons-angular`](angular/README.md).** Its standalone directives declare real inputs and outputs on the `<ani-*>` tags, so `strictTemplates` checks every binding and `[(active)]` two-way binding works. It also removes the need for `CUSTOM_ELEMENTS_SCHEMA`. It supports Angular 17.3 and newer, in standalone components or NgModules:

```ts
import { Component, signal } from '@angular/core';
import { ANI_ICONS } from 'ani-icons-angular';
import 'ani-icons/menu'; // the directives type the tags; importing the icon registers it

@Component({
  selector: 'app-nav',
  standalone: true, // the default from Angular 19; required on 17.3 and 18
  imports: [ANI_ICONS],
  template: `<ani-menu [(active)]="open"></ani-menu>`,
})
export class NavComponent {
  open = signal(false);
}
```

**Which event name?** With the directives, listen with `(aniToggle)`: it's the directive's typed output. Without them (the `CUSTOM_ELEMENTS_SCHEMA` example above), listen to the DOM event itself, `(ani-toggle)`. Both fire for the same click; use one, not both.

## Troubleshooting

Icons not showing up, `active="false"` counting as on, framework warnings and other common problems: see [troubleshooting](docs/troubleshooting.md).

## Contributing

New icons, fixes and docs improvements are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) covers adding an icon, the development scripts, the test suites and the project layout.

MIT licensed.
