# Changelog

All notable changes to `ani-icons` are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

Motion is part of the API: a change that alters what an icon *does* (its states,
timing users rely on, what it announces, or its reduced-motion behavior) is
listed under **Changed**, and is a breaking change if existing code would now
behave differently.

## [0.1.0] - 2026-12-03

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
  `wifi`. Drawn on a 2.5 line with rounded corners, with one accent mark on
  the part that moves: the check's tick, the heart's inner heart, the bell's
  clapper, solid arrowheads.
- Shared API on every icon: `size`, `color`, `speed`, `active`, `trigger`,
  `target`, `label`, `disabled`, `motion` (attributes and matching JS
  properties); the `toggle()` method; the cancelable `ani-toggle` event.
- Accessibility built in: real `<button>` controls with `aria-pressed` /
  `aria-expanded`, live-region announcements from spinner, check and alert, a
  `role="progressbar"` progress ring, a designed reduced-motion alternative
  for every icon, and Windows High Contrast support.
- Styling API: `--ani-*` custom properties, including `--ani-stroke`,
  `--ani-accent-color` (each icon's accent mark; defaults to the icon's color),
  `--ani-active-color` (the on state) and `--ani-success-color` (every success
  check); `::part(svg | wrapper | shape | detail | accent)`, listed on each
  icon's doc page. Hover-only icons (back, undo, edit, external, logout,
  attach, close, camera, mail, home, skip) also take `--ani-nudge: 1`, to play
  their hover motion from your own link or button.
- Two styles, interchangeable like the faces of a typeface: Line (the default)
  and Ink (`ani-icons/themes/ink.css`, CSS only). Both keep every icon's
  structure, the shared tokens mean the same in both, and the nearest
  `ani-line` / `ani-ink` class wins. Ink only supplies defaults, so your own
  `--ani-color` and `--ani-stroke` still apply, and its tokens (`--ani-ink`,
  `--ani-paper`) can be set anywhere, including `:root`.
- A fill layer under each closed main outline (paper in Ink), listed as
  `fill: true` in `meta.json`.
- TypeScript typings for plain DOM, React (18 and 19), Vue and Svelte, checked
  against each framework's own type checker, under `moduleResolution`
  `"bundler"`, `"node16"` / `"nodenext"` and `"node10"` (through
  `typesVersions`). `ani-icons/react`, `/vue` and `/svelte` also resolve at
  runtime (to an empty module), so an `import` written without `type` builds.
- `ani-icons-angular` (separate package): Angular directives with typed
  inputs, outputs and two-way binding (`[(active)]`) for every icon, and
  `AniStatusDirective` for the action icons, for Angular 17.3 and later.
- `meta.json`: tag, kind, category, search keywords and `fill` for every icon.
- `ani-icons/base`: the `AnimatedIcon` base class, `define()` and `reduced()`,
  for subclassing an icon or building your own.
- `ani-icons/playback` (optional, ~1.3 KB gzipped): `trigger="hover"` (with an
  optional `target` ancestor selector), `trigger="in-view"`, `trigger="loop"`,
  and `el.play()` on every icon. These modes are presentational (an image,
  never a control or live region) and respect reduced motion.
- `ani-icons/status` (optional, ~2.1 KB gzipped): `pending` / `success` /
  `error` for the action icons (cart, comment, copy, download, link, location,
  refresh, rocket, send, share, sparkle, trash, upload), via
  `el.track(promise)` or the `status` attribute. Busy motion, a check or a
  shake, announcements, and repeat clicks ignored while pending. Typed on
  those 13 icons only.
- `ani-icons/ssr`: `renderIcon()` and `injectShadowRoots()` (plus `tags`, the
  list of renderable tags) render icons on the server with declarative shadow
  DOM (any JS runtime, no DOM needed), so they paint with the HTML and show
  without JavaScript. On the client, icons hydrate in place: the server DOM is
  kept, so nothing shifts and running animations don't replay.
- `ani-icons/export`: `toSVG()` and `toPNG()` turn a live icon into a static
  file in its current state and look (plain SVG attributes, no CSS);
  `toGIF()`, `toAPNG()`, `toWebP()` and `toFrames()` export its real motion as
  looping animations, with a `reduced` option for the reduced-motion version.
- `toLottie()`: Lottie JSON of each icon's motion for native apps (iOS,
  Android, React Native, Flutter), with `rest` / `on` / `off` markers and a
  reduced-motion option. Checked frame by frame against lottie-web, Skottie
  and lottie-ios (iOS Simulator, both renderers).
- `npm run export` (repo script): every icon as SVG, PNG, GIF, APNG, WebP,
  Lottie, MP4, WebM and MOV (ProRes 4444 with alpha), in Line, Ink or both
  (`--style line|ink|both`), with a manifest.
- Size budget enforced on publish: shared base ≤ 1960 B, each icon ≤ 660 B
  (copy ≤ 910 B), gzipped.

[0.1.0]: https://github.com/kelseythejackson/ani-icons/releases/tag/v0.1.0
