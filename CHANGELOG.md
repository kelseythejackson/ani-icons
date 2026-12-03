# Changelog

All notable changes to `ani-icons` are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

Motion is part of the API: a change that alters what an icon *does* (its states,
timing users rely on, what it announces, or its reduced-motion behavior) is
listed under **Changed**, and is a breaking change if existing code would now
behave differently.

## [Unreleased]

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
- `npm run export` takes `--style line|ink|both`, matching the docs' name for
  Line and Ink. The older `--theme` option and its `default` value still work.

### Added
- `--ani-accent-color`: colors every icon's accent mark. It defaults to the
  icon's color, so icons stay one color unless you set it. While an icon is
  on, `--ani-active-color` (when set) colors the accent as well.
- `class="ani-line"`: switches back to the plain drawing inside a styled area.
- A fill layer (`.L`) under each closed main outline, listed as `fill: true`
  in `meta.json`.
- TypeScript types for every subpath under `moduleResolution: "node10"`
  (older Webpack, Jest and CommonJS setups), through `typesVersions`.

### Fixed
- Ink's shadow keeps its direction on icons that turn or flip: chevron,
  refresh, settings and spinner, and back, logout, undo and sidebar in
  right-to-left layouts. They now move an inner group instead of the `<svg>`.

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

[Unreleased]: https://github.com/kelseythejackson/ani-icons/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/kelseythejackson/ani-icons/releases/tag/v0.1.0
