# Changelog

All notable changes to `ani-icons` are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

Motion is part of the API: a change that alters what an icon *does* (its states,
timing users rely on, what it announces, or its reduced-motion behavior) is
listed under **Changed**, and is a breaking change if existing code would now
behave differently.

## [Unreleased]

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
  `label`, `disabled`, `motion`; the `toggle()` method; the cancelable
  `ani-toggle` event.
- Accessibility built in: real `<button>` controls with `aria-pressed` /
  `aria-expanded`, live-region announcements for status icons, and a designed
  reduced-motion alternative for every icon.
- Styling API: `--ani-*` custom properties and `::part(svg | wrapper | shape |
  detail | accent)`. Hover-only icons (back, undo, edit, external, logout,
  attach, close, camera, mail, home, skip) also take `--ani-nudge: 1`, to play
  their hover motion from your own link or button.
- Ink theme (`ani-icons/themes/ink.css`), CSS only.
- TypeScript typings for plain DOM, React (18 and 19), Vue and Svelte, checked
  against each framework's own type checker.
- `ani-icons-angular` (separate package): Angular directives with typed
  inputs, outputs and two-way binding (`[(active)]`) for every icon, for
  Angular 17.3 and later.
- `meta.json`: tag, kind, category and search keywords for every icon.
- `ani-icons/playback` (optional, ~1.3 KB gzipped): `trigger="hover"` (with an
  optional `target` ancestor selector), `trigger="in-view"`, `trigger="loop"`,
  and `el.play()` on every icon. These modes are presentational (an image,
  never a control or live region) and respect reduced motion.
- `ani-icons/status` (optional, ~2 KB gzipped): `pending` / `success` /
  `error` for the action icons (cart, comment, copy, download, link, location,
  refresh, rocket, send, share, sparkle, trash, upload), via
  `el.track(promise)` or the `status` attribute. Busy motion, a check or a
  shake, announcements, and repeat clicks ignored while pending.
- `ani-icons/ssr`: `renderIcon()` and `injectShadowRoots()` render icons on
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

### Fixed (before release)
- Check, copy, download, search, eye and progress: a hidden stroke no longer
  leaves a round-cap dot in Chromium (the checkmark showed a dot at rest).
- `<ani-heart>` and `<ani-bell>`: the fill now fades in and out (~0.2s), as
  documented, instead of switching instantly.

[Unreleased]: https://github.com/kelseythejackson/ani-icons/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/kelseythejackson/ani-icons/releases/tag/v0.1.0
