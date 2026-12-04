// ESLint for the JavaScript in this repo: the library (browser), the scripts and test runners
// (Node), and the docs site's .mjs helpers. TypeScript and .astro files are checked by
// `npm run typecheck` and `astro check` instead.
import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: [
      '**/dist/',
      '**/node_modules/',
      'exports/',
      'tests/types/generated/',
      'tests/ios/out/',
      'angular/',
      'site/.astro/',
    ],
  },
  js.configs.recommended,
  { files: ['src/**/*.js'], languageOptions: { globals: globals.browser } },
  {
    files: ['scripts/**/*.mjs', 'tests/**/*.mjs', 'site/**/*.mjs', 'eslint.config.js'],
    languageOptions: { globals: globals.node },
  },
  // The test runners and the exporter pass callbacks to page.evaluate(), which run in the browser
  {
    files: ['tests/**/*.mjs', 'scripts/export-assets.mjs'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  {
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrors: 'none' }],
      // No eqeqeq: `==` is deliberate in src/. esbuild keeps `===` as written, and every byte counts
      // against the size budgets; the comparisons are between values of known type.
      'prefer-const': 'error',
      'no-var': 'error',
      // Debt limits. `npm run lint` fails on any warning, so new code stays under these.
      complexity: ['warn', 15],
      'max-depth': ['warn', 4],
      'max-params': ['warn', 5],
    },
  },
  // Known exceptions, each capped at today's level: it can't get worse, and when you simplify
  // one, lower its number (or delete the entry) in the same change.
  {
    // An SVG path parser and the spec's arc-to-cubic math: they branch on every SVG command and
    // take the spec's own parameters. tests/export.html and tests/lottie.html check them frame by frame.
    files: ['src/export.js'],
    rules: { complexity: ['warn', 26], 'max-params': ['warn', 9] },
  },
  {
    // Shipped runtime under tight size budgets (base: 2 B spare, status: 5 B): splitting costs bytes
    files: ['src/ssr.js', 'src/status.js'],
    rules: { complexity: ['warn', 23] },
  },
  {
    // Build-time Markdown transform; fine to split when it next changes
    files: ['site/src/lib/docs-plugin.mjs'],
    rules: { complexity: ['warn', 22] },
  },
  {
    // Loops over browsers × pages × icons × formats
    files: ['scripts/export-assets.mjs', 'tests/run.mjs', 'tests/ios/run.mjs'],
    rules: { 'max-depth': ['warn', 7] },
  },
];
