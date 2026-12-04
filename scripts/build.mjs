// Builds minified ESM into dist/, preserving one file per icon so consumers can
// import only what they use. Code splitting puts base.js in a shared chunk once.
import { build } from 'esbuild';
import { rmSync } from 'node:fs';
import { writeSsrData } from './ssr-data.mjs';

rmSync('dist', { recursive: true, force: true });

await build({
  entryPoints: ['src/index.js', 'src/base.js', 'src/playback.js', 'src/status.js', 'src/export.js', 'src/icons/*.js'],
  outdir: 'dist',
  outbase: 'src',
  bundle: true,
  splitting: true,
  format: 'esm',
  minify: true,
  target: ['chrome120', 'edge120', 'firefox121', 'safari17'],
  chunkNames: 'chunks/[name]-[hash]',
  legalComments: 'none',
  // Collapse whitespace inside the CSS template strings (esbuild leaves strings alone).
  plugins: [
    {
      name: 'minify-css-strings',
      setup(b) {
        b.onLoad({ filter: /src[\\/].*\.js$/ }, async ({ path }) => {
          const { readFile } = await import('node:fs/promises');
          let src = await readFile(path, 'utf8');
          src = src.replace(
            /(static styles = `|const [A-Z_]+_CSS = `)([\s\S]*?)`;/g,
            (_, head, css) =>
              head +
              css
                .replace(/\/\*[\s\S]*?\*\//g, '')
                .replace(/\s*\n\s*/g, '')
                // Never strip the space after `}`: it may close `${host}` before a descendant selector.
                .replace(/\s*([{;,])\s*/g, '$1')
                .replace(/\s+}/g, '}') +
              '`;',
          );
          return { contents: src, loader: 'js' };
        });
      },
    },
  ],
});

// Server renderer (ani-icons/ssr): runs without a DOM, so it reads icon data captured
// from the build above instead of importing the icons.
const tags = await writeSsrData();
await build({
  entryPoints: ['src/ssr.js'],
  outfile: 'dist/ssr.js',
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  minify: true,
  legalComments: 'none',
  external: ['./ssr-data.js'],
});

console.log(`Built dist/ (server renderer: ${tags.length} icons)`);
