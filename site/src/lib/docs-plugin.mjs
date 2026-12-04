// Sätteri (Astro 7's Markdown processor) mdast plugin that adapts the repo's
// Markdown, written for GitHub, to the site:
//  - drops the first H1, because the page renders its own title. Icon docs also
//    drop the intro paragraph after it, which the page header shows.
//  - rewrites relative links: README.md#x → the docs page that section landed on (see
//    guide-split.mjs), angular/README.md → /docs/frameworks/angular-directives/,
//    docs/icons/x.md → /icons/x/. In-page #x links in the README follow their section too.
//    Other repo files go to `repo` when set, otherwise the link becomes plain text.
import { anchorMap, resolveAnchor, DOC_FILES } from './guide-split.mjs';

/** @param {{ base?: string, repo?: string }} [options] */
export default function docsPlugin({ base = '/', repo = '' } = {}) {
  const b = base.endsWith('/') ? base : `${base}/`;
  const anchors = anchorMap();
  const docFiles = DOC_FILES();
  /** README section → site URL; an unknown anchor falls back to the docs home */
  const readme = (slug) => {
    const to = resolveAnchor(slug, anchors);
    if (to === null) return slug ? null : `${b}docs/`;
    return `${b}${to}`;
  };

  /** @param {string} url @param {string | null} page the README page being rendered, if any @returns {string | null} null = unwrap the link */
  const rewrite = (url, page) => {
    let m;
    if (page && (m = url.match(/^#(.+)$/))) {
      // An in-page anchor in the README: stays local only if that section is on this page
      const hit = anchors.get(m[1]);
      if (!hit || (hit.page === page && !hit.root)) return url;
      return readme(m[1]) ?? url;
    }
    if (/^([a-z]+:|#|\/)/i.test(url)) return url; // absolute, anchor or root-relative: leave it
    if ((m = url.match(/^(?:(?:\.\.\/)+|\.\/)?README\.md(?:#(.*))?$/))) {
      const to = readme(m[1] ?? '');
      if (to) return to;
    }
    // docs/accessibility.md and the like, written from the README (docs/…) or from docs/ itself (./…)
    if ((m = url.match(/^(?:\.\/|(?:\.\.\/)*docs\/)?([a-z-]+)\.md(?:#(.*))?$/)) && docFiles[`docs/${m[1]}.md`]) {
      const id = docFiles[`docs/${m[1]}.md`];
      if (id === page && !m[2]) return null; // a link to the page it's already on: keep the words, drop the link
      return `${b}docs/${id === 'index' ? '' : `${id}/`}${m[2] ? `#${m[2]}` : ''}`;
    }
    if ((m = url.match(/^(?:(?:\.\.\/)*|\.\/)?angular\/README\.md(#.*)?$/)))
      return `${b}docs/frameworks/angular-directives/${m[1] ?? ''}`;
    if ((m = url.match(/^(?:(?:\.\.\/)*docs\/icons\/|\.\/)?([a-z]+)\.md(#.*)?$/)))
      return `${b}icons/${m[1]}/${m[2] ?? ''}`;
    if (repo) return `${repo.replace(/\/$/, '')}/blob/main/${url.replace(/^(\.\.\/)+|^\.\//, '')}`;
    return null;
  };

  // A factory runs once per document, so the plugin knows which file it's in.
  return (/** @type {import('satteri').PluginFactoryContext} */ doc) => {
    const isIcon = /\/docs\/icons\/[^/]+\.md$/.test(doc.fileURL?.pathname ?? '');
    // README pages are rendered with #page=<id> on their file URL (guide-split.mjs)
    const page = /(?<!angular)\/README\.md$/.test(doc.fileURL?.pathname ?? '')
      ? (doc.fileURL?.hash.match(/page=(.+)$/)?.[1] ?? null)
      : null;
    return {
      name: 'ani-icons-docs',
      before(root, ctx) {
        const kids = root.children;
        const h1 = kids.findIndex((n) => n.type === 'heading' && n.depth === 1);
        if (h1 === -1) return;
        // Collect first, then remove from the end: removals apply after this hook, so indices don't shift
        const drop = [h1];
        if (isIcon && kids[h1 + 1]?.type === 'paragraph') {
          drop.push(h1 + 1);
          // …and its usage snippets (import + tag): the icon page shows them as framework tabs
          for (let i = h1 + 2; i < h1 + 4 && kids[i]?.type === 'code'; i++) drop.push(i);
        }
        for (const i of drop.reverse()) ctx.removeChildAt(root, i);
      },
      link(node, ctx) {
        const next = rewrite(node.url, page);
        if (next === null) {
          // Keep the link text (plain or inline code), drop the link.
          ctx.replaceNode(
            node,
            node.children.map((c) =>
              'value' in c ? { type: c.type, value: c.value } : { type: 'text', value: ctx.textContent(c) },
            ),
          );
        } else if (next !== node.url) {
          ctx.setField(node, 'url', next);
        }
      },
      definition(node, ctx) {
        const next = rewrite(node.url, page);
        if (next !== null && next !== node.url) ctx.setField(node, 'url', next);
      },
    };
  };
}
