# Contributing to ani-icons

Thanks for helping. Bug reports and ideas go in [GitHub issues](https://github.com/kelseythejackson/ani-icons/issues); for anything larger than a small fix, open an issue first so we can agree on the approach.

The bar every change has to clear: icons stay tiny (the size budgets below are enforced), every icon is a real control with correct ARIA, and every motion has a designed reduced-motion version.

## Adding an icon

[src/icons/bell.js](src/icons/bell.js) is a complete, short reference. The shape of every icon:

```js
// src/icons/leaf.js: a hypothetical "eco mode" toggle
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniLeaf extends AnimatedIcon {
  static defaultLabel = 'Eco mode';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';           // toggles; aria-expanded for disclosures, null for actions
  static svg =                                 // 24×24 viewBox; part="shape" | "detail" | "accent" for ::part() styling
    '<path class="l" part="shape" d="…"/><path class="v A" part="accent" d="…"/>';
  static styles = `
.l{transform-box:view-box;transform-origin:12px 20px}
:host([active]) .l{animation:ani-sway calc(.6s / var(--_speed)) ease-in-out}
@keyframes ani-sway{30%{transform:rotate(-10deg)}65%{transform:rotate(6deg)}}
${reduced((h) => `${h} .l{animation:none}`)}
`;
}

define('ani-leaf', AniLeaf);
```

Checklist for a new icon:
1. Add `src/icons/<name>.js` and export it from `src/index.js`.
2. Add a `./<name>` entry to `package.json#exports` (types: `./types/icons/<name>.d.ts`, a copy of any other icon's with the name changed); the class and tag to `types/index.d.ts`; the tag to `types/react.d.ts`, `types/vue.d.ts` and `types/svelte.d.ts`; and the tag to the Angular directive's selector in `angular/src/lib/icons.ts`.
3. Add it to `meta.json` (kind, category, keywords).
4. Copy `docs/ICON_TEMPLATE.md` to `docs/icons/<name>.md` and add a row to the Icons table in [README.md](README.md#icons).
5. Add it to the icon lists in `themes/ink.css` (both `:where(…)` lists of every icon, and a tilt). If its main outline is closed, give it a fill layer: a copy of that shape with class `L` (plus the shape's own classes, so it moves with it, but no `part`), first in the shape's group; then set `"fill": true` in `meta.json`.
6. Add its playground states and motion-strip entry to `site/src/data/icons.ts` (the site build fails without them), and its name to the lists in `tests/core.html`, `tests/export.html` and `tests/lottie.html`. (`npm run typecheck` catches a tag missing from the typings or the Angular selectors.)
7. If it's an action with a busy state, add it to `ICONS` in `src/status.js`. If its hover motion has an outside switch, drive it with `--ani-nudge` (the playback and export modules detect it). If its motion is shown by something other than `active`, add it to `ON` in `src/motion.js`.
8. Run `npm run build && npm run size && npm run check:meta && npm test && npm run typecheck`. Measure size only after step 1: once `src/index.js` imports an icon, the build moves its code into a shared chunk, which adds about 25 B.

Drawing rules (both styles share one drawing): a 24×24 grid with lines centered between 3.25 and 20.75, the base 2.5 stroke, round caps and joins, and exactly one accent mark, on the part that moves. Give it `part="accent"` and one base class: `A` (a line), `F` (a solid, no stroke) or `H` (a solid with a stroke, for arrowheads). Those take `--ani-accent-color`; draw nothing in a fixed color. Plain glyphs (chevron, close, plus) can skip the accent. Line and Ink are faces of the same set, so the drawing must work in both: put fills in the fill layer, not on the outline. The base also has `D` (a `pathLength="100"` stroke hidden as one dash, drawn in with `stroke-dashoffset:0`) and swaps `--_an` to `ani-fade` under reduced motion, so looping icons name their animation `var(--_an, ani-…)`.

Conventions: file `src/icons/<name>.js`, class `Ani<Name>`, tag `ani-<name>`, keyframes prefixed `ani-`. Durations are always `calc(<base> / var(--_speed))`. Every motion has a `reduced()` alternative.

## Development

Node 22 or newer (`.nvmrc`). Agents: see [AGENTS.md](AGENTS.md).

```bash
npm ci
npm run setup    # once: typings checkers, Angular wrapper, docs site and test browsers
npm run dev      # serves the repo: http://localhost:5190/demo/ (playground) and /demo/review.html (review sheet)
npm run build    # minified ESM in dist/, one file per icon plus a shared chunk
npm run size     # fails if the shared base exceeds 1960 B or any icon's own code exceeds 660 B (copy: 910 B), gzip
npm run lint     # ESLint; any warning fails. Per-file complexity limits in eslint.config.js only go down
npm run lint:types  # TypeScript checks src/ (checkJs; tsconfig.check.json). Comment-only JSDoc fixes, so the build doesn't change
npm run knip     # unused files, exports and dependencies (see knip.jsonc for the known exceptions)
npm run format   # Prettier on the code; Markdown, HTML, themes/ and meta.json are formatted by hand (CI fails on unformatted code)
git config blame.ignoreRevsFile .git-blame-ignore-revs   # once: git blame skips the formatting commit
npm run check    # lint + lint:types + knip + build + size + check:meta + check:package (publint, attw); check:all adds the tests below
npm run check:meta  # fails if meta.json and src/icons/ disagree (every icon needs a kind, category and keywords)
npm test         # the pages in tests/ in Chromium, Firefox and WebKit (see below)
npm run typecheck   # the React 18/19, Vue, Svelte and DOM typings against each framework's checker (`npm run setup` installs them)
npm run check:ios   # every icon's Lottie file in lottie-ios, in the iOS Simulator, against the live icon (macOS + Xcode; see below)
npm run export   # every icon as SVG, PNG, GIF, APNG, WebP, Lottie, MP4, WebM and MOV → exports/ (see [Static and animated files](README.md#static-and-animated-files-svg-png-gif-apng-webp-video) in the README)
npm --prefix site run dev   # docs site at http://localhost:4321
```

**Review sheet.** `demo/review.html` shows every icon side by side (sizes, states, mid-motion, Ink) and flags footprint, centering, weight and timing outliers. Review it before each release.

**Tests.** `npm test` runs seven self-checking pages in real Chromium, Firefox and WebKit (Playwright) and fails on any failed check or page error:

| Page | Covers |
| --- | --- |
| `tests/core.html` | all 60 icons render; motion details (menu's two steps, play's clip-path, RTL); `::part()` and `--ani-*` styling; ARIA, events and focus; the Ink style; fill fades |
| `tests/playback.html` | hover (incl. `target` and keyboard focus), in-view, loop, `play()`, reduced motion, mode switching |
| `tests/status.html` | `track()` and the `status` attribute on every action icon: busy motion, checks, errors, announcements, ignored clicks, superseded calls |
| `tests/ssr.html` | server markup matches the client for every icon; renders with JavaScript off; hydrates in place (no shift, no replay) |
| `tests/export.html` | static SVG/PNG match the live icon; hidden strokes paint nothing; animated frames; GIF/APNG/WebP decode, loop and match |
| `tests/lottie.html` | every icon's Lottie file, frame by frame in lottie-web and Skia's Skottie, against the live icon |
| `tests/styles.html` | the style contract: Line and Ink keep the same structure, fill layer and token behavior; the nearest style wins |

**Docs site.** `npm run test:site` builds the site and checks every page in Chromium: axe (WCAG 2.0–2.2 A and AA) in light and dark at desktop and phone sizes, no sideways scrolling at 320, 375 and 768 px, and controls of at least 44×44 px on touch screens (text links excepted). Then `npm run test:lighthouse` runs Lighthouse on five representative pages (three runs each): performance ≥ 0.9, layout shift ≤ 0.05, accessibility, best practices and SEO, with the thresholds and their reasons in `lighthouserc.yml`. CI runs both on every push and keeps the Lighthouse reports.

**Publishing the docs.** The site lives at https://kelseythejackson.github.io/ani-icons/. `.github/workflows/pages.yml` builds it with `BASE=/ani-icons/` and deploys it when a GitHub release is published, so the docs always describe the version on npm. Publish to npm first, then the release. To redeploy without a release (a docs fix), run the workflow from the Actions tab.

**Type-checking the source.** `npm run lint:types` runs TypeScript over `src/` at its default (non-strict) level: wrong property names, wrong argument types, misused DOM APIs. Fix what it finds with JSDoc comments (`/** @type {X} */ (expr)`), which the build strips, so sizes don't change. What `src/` adds at runtime where a declaration would cost bytes (the generated `active`/`disabled` properties, optional statics, the add-ons' methods) is described in `scripts/checkjs.d.ts`; add to it when you add something like that. Strict mode is the next step: it reports about 370 more, mostly possible nulls and untyped parameters, so turn it on one file at a time when you work on that file.

Install the browsers once with `npm run test:setup` (an installed Google Chrome works too). Run a subset with `npm test -- --engines chromium --pages core,ssr`.

**iOS.** `npm run check:ios` (after `npm run build`) exports every icon's Lottie file, builds `tests/ios/LottieCheck` (a small UIKit app on lottie-ios, version pinned in its `Package.resolved`), runs it in the iOS Simulator in both renderers, and compares each frame with the live icon. It fails if any file differs on more than 1% of painted pixels (`--limit`), or 2% for the Ink files (`--ink-limit`: their offset shadow doubles the edge length, and lottie-ios anti-aliases edges slightly heavier; a 1 px error scores about 9%); pick another simulator with `--device "iPhone 16e"`. It needs macOS with Xcode selected (`sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`), takes about two minutes, and writes screenshots to `tests/ios/out/`. It isn't in CI, so run it before each release.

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
types/svelte.d.ts    opt-in element typings for Svelte ('ani-icons/svelte')
types/playback.d.ts  adds play() to the icon types when you import 'ani-icons/playback'
types/status.d.ts    adds status and track() when you import 'ani-icons/status'
types/ssr.d.ts       renderIcon / injectShadowRoots
types/export.d.ts    toSVG / toPNG / toFrames / toGIF / toAPNG / toWebP / toLottie
themes/ink.css       optional Ink style (CSS only, opt in with class="ani-ink")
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
