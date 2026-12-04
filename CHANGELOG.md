# Changelog

All notable changes to `ani-icons` are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

Motion is part of the API: a change that alters what an icon *does* (its states,
timing users rely on, what it announces, or its reduced-motion behavior) is
listed under **Changed**, and is a breaking change if existing code would now
behave differently.

## [0.2.0] - Unreleased

### Changed
- **Redrawn icons.** All 60 icons are redrawn on a heavier 2.5 line
  (`--ani-stroke` now defaults to `2.5`), with rounder corners and one accent
  mark on the part that moves: the check's tick, the heart's inner heart, the
  bell's clapper, solid arrowheads. Icons keep their motion, states, labels
  and announcements. If you relied on the old 2-unit line, set
  `--ani-stroke: 2`.
- `::part(accent)` now also names each icon's accent mark, so a rule like
  `::part(accent) { stroke: red }` reaches more than it did. Some pieces moved
  between parts to match (the check's tick and the trash lid are now `accent`).
  Each icon's doc page lists its parts.
- **Styles are interchangeable, like the faces of a typeface.** Line (the
  default) and Ink keep every icon's structure, and the shared tokens mean
  the same in both. The nearest `ani-line` / `ani-ink` class wins.
- **Ink no longer overrides `--ani-color` or `--ani-stroke`** set above it:
  it only supplies defaults. Its tokens (`--ani-ink`, `--ani-paper`) can now
  be set anywhere, including `:root`. Ink's paper now sits in each icon's
  fill layer, under accents and on-state fills, so the bookmark, mail, mic,
  home, sidebar, skip, theme, info and search icons get paper too, and play is
  an inked outline instead of solid ink.
- In `meta.json`, the `status` kind is now `indicator` (alert, check, clock,
  progress, spinner, wifi) and the "Status" category is now "Feedback", so
  "status" only means the `status` attribute and the `ani-icons/status` add-on.
  Update any code that filters on those values.
- **Every success check follows `--ani-success-color`**, then the accent
  color: the shared check from `ani-icons/status` and copy's, download's and
  upload's own. Before, the shared check defaulted to the line color and the
  others ignored the token. The shared check's default stroke now matches the
  icons (2.5 in Line), and it gets Ink's shadow.
- Size budgets: shared base ≤ 1960 B (from 1780), each icon ≤ 660 B (from
  640), copy ≤ 910 B (from 870), gzipped. The extra bytes pay for the
  accent-color and fill-layer rules, in-place hydration of server-rendered
  icons, and the success-color rule on copy's check.
- **Repeat shows "on" without color:** a dot pops into the middle of the loop.
- TypeScript: `status` and `track()` (from `ani-icons/status`) are typed on
  the 13 action icons only, since other icons ignore them. Each icon's subpath
  (`ani-icons/heart`) now types only the class it exports.
- `npm run export` takes `--style line|ink|both`, matching the docs' name for
  Line and Ink. The older `--theme` option and its `default` value still work.
- **Pinned fills with the line color** (or `--ani-active-color`), like heart,
  star and bookmark, instead of the accent color.
- The README, demo and contributing guide quote measured sizes, and
  `npm run size` fails if they drift from the build.

### Added
- `--ani-accent-color`: colors every icon's accent mark. It defaults to the
  icon's color, so icons stay one color unless you set it. While an icon is
  on, `--ani-active-color` (when set) colors the accent as well.
- `motion` and `target` JS properties, reflecting the attributes like `size`,
  `color` and `speed` (typed `'reduce' | 'full' | null` and `string | null`).
- `class="ani-line"`: switches back to the plain drawing inside a styled area.
- A fill layer (`.L`) under each closed main outline, listed as `fill: true`
  in `meta.json`.
- `ani-icons-angular`: `AniStatusDirective`, with `status`, `pendingLabel`,
  `successLabel` and `errorLabel` inputs on the action icons.
- `ani-icons/react`, `/vue` and `/svelte` resolve at runtime (to an empty
  module), so an `import` written without `type` no longer fails to build.
- TypeScript types for every subpath under `moduleResolution: "node10"`
  (older Webpack, Jest and CommonJS setups), through `typesVersions`.

### Fixed
- TypeScript under `moduleResolution: "node16"` / `"nodenext"`: `track()` (from
  `ani-icons/status`), `play()` (from `ani-icons/playback`) and the React, Vue
  and Svelte typings resolve. Their imports inside the package lacked `.js`.
- Ink's shadow keeps its direction on icons that turn or flip: chevron,
  refresh, settings and spinner, and back, logout, undo and sidebar in
  right-to-left layouts. They now move an inner group instead of the `<svg>`.
- The heart's burst ring scales with `--ani-stroke` like every other line.
- Windows High Contrast: `ani-icons/status`'s success check and error color
  switch to system colors, like the rest of the icon.

## [0.1.0] - 2026-12-01

First public release.

### Added
- 60 animated icons as Web Components: `alert`, `attach`, `back`, `bell`,
  `bookmark`, `calendar`, `camera`, `cart`, `check`, `chevron`, `clock`,
  `close`, `code`, `comment`, `copy`, `download`, `edit`, `external`, `eye`,
  `filter`, `flag`, `folder`, `fullscreen`, `globe`, `heart`, `home`, `info`,
  `link`, `location`, `lock`, `logout`, `mail`, `menu`, `mic`, `more`, `pin`,
  `play`, `plus`, `progress`, `refresh`, `repeat`, `rocket`, `search`, `send`,
  `settings`, `share`, `shield`, `sidebar`, `skip`, `sort`, `sparkle`,
  `spinner`, `star`, `theme`, `thumbs`, `trash`, `undo`, `upload`, `volume`,
  `wifi`.
- Shared API on every icon: `size`, `color`, `speed`, `active`, `trigger`,
  `target`, `label`, `disabled`, `motion`; the `toggle()` method; the cancelable
  `ani-toggle` event.
- Accessibility built in: real `<button>` controls with `aria-pressed` /
  `aria-expanded`, live-region announcements from spinner, check and alert, a
  `role="progressbar"` progress ring, and a designed
  reduced-motion alternative for every icon.
- Styling API: `--ani-*` custom properties and `::part(svg | wrapper | shape |
  detail | accent)`. Hover-only icons (back, undo, edit, external, logout,
  attach, close, camera, mail, home, skip) also take `--ani-nudge: 1`, to play
  their hover motion from your own link or button.
- Ink style (`ani-icons/themes/ink.css`), CSS only.
- TypeScript typings for plain DOM, React (18 and 19), Vue and Svelte, checked
  against each framework's own type checker.
- `ani-icons-angular` (separate package): Angular directives with typed
  inputs, outputs and two-way binding (`[(active)]`) for every icon, for
  Angular 17.3 and later.
- `meta.json`: tag, kind, category and search keywords for every icon.
- `ani-icons/base`: the `AnimatedIcon` base class, `define()` and `reduced()`,
  for subclassing an icon or building your own.
- `ani-icons/playback` (optional, ~1.3 KB gzipped): `trigger="hover"` (with an
  optional `target` ancestor selector), `trigger="in-view"`, `trigger="loop"`,
  and `el.play()` on every icon. These modes are presentational (an image,
  never a control or live region) and respect reduced motion.
- `ani-icons/status` (optional, ~2 KB gzipped): `pending` / `success` /
  `error` for the action icons (cart, comment, copy, download, link, location,
  refresh, rocket, send, share, sparkle, trash, upload), via
  `el.track(promise)` or the `status` attribute. Busy motion, a check or a
  shake, announcements, and repeat clicks ignored while pending.
- `ani-icons/ssr`: `renderIcon()` and `injectShadowRoots()` (plus `tags`, the
  list of renderable tags) render icons on
  the server with declarative shadow DOM (any JS runtime, no DOM needed), so
  they paint with the HTML and show without JavaScript. On the client, icons
  hydrate in place: the server DOM is kept, so nothing shifts and running
  animations don't replay.
- `ani-icons/export`: `toSVG()` and `toPNG()` turn a live icon into a static
  file in its current state and look (plain SVG attributes, no CSS);
  `toGIF()`, `toAPNG()`, `toWebP()` and `toFrames()` export its real motion as
  looping animations, with a `reduced` option for the reduced-motion version.
- `toLottie()`: Lottie JSON of each icon's motion for native apps (iOS,
  Android, React Native, Flutter), with `rest` / `on` / `off` markers and a
  reduced-motion option. Checked frame by frame against lottie-web, Skottie
  and lottie-ios (iOS Simulator, both renderers).
- `npm run export` (repo script): every icon as SVG, PNG, GIF, APNG, WebP,
  Lottie, MP4, WebM and MOV (ProRes 4444 with alpha), with a manifest.
- Size budget enforced on publish: shared base ≤ 1780 B, each icon ≤ 640 B
  (copy ≤ 870 B), gzipped.

[0.2.0]: https://github.com/kelseythejackson/ani-icons/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/kelseythejackson/ani-icons/releases/tag/v0.1.0
