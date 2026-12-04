# Working on ani-icons

Instructions for AI coding agents (and a quick start for people). [CONTRIBUTING.md](CONTRIBUTING.md) has the full detail; [PRODUCT.md](PRODUCT.md) has who it's for and what the copy may claim.

## What's here

| Path | What it is |
| --- | --- |
| `src/` | The library: plain JavaScript Web Components, no runtime dependencies. `base.js` is the shared base, `src/icons/<name>.js` one file per icon, plus the `playback`, `status`, `ssr` and `export` add-ons |
| `types/` | Hand-written TypeScript declarations. They must match `src/` (`npm run typecheck` checks them) |
| `themes/ink.css` | The Ink style (CSS only) |
| `meta.json` | Every icon's kind, category, keywords and `fill`. `npm run check:meta` checks it against the source |
| `scripts/` | Build, size budgets, metadata check, asset export, dev server |
| `tests/` | Self-checking HTML pages run in Chromium, Firefox and WebKit (`tests/run.mjs`); typings checks in `tests/types/` (own package) |
| `site/` | The Astro docs site (own package). It renders README.md and `docs/` |
| `angular/` | The `ani-icons-angular` wrapper (own package) |
| `demo/` | Playground and review sheet served by `npm run dev` |

## Setup

Node 22 or newer (`.nvmrc`); npm only, no other package manager or Python.

```bash
nvm use            # or any Node >= 22
npm ci
npm run setup      # typings checkers (tests/types), Angular (angular/), the docs site (site/) and the test browsers
npm run build
```

The docs site's optional build settings are in `site/.env.example`; the library reads no environment variables.

## Commands

| Command | Does |
| --- | --- |
| `npm run dev` | Serves the repo at http://localhost:5190/demo/ (playground) and `/demo/review.html` |
| `npm run build` | `dist/`: minified ESM, one file per icon plus a shared chunk |
| `npm run check` | lint, type-check `src/` (`lint:types`), knip, build, size budgets, metadata check, package exports (publint, attw): fast, run it after every change |
| `npm run format` | Prettier on the code (not Markdown, HTML, `themes/` or `meta.json`: see `.prettierignore`) |
| `npm test` | Browser tests; subset: `npm test -- --engines chromium --pages core,status` |
| `npm run typecheck` | React, Vue, Svelte, DOM and Angular typings, and the README's code examples |
| `npm run test:site` | Builds the docs site, then checks every page: axe (WCAG 2.2 AA) in light and dark, no sideways scroll at 320/375/768 px, 44 px touch targets |
| `npm run test:lighthouse` | Lighthouse on five site pages (after `test:site`): performance, layout shift, best practices, SEO (`lighthouserc.yml`) |
| `npm run check:all` | Everything above. Must pass before you call a change done |
| `npm --prefix site run dev` / `run build` | Docs site at http://localhost:4321 |

## Rules

- **Size budgets fail the build** (`scripts/size.mjs`). Don't raise one without a stated reason in the comment beside it. The README, demo and CONTRIBUTING quote measured sizes; when they drift, `npm run size` prints the exact wording to use.
- **Public API:** tag names, attributes, JS properties, `--ani-*` custom properties, `::part()` names and `meta.json` fields. Changing one is a breaking change: log it in CHANGELOG.md under the unreleased version. `--_*` properties and class names inside the shadow DOM are private.
- **Adding an icon:** follow every step of "Adding an icon" in CONTRIBUTING.md (exports, types, Angular selector, `meta.json`, docs page, Ink lists, site data, test lists).
- **Lint and format:** any ESLint error or warning fails `npm run lint`. Complexity limits are per file in `eslint.config.js`, capped at today's level: never raise one; lower it when you simplify that file. Run `npm run format` before finishing. `==` is allowed on purpose in `src/` (bytes); don't convert it.
- **Icon CSS:** style shapes by class, never by element type. Durations are `calc(<base> / var(--_speed))`, and every motion has a `reduced()` alternative.
- **Accessibility is the product:** interactive icons are real buttons with the right ARIA state; keep labels, live regions, focus and forced-colors support working. On the site, controls are 44 px on touch screens: set it in the component's own `@media (pointer: coarse)` block (desktop keeps the design's sizes), and to grow an icon's target, set the host's width and height and pad `::part(wrapper)`, since padding alone shrinks the drawing.
- **Types in `src/`:** `npm run lint:types` must pass. Fix findings with JSDoc comments only (the build strips them, so bytes don't change); describe runtime-added members in `scripts/checkjs.d.ts`.
- **No dead code:** `npm run knip` fails on unused files, exports and dependencies. If something is used where knip can't see (an HTML page, a string), mark the export `/** @public <who uses it> */` or add a commented ignore in `knip.jsonc`.
- **Facts live in one place.** If something must be written in two places, add a check that they match (see `check-meta.mjs` and `size.mjs`) instead of trusting both.
- **Copy:** US spelling (color, center, gray). Don't invent proof (users, stars, benchmarks) or mention pricing.
- **Never run `npm publish`.** Don't commit, push or create branches unless asked.
