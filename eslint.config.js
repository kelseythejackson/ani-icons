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
      // Debt signals: warnings, so they show up without blocking. Split or test before growing these.
      complexity: ['warn', 15],
      'max-depth': ['warn', 4],
      'max-params': ['warn', 5],
    },
  },
];
