# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Developers** building web apps, sites and design systems who want motion in their UI without hand-writing animations or pulling in a heavy animation runtime. They evaluate on install effort, bundle size, framework fit and whether the icons behave correctly (state, keyboard, screen readers).
- **Designers** choosing or specifying icon motion for a product, who need to see the range of motion, the states, and how icons look in real UI before recommending them.

Both arrive from search, GitHub or npm, and decide within a page or two whether the library fits.

## Product Purpose

ani-icons is a library of animated SVG icons shipped as Web Components. It makes icon motion that is safe to ship in product UI: each icon is a working control or status indicator, not a decorative animation. Success: a visitor understands what the icons do, sees them working, and installs one.

## Positioning

Accessible controls first (confirmed 2026-12-01). Interactive icons render real `<button>` elements with `aria-pressed` / `aria-expanded`; spinner, check and alert announce through live regions and progress is a real progressbar; every icon has a designed reduced-motion alternative. That is the claim neighboring animated icon sets (Lottie packs, animated SVG sets) can't truthfully make. Supporting claims, in order: tiny (a shared base under 2 KB, about 550 B per icon and never more than 660 B, gzipped; zero runtime dependencies; current figures from `npm run size`) and framework-agnostic (plain HTML, React, Vue, Svelte, Angular).

## Operating Context

Installed with npm and imported per icon (`import 'ani-icons/heart'`); used as `<ani-*>` tags. Documentation lives in the Astro docs site in `site/`: docs at `/docs/`, the icon browser at `/icons/` and one page per icon at `/icons/<name>/`. It's published at https://kelseythejackson.github.io/ani-icons/ (GitHub Pages, deployed when a GitHub release is published). Source: github.com/kelseythejackson/ani-icons.

## Capabilities and Constraints

- 60 icons, three kinds: toggles (state), actions (press, optional async states) and indicators (manual, announced).
- Triggers: click (default for controls), manual, and with the `ani-icons/playback` add-on hover (with a `target` ancestor), in-view and loop, plus `play()`.
- `ani-icons/status`: pending / success / error for 13 action icons via `track(promise)`.
- Styling with `--ani-*` custom properties and `::part()`; two interchangeable styles, Line (the default) and Ink (one stylesheet).
- `ani-icons/ssr` (server rendering with declarative shadow DOM), `ani-icons/export` (SVG, PNG, GIF, APNG, WebP, Lottie).
- Typings for plain DOM, React 18/19, Vue, Svelte; `ani-icons-angular` wrapper (Angular 17.3+).
- Version 0.1.0, the first release, MIT license. The landing page goes live after 0.1.0 is on npm (confirmed), so `npm i ani-icons` is shown as a working command.
- A paid tier may come later; nothing is decided. Don't mention pricing or plans.

## Brand Commitments

Name: ani-icons. Voice in the existing docs: plain, concrete, unhyped; claims are measured and backed by numbers from the build (sizes from `scripts/measure.mjs`).

## Evidence on Hand

- Live, working icons (the strongest proof: every demo can be the real component).
- Measured sizes, test coverage (Chromium, Firefox, WebKit), Lottie checks against lottie-web, Skottie and lottie-ios, and typings checked by each framework's own checker.
- The docs site's own checks: axe (WCAG 2.2 AA) on every page in light and dark, and Lighthouse on representative pages.
- No users, testimonials, logos, download counts or stars yet. Do not fabricate any.

## Product Principles

1. Show, don't claim: every capability on a page should be a live icon the visitor can operate.
2. Accessibility is the product, not a feature list item.
3. Numbers come from the build, never from rounding up.
4. Motion has a reason (state, feedback, attention) and a reduced-motion alternative.

## Accessibility & Inclusion

WCAG 2.2 AA for the docs site and its pages: contrast (text pairs in `site/src/styles/global.css` are ≥ 4.5:1 in both themes), keyboard operation, controls of at least 44×44 px on touch screens, `prefers-reduced-motion`, and a pause control for any motion that loops for more than five seconds.
