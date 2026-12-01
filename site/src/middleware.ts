// Server-render every <ani-*> icon on every page with ani-icons/ssr: icons paint with
// the HTML (no pop-in, no layout shift) and the client reuses that DOM when it loads.
// Runs for prerendered pages at build time and for every request in dev.
import { defineMiddleware } from 'astro:middleware';
import { injectShadowRoots } from 'ani-icons/ssr';

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = injectShadowRoots(await response.text());
  const headers = new Headers(response.headers);
  headers.delete('content-length'); // the body grows, so the old length would truncate it
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
});
