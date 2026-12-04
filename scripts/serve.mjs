// `npm run dev`: serves the repo as static files, no build step and no dependencies.
//   http://localhost:5190/demo/              playground
//   http://localhost:5190/demo/review.html   review sheet
// Run `npm run build` first if a page imports from dist/. Port: PORT=5191 npm run dev
import { resolve } from 'node:path';
import { staticServer } from './static-server.mjs';

const PORT = Number(process.env.PORT ?? 5190);
staticServer(resolve(import.meta.dirname, '..'), { listing: true }).listen(PORT, () =>
  console.log(`Serving the repo at http://localhost:${PORT}/demo/`),
);
