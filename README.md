# ani-icons

Tiny, accessible, animated SVG icons as **Web Components**. They work in plain HTML, React, Vue, Svelte, and Angular, with zero runtime dependencies. A shared base (**under 1.8 KB gzipped**) is downloaded once, then each icon adds **at most 640 B**. The one exception is `<ani-copy>` (under 0.85 KB), which carries extra behavior: an auto-revert timer and its own screen-reader announcement. All sixty icons together come to about 11.5 KB.

```html
<script type="module">import 'ani-icons/heart';</script>
<ani-heart size="32" color="crimson"></ani-heart>
```

## Why this stack

| Choice | Why | Tradeoff |
| --- | --- | --- |
| **Inline SVG + CSS animations** | GPU-friendly transforms and opacity, no animation runtime, themeable with `currentColor` and CSS variables, honours `prefers-reduced-motion` in pure CSS | Complex timelines (sequencing, physics) are harder than in GSAP or Framer Motion |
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
<!-- optional theme: -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/ani-icons@0.1.0/themes/ink.css">

<ani-heart label="Like post"></ani-heart>
```

### Icon metadata

`ani-icons/meta.json` lists every icon's tag, kind (`toggle`, `action` or `status`), category and search keywords (`trash` → "delete", "remove", "bin"…), for icon pickers, design tools and code assistants:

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
| `active` | boolean | `false` | On, pressed, or expanded state |
| `trigger` | `"click"` \| `"manual"` \| `"hover"` \| `"in-view"` \| `"loop"` | per icon | `click` renders a toggle `<button>`; `manual` is presentational and app-driven. The last three are [playback modes](#playback-hover-in-view-loop) |
| `target` | CSS selector | — | With `trigger="hover"`: the closest ancestor matching it drives the hover (e.g. `".card"`) |
| `label` | string | per icon | Accessible name. `label=""` makes a non-interactive icon decorative |
| `disabled` | boolean | `false` | Disables the toggle button |
| `motion` | `"reduce"` \| `"full"` | — | Override the OS reduced-motion setting for this instance |

**Method:** `el.toggle(force?)`. **Event:** `ani-toggle` with `detail: { active }`. It bubbles, is composed, and is **cancelable**: call `preventDefault()` to control `active` yourself.

### Playback: hover, in-view, loop

For marketing pages, onboarding and empty states, where the icon is decoration rather than a control. Import the add-on once (about 1.2 KB gzipped, on top of the base; pages that don't import it don't pay for it):

```js
import 'ani-icons/playback';
```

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

The action icons (cart, comment, copy, download, link, location, refresh, rocket, send, share, sparkle, trash, upload) can show an operation's progress: busy while it runs, then a check or an error, then back to rest. Import the add-on once (about 1.9 KB gzipped, only on pages that use it):

```js
import 'ani-icons/status';

sendIcon.addEventListener('ani-toggle', async () => {
  const res = await sendIcon.track(fetch('/api/messages', { method: 'POST', body })); // the response, as usual
});
```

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
- **Styling:** `--ani-success-color` (the shared check; default the icon's color) and `--ani-error-color`, and `::part(status)` for the shared check. Reduced motion: the glyph swaps instantly and errors don't shake.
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
  return new Response(injectShadowRoots(await res.text()), res);
});
```

The same post-processing works anywhere you get the HTML as a string (Express, Fastify, Eleventy transforms, SvelteKit's `transformPageChunk`). In React server components, render the string: `<span dangerouslySetInnerHTML={{ __html: renderIcon('heart', props) }} />`.

- **Hydration:** load the client modules as usual. Each icon keeps the server-rendered DOM instead of re-rendering it, so nothing moves and an animation that's already running (a liked heart's pulse) doesn't replay.
- **Without JavaScript:** icons render in the state their attributes describe. Clicks, motion triggered by state changes, and announcements need the client modules.
- **Weight:** declarative shadow roots can't share a stylesheet, so each icon carries its own (about 1.5–2.5 KB of HTML, mostly repeated CSS that gzip/brotli compress well; on the docs site, 45 icons add about 6 KB gzipped).
- Comments, `<script>`, `<style>`, `<textarea>` and `<title>` are skipped, and elements that already have a shadow root are left alone.

### Static and animated files (SVG, PNG, GIF, APNG, WebP, video)

`ani-icons/export` turns a live icon into files for email, slides, docs, design tools and native apps, in its current look (size, color, theme, text direction). Browser only.

```js
import { toSVG, toPNG, toGIF, toAPNG, toWebP, toLottie, toFrames } from 'ani-icons/export';

const el = document.querySelector('ani-heart');
toSVG(el);                                   // string, current state
await toPNG(el, { scale: 2 });               // Blob, current state
await toGIF(el, { scale: 2 });               // Blob, animated, on white
await toAPNG(el, { scale: 2, reduced: true }); // Blob, reduced-motion version
JSON.stringify(await toLottie(el));          // Lottie JSON, for native apps
```

- **Static SVG** uses plain presentation attributes (no CSS): transforms are baked into matrices, clip-paths become `<clipPath>` shapes, and the Ink theme's shadow and tilt become an SVG filter and transform. It renders the same in `<img>`, design tools and converters.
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
npm run export -- --icons heart,bell --size 128 --theme ink --formats gif,apng,mp4
```

Options: `--out`, `--icons`, `--size`, `--scale`, `--theme default|ink|both`, `--formats svg,png,gif,apng,webp,lottie,mp4,webm,mov`, `--no-reduced`, `--background`, `--browser chrome|chromium|firefox|webkit`. Video needs `ffmpeg` on your PATH (skipped with a warning otherwise).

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
- **What's in the file:** shape layers, transforms, opacity, trim paths (the line-drawing effects) and masks (the play and bookmark clips), which are supported by every Lottie player. Colors are baked in as exported; recolor in code with the player's value providers, or export again. The Ink theme's drop shadow becomes an offset copy of the shapes, which matches at rest; mid-fade frames of a translucent shape differ slightly from the browser's shadow.
- **How it's checked:** every icon's Lottie file is rendered frame by frame and compared pixel by pixel with the live icon:
  - **Skia's Skottie:** within 1.5% of painted pixels on every frame (`npm test` enforces this).
  - **lottie-web:** within 6.5% (its anti-aliased edges sit a fraction of a pixel differently; icons with many short strokes, like the theme icon's rays, show it most).
  - **lottie-ios 4.6.1** in the iOS 26.2 Simulator (iPhone 17 Pro), with both renderers (Core Animation, the default on device, and Main Thread): all 60 icons plus 4 in the Ink theme, up to 5 frames each through rest, on and off, every one within 1% of the live icon (worst: 0.95%, the Ink Wi-Fi icon). `npm run check:ios` reruns it (macOS with Xcode only, so not in CI; run it before a release).
  - **lottie-android** hasn't been run.
- **Written for lottie-ios's quirks:** masked shapes carry their transform in their points (lottie-ios doesn't move a mask with an animated layer transform), and a fully trimmed stroke is also made transparent (its Core Animation renderer draws the round caps of a zero-length trim).
## Customizing

There are two ways to customize the icons, from simplest to most specific: **CSS custom properties** and **parts**. For different artwork or motion, subclass an icon instead (see [Adding an icon](#adding-an-icon)).

### CSS custom properties (theme-wide or per instance)

```css
:root {
  --ani-size: 20px;
  --ani-color: currentColor;
  --ani-active-color: #e11d48; /* every icon's "on" state: liked, saved, open, copied… */
  --ani-speed: 1;
  --ani-stroke: 2;             /* stroke width in a 24-unit viewBox */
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
| `--ani-active-color` | the icon's color | All icons while `active` (liked, saved, open, copied, playing…). For action icons, `active` means busy or held open, so it recolors those states too |
| `--ani-speed` | `1` | All animations (a multiplier) |
| `--ani-stroke` | `2` | All stroke widths, on the 24-unit grid |
| `--ani-focus-color` / `--ani-focus-radius` | `Highlight` / `4px` | Focus ring on clickable icons |
| `--ani-track-opacity` | `.2` | Spinner, progress |
| `--ani-nudge` | `0` | Back arrow (`1` = nudged, for use inside links) |

Attributes take precedence over inherited variables. In React, the bundled typings accept `style={{ '--ani-color': 'red' }}` without a cast.

### Parts

Every icon labels its pieces with the same three part names, so one stylesheet can theme the whole set:

| Part | What it is | Examples |
| --- | --- | --- |
| `::part(shape)` | The main silhouette | the heart, the bell's body, the menu bars, the trash can |
| `::part(detail)` | Secondary lines and marks | the bell's clapper, the check's tick, the trash lid, progress track |
| `::part(accent)` | Flourishes that appear during an animation | the heart's burst ring, the copy and download checks, the bookmark's fill, the eye's slash |
| `::part(svg)` / `::part(wrapper)` | The `<svg>`, and the `<span>` or `<button>` around it | |

Not every icon has all three; each icon's doc page lists its parts.

```css
/* Two-tone icons: a softer detail color everywhere */
ani-bell::part(detail), ani-check::part(detail) { stroke: #94a3b8; }
/* Style a state from outside: host attributes still work */
ani-bookmark[active]::part(accent) { fill: gold; }
ani-heart::part(accent) { stroke-width: 1.5; }
```

**Use parts for colors, strokes, opacity and static filters only:** `fill`, `stroke`, `stroke-width`, `opacity`, `color`, `filter` (e.g. a `drop-shadow`). Don't set `transform`, `translate`, `rotate`, `scale`, `transition`, `animation`, `stroke-dasharray` or `stroke-dashoffset`. A `::part()` rule overrides the icon's own styles, so those properties would break its motion. A `transition` or `animation` could also bring motion back for users who asked for reduced motion.

The part names are a stable API. The internal class names behind them are not, so don't target those.

### Themes

Themes are optional stylesheets built only on the API above, so they add **no JavaScript**, and pages that don't load one pay nothing.

**Ink** (`themes/ink.css`, ~490 B gzipped once minified): bold black ink, paper-filled shapes, a solid offset shadow and a slight hand-placed tilt. It's the "Sharpie Ink" direction from the Figma explorations.

```js
import 'ani-icons/themes/ink.css';   // bundlers; or <link rel="stylesheet" href=".../themes/ink.css">
```

```html
<!-- Opt in per section (or per icon): loading the file alone changes nothing -->
<nav class="ani-ink">
  <ani-menu></ani-menu> <ani-search></ani-search>
</nav>

<!-- Dark surfaces: swap ink and paper -->
<footer class="ani-ink ani-ink-invert">…</footer>
```

| Token | Default | |
| --- | --- | --- |
| `--ani-ink` | `#141414` | Lines, shadow and solid fills. Set the tokens on the `.ani-ink` element itself or anything inside it (not above it: `.ani-ink` declares the defaults) |
| `--ani-paper` | `#ffffff` | Fill inside outlines; match your surface |
| `--ani-tilt` | per icon (−6° to 7°) | Overrides every icon's tilt; `0deg` turns tilting off |

Notes:
- **Your rules always win.** Every theme selector is wrapped in `:where()`, so it has zero specificity. A `color` attribute on an icon still overrides the ink.
- **The tilt rotates the whole element,** including its focus ring and click area. In dense toolbars, consider `--ani-tilt: 0deg`.
- **The shadow scales with `--ani-size`** (or the `size` attribute). If you size icons with plain `width`/`height` instead, set `--ani-size` too.
- **Differences from the Figma board:** no doodle marks (they need extra artwork), play is solid ink rather than an inked outline, and the bookmark's outline stays unfilled at rest so its saved fill can show.
- **Dark mode:** plain Ink is black ink, which disappears on a dark surface. Add `ani-ink-invert` there, or follow the OS automatically:
  ```css
  @media (prefers-color-scheme: dark) { .ani-ink { --ani-ink: #f2f2ee; --ani-paper: #1b1b1b; } }
  ```
- **Windows High Contrast:** the shadow and paper fill switch off, so system colors apply.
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
| `<ani-pin>` | click | `<button aria-pressed>`, label "Pin" | Drops in, presses down and fills; `--ani-active-color` ([docs](docs/icons/pin.md)) |
| `<ani-lock>` | click | `<button aria-pressed>`, label "Lock" | Shackle drops shut with a bounce; lifts when unlocked ([docs](docs/icons/lock.md)) |
| `<ani-filter>` | click | `<button aria-pressed>`, label "Filter" | Funnel fills with a small squeeze ([docs](docs/icons/filter.md)) |
| `<ani-theme>` | click | `<button aria-pressed>`, label "Dark theme" | Sun turns away as a moon turns in; `active` = dark ([docs](docs/icons/theme.md)) |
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
| `<ani-thumbs>` | click | `<button aria-pressed>`, label "Helpful" | Tilts up with a bounce and fills ([docs](docs/icons/thumbs.md)) |
| `<ani-code>` | click | `<button aria-pressed>`, label "Show code" | Brackets spread and the slash redraws ([docs](docs/icons/code.md)) |
| `<ani-comment>` | click | `<button>`, label "Comment", no pressed state | Dots bounce like a typing indicator while `active` ([docs](docs/icons/comment.md)) |
| `<ani-link>` | click | `<button>`, label "Copy link", no pressed state | Halves pull apart and snap together while `active` ([docs](docs/icons/link.md)) |
| `<ani-attach>` | click | `<button>`, label "Attach file", no pressed state | Paperclip swings on hover; `--ani-nudge` for use inside your own button ([docs](docs/icons/attach.md)) |
| `<ani-close>` | click | `<button>`, label "Close", no pressed state | × turns a quarter turn on hover, pinches on press ([docs](docs/icons/close.md)) |
| `<ani-info>` | click | `<button aria-expanded>`, label "More info" | The "i" hops and the circle tints when open ([docs](docs/icons/info.md)) |
| `<ani-sort>` | click | `<button aria-pressed>`, label "Descending" | Bars swap lengths and the arrow dips; `active` = descending ([docs](docs/icons/sort.md)) |
| `<ani-location>` | click | `<button>`, label "Use my location", no pressed state | Pin bounces with a pulse ring while `active` ([docs](docs/icons/location.md)) |
| `<ani-calendar>` | click | `<button aria-expanded>`, label "Choose date" | Rings hop and a picked day pops in when open ([docs](docs/icons/calendar.md)) |
| `<ani-camera>` | click | `<button>`, label "Take photo", no pressed state | Lens zooms on hover; the shutter snaps on press ([docs](docs/icons/camera.md)) |
| `<ani-mail>` | click | `<button>`, label "Email", no pressed state | Flap flips open on hover; `--ani-nudge` for use inside links ([docs](docs/icons/mail.md)) |
| `<ani-sidebar>` | click | `<button aria-expanded>`, label "Sidebar" | Divider slides out and the panel tints; mirrors in RTL ([docs](docs/icons/sidebar.md)) |
| `<ani-flag>` | click | `<button aria-pressed>`, label "Flag" | Waves and fills when flagged ([docs](docs/icons/flag.md)) |
| `<ani-repeat>` | click | `<button aria-pressed>`, label "Repeat" | Arrows turn half a turn; color shows the state ([docs](docs/icons/repeat.md)) |
| `<ani-wifi>` | manual | `role="img"`, label "Wi-Fi" | Arcs light up inside out while `active` (connecting) ([docs](docs/icons/wifi.md)) |
| `<ani-sparkle>` | click | `<button>`, label "Generate", no pressed state | Twinkles while `active` (generating) ([docs](docs/icons/sparkle.md)) |
| `<ani-home>` | click | `<button>`, label "Home", no pressed state | Door swings open on hover; `--ani-nudge` for nav links ([docs](docs/icons/home.md)) |
| `<ani-globe>` | click | `<button aria-expanded>`, label "Language" | Meridian sweeps round when opened ([docs](docs/icons/globe.md)) |
| `<ani-clock>` | manual | `role="img"`, label "Scheduled" | Minute hand sweeps while `active` (waiting) ([docs](docs/icons/clock.md)) |
| `<ani-skip>` | click | `<button>`, label "Next", no pressed state | Triangle nudges toward the bar on hover ([docs](docs/icons/skip.md)) |
| `<ani-shield>` | click | `<button aria-pressed>`, label "Protection" | Check draws in and the shield pulses when on ([docs](docs/icons/shield.md)) |
| `<ani-rocket>` | click | `<button>`, label "Deploy", no pressed state | Flame lights and it shakes while `active` (deploying) ([docs](docs/icons/rocket.md)) |

Each icon links to its own page in `docs/icons/`. Use `docs/ICON_TEMPLATE.md` when adding one.

## Accessibility

- **Interactive icons are real `<button>`s** inside the shadow root: native Enter and Space, focus, and `disabled`. `delegatesFocus` means `el.focus()` works.
- **State** is exposed with `aria-pressed` (heart, bell, bookmark, eye, pin, lock, filter, theme, star, volume, fullscreen, mic, thumbs, code, sort, flag, repeat, shield) or `aria-expanded` (menu, chevron, search, plus, more, folder, info, calendar, sidebar, globe). Labels stay constant, so screen readers announce "Menu, collapsed/expanded". Play/pause is the exception: like most media players, it swaps its label between "Play" and "Pause" instead. Copy, trash, download, upload, refresh, send, share, settings, edit, cart, comment, link, attach, location, camera, close, mail, sparkle, rocket, home, skip, external, logout, back and undo are plain action buttons with no state.
- **Focus ring** uses `:focus-visible` (keyboard only), and you can theme it.
- **Non-interactive icons** get `role="img"` and a label, or `aria-hidden` when `label=""`. The spinner and checkmark are polite live regions (`role="status"`); the alert is assertive (`role="alert"`). The progress ring is a `role="progressbar"`.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, the spinner stops rotating and softly fades instead, the heart and bell fill without pulsing or swinging, the checkmark appears fully drawn, play/pause swaps instantly, the chevron switches direction without rotating, copy swaps to the check instantly, the alert appears without shaking, the progress ring jumps between values, the trash lid opens and shuts without easing, a downloading arrow pulses in place instead of dropping, refresh pulses instead of spinning, the bookmark fills instantly, a sending plane pulses instead of flying, the back arrow shifts without overshoot, an uploading arrow and a sharing icon pulse in place, the undo arrow turns without overshoot, the pin and filter fill instantly, the lock's shackle moves instantly, the theme icon cross-fades between sun and moon, the star fills without twirling, plus swaps to × instantly, the volume icon swaps between waves and × instantly, a working gear pulses instead of spinning, the edit stroke appears without easing, the external and logout arrows move without overshoot, an adding cart pulses instead of catching an item, the full screen corners and the ⋯ / ⋮ swap instantly, the mic's slash appears instantly, the folder opens and the thumbs up fills instantly, the code brackets move without the slash redrawing, posting comments and copying links pulse instead of moving, the paperclip turns without overshoot, the close × and the camera lens move without easing, the info "i" doesn't hop, the sort bars and the picked calendar day change instantly, a locating pin dims instead of bouncing, the mail flap opens without easing, the sidebar and flag switch instantly, repeat changes only its color, the Wi-Fi arcs pulse together, a generating sparkle pulses instead of twinkling, the home door and the skip triangle move without easing, the globe doesn't turn, the clock's minute hand pulses instead of turning, the shield's check appears instantly, a deploying rocket pulses instead of shaking, search swaps to × instantly, the eye swaps between slashed and open instantly, and the menu swaps instantly. Force it per instance with `motion="reduce"`, or opt out with `motion="full"`.
- **Forced colors** (Windows High Contrast): strokes switch to `CanvasText`.

## Framework usage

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

**TypeScript:** the package ships JSX typings for all four tags, their props and the `ani-toggle` event. Opt in once, in any `.ts` or `.d.ts` file:

```ts
import type {} from 'ani-icons/react';
```

Or in `tsconfig.json`: `"compilerOptions": { "types": ["ani-icons/react"] }`. Note that `types` replaces the default list of global types, so list any others you rely on.

The typings work with `@types/react` 18 and 19 and accept both boolean styles (`true`/`false` for React 19, `''`/`undefined` for React 18). Refs are typed to the element class, so in TypeScript write `useRef<AniHeart>(null)`, importing `AniHeart` as a type from `ani-icons`. `<ani-spinner>` only accepts the props it uses, such as `paused`, and rejects `active` and `onani-toggle`.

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

By default Vue lets unknown attributes pass through, so a prop an icon doesn't support (like `active` on `<ani-spinner>`) is only an error with `"vueCompilerOptions": { "strictTemplates": true }` in `tsconfig.json`. Wrong values for known props, such as `trigger="hover"`, are always errors.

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

Angular doesn't type-check property bindings on custom elements, so values like `[trigger]="'hover'"` aren't caught. That's a limit of Angular itself (it offers no hook for this), not something a typings file can add.

**For fully typed bindings, use the companion package [`ani-icons-angular`](angular/README.md).** Its standalone directives declare real inputs and outputs on the `<ani-*>` tags, so `strictTemplates` checks every binding and `[(active)]` two-way binding works. It also removes the need for `CUSTOM_ELEMENTS_SCHEMA`. It supports Angular 17.3 and newer, in standalone components or NgModules:

```ts
import { ANI_ICONS } from 'ani-icons-angular';

@Component({
  standalone: true, // the default from Angular 19; required on 17.3 and 18
  imports: [ANI_ICONS],
  template: `<ani-menu [(active)]="open"></ani-menu>`,
})
```

## Adding an icon

[src/icons/bell.js](src/icons/bell.js) is a complete, short reference. The shape of every icon:

```js
import { AnimatedIcon, define, reduced } from 'ani-icons/base';

export class AniStar extends AnimatedIcon {
  static defaultLabel = 'Favourite';
  static defaultTrigger = 'click';
  static svg = '<path class="s" d="…"/>';          // 24×24 viewBox
  static styles = `
    :host([active]) .s { animation: ani-spin-in calc(.5s / var(--_speed)) }
    ${reduced((h) => `${h} .s { animation: none }`)}`;
}
define('ani-star', AniStar);
```

Checklist for a new icon:
1. Add `src/icons/<name>.js` and export it from `src/index.js`.
2. Add a `./<name>` entry to `package.json#exports`; the class and tag to `types/index.d.ts`; the tag to `types/react.d.ts`, `types/vue.d.ts` and `types/svelte.d.ts`; and the tag to the Angular directive's selector in `angular/src/lib/icons.ts`.
3. Add it to `meta.json` (kind, category, keywords).
4. Copy `docs/ICON_TEMPLATE.md` to `docs/icons/<name>.md` and add a row to the Icons table above.
5. Add it to the Ink theme's icon lists in `themes/ink.css` (plus the paper-fill list if it has a closed outline, and a tilt).
6. Add its playground states and motion-strip entry to `site/src/data/icons.ts` (the site build fails without them), and its name to the lists in `tests/core.html`, `tests/export.html` and `tests/lottie.html`. (`npm run typecheck` catches a tag missing from the typings or the Angular selectors.)
7. If it's an action with a busy state, add it to `ICONS` in `src/status.js`. If its hover motion has an outside switch, drive it with `--ani-nudge` (the playback and export modules detect it). If its motion is shown by something other than `active`, add it to `ON` in `src/motion.js`.
8. Run `npm run build && npm run size && npm run check:meta && npm test && npm run typecheck`. Measure size only after step 1: once `src/index.js` imports an icon, the build moves its code into a shared chunk, which adds about 25 B.

Conventions: file `src/icons/<name>.js`, class `Ani<Name>`, tag `ani-<name>`, keyframes prefixed `ani-`. Durations are always `calc(<base> / var(--_speed))`. Every motion has a `reduced()` alternative.

## Development

```bash
npm install
npm run dev      # serves the repo; open http://localhost:5190/demo/
npm run build    # minified ESM in dist/, one file per icon plus a shared chunk
npm run size     # fails if the shared base exceeds 1780 B or any icon's own code exceeds 640 B (copy: 870 B), gzip
npm run check:meta  # fails if meta.json and src/icons/ disagree (every icon needs a kind, category and keywords)
npm test         # the pages in tests/ in Chromium, Firefox and WebKit (see below)
npm run typecheck   # the React 18/19, Vue, Svelte and DOM typings against each framework's checker (npm ci --prefix tests/types once)
npm run check:ios   # every icon's Lottie file in lottie-ios, in the iOS Simulator, against the live icon (macOS + Xcode; see below)
npm run dev      # …then open http://localhost:5190/demo/review.html: every icon side by side (sizes, states, mid-motion, Ink) with footprint, centering, weight and timing flagged; review it before each release
npm run export   # every icon as SVG, PNG, GIF, APNG, WebP, Lottie, MP4, WebM and MOV → exports/ (see "Static and animated files")
npm --prefix site run dev   # docs site at http://localhost:4321
```

**Tests.** `npm test` runs six self-checking pages in real Chromium, Firefox and WebKit (Playwright) and fails on any failed check or page error:

| Page | Covers |
| --- | --- |
| `tests/core.html` | all 60 icons render; motion details (menu's two steps, play's clip-path, RTL); `::part()` and `--ani-*` styling; ARIA, events and focus; the Ink theme; fill fades |
| `tests/playback.html` | hover (incl. `target` and keyboard focus), in-view, loop, `play()`, reduced motion, mode switching |
| `tests/status.html` | `track()` and the `status` attribute on every action icon: busy motion, checks, errors, announcements, ignored clicks, superseded calls |
| `tests/ssr.html` | server markup matches the client for every icon; renders with JavaScript off; hydrates in place (no shift, no replay) |
| `tests/export.html` | static SVG/PNG match the live icon; hidden strokes paint nothing; animated frames; GIF/APNG/WebP decode, loop and match |
| `tests/lottie.html` | every icon's Lottie file, frame by frame in lottie-web and Skia's Skottie, against the live icon |

Install the browsers once with `npx playwright-core install chromium firefox webkit` (an installed Google Chrome works too). Run a subset with `npm test -- --engines chromium --pages core,ssr`.

**iOS.** `npm run check:ios` (after `npm run build`) exports every icon's Lottie file, builds `tests/ios/LottieCheck` (a small UIKit app on lottie-ios, version pinned in its `Package.resolved`), runs it in the iOS Simulator in both renderers, and compares each frame with the live icon. It fails if any file differs on more than 1% of painted pixels (`--limit`); pick another simulator with `--device "iPhone 16e"`. It needs macOS with Xcode selected (`sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`), takes about two minutes, and writes screenshots to `tests/ios/out/`. It isn't in CI, so run it before each release.

**Typings.** `npm run typecheck` writes a fixture per framework from `meta.json` (every icon, with the props people write, plus deliberate mistakes that must be rejected) and checks it with `tsc` against React 19 and React 18's types, `vue-tsc` with strict templates, and `svelte-check`. It also checks that the Angular directives list every icon. A new icon missing from any typing file fails it. The checkers live in their own package (`tests/types`), so the library's install stays small.

GitHub Actions (`.github/workflows/ci.yml`) runs the build, size budgets, metadata check, all tests and the typings check on every push to `main` and every pull request, and builds the docs site and the Angular wrapper.

`npm publish` runs the build, the size budget and the metadata check first (`prepublishOnly`), and refuses to publish if any fails. Record each release in [CHANGELOG.md](CHANGELOG.md).

## Project structure

```
src/
  base.js            AnimatedIcon base class, reduced(), define()
  playback.js        optional add-on: hover / in-view / loop triggers and play() ('ani-icons/playback')
  status.js          optional add-on: pending / success / error and track() for action icons ('ani-icons/status')
  ssr.js             server renderer, no DOM needed ('ani-icons/ssr'; icon data generated at build)
  export.js          static and animated files from a live icon ('ani-icons/export'; bundles gifenc, see THIRD_PARTY_NOTICES.md)
  motion.js          internal: what "the motion" is per icon (shared by playback and export)
  index.js           registers every icon (convenience entry; doesn't include playback)
  icons/<name>.js    one icon per file, self-registering
types/index.d.ts     TypeScript types + HTMLElementTagNameMap
types/react.d.ts     opt-in JSX typings for React ('ani-icons/react')
types/vue.d.ts       opt-in template typings for Vue ('ani-icons/vue')
themes/ink.css       optional Ink theme (CSS only, opt in with class="ani-ink")
types/svelte.d.ts    opt-in element typings for Svelte ('ani-icons/svelte')
types/playback.d.ts  adds play() to the icon types when you import 'ani-icons/playback'
types/status.d.ts    adds status and track() when you import 'ani-icons/status'
types/ssr.d.ts       renderIcon / injectShadowRoots
types/export.d.ts    toSVG / toPNG
meta.json            kind, category and search keywords for every icon
docs/                README template + per-icon docs
demo/index.html      interactive playground
angular/             ani-icons-angular: typed Angular directives (own package, ng-packagr)
site/                docs site (Astro), built from README.md and docs/icons/
tests/               self-checking browser test pages + run.mjs (npm test)
.github/workflows/   CI: build, budgets, metadata, browser tests, docs site, Angular wrapper
scripts/             build (incl. capturing icon data for the server renderer), size budget, metadata check,
                     export-assets.mjs (npm run export: every icon in every format, via Playwright + ffmpeg)
```

MIT licensed.
