// Sätteri (Astro 7's Markdown processor) mdast plugin that adapts the repo's
// Markdown, written for GitHub, to the site:
//  - drops the first H1, because the page renders its own title. Icon docs also
//    drop the intro paragraph after it, which the page header shows.
//  - rewrites relative links: README.md#x → /guide/#x, docs/icons/x.md → /icons/x/.
//    Other repo files go to `repo` when set, otherwise the link becomes plain text.

/** @param {{ base?: string, repo?: string }} [options] */
export default function docsPlugin({ base = '/', repo = '' } = {}) {
  const b = base.endsWith('/') ? base : `${base}/`;

  /** @param {string} url @returns {string | null} null = unwrap the link */
  const rewrite = (url) => {
    if (/^([a-z]+:|#|\/)/i.test(url)) return url; // absolute, anchor or root-relative: leave it
    let m;
    if ((m = url.match(/^(?:(?:\.\.\/)+|\.\/)?README\.md(#.*)?$/))) return `${b}guide/${m[1] ?? ''}`;
    if ((m = url.match(/^(?:(?:\.\.\/)*docs\/icons\/|\.\/)?([a-z]+)\.md(#.*)?$/))) return `${b}icons/${m[1]}/${m[2] ?? ''}`;
    if (repo) return `${repo.replace(/\/$/, '')}/blob/main/${url.replace(/^(\.\.\/)+|^\.\//, '')}`;
    return null;
  };

  // A factory runs once per document, so the plugin knows which file it's in.
  return (/** @type {import('satteri').PluginFactoryContext} */ doc) => {
    const isIcon = /\/docs\/icons\/[^/]+\.md$/.test(doc.fileURL?.pathname ?? '');
    return {
      name: 'ani-icons-docs',
      before(root, ctx) {
        const kids = root.children;
        const h1 = kids.findIndex((n) => n.type === 'heading' && n.depth === 1);
        if (h1 === -1) return;
        if (isIcon && kids[h1 + 1]?.type === 'paragraph') ctx.removeChildAt(root, h1 + 1);
        ctx.removeChildAt(root, h1);
      },
      link(node, ctx) {
        const next = rewrite(node.url);
        if (next === null) {
          // Keep the link text (plain or inline code), drop the link.
          ctx.replaceNode(node, node.children.map((c) => ('value' in c ? { type: c.type, value: c.value } : { type: 'text', value: ctx.textContent(c) })));
        } else if (next !== node.url) {
          ctx.setField(node, 'url', next);
        }
      },
      definition(node, ctx) {
        const next = rewrite(node.url);
        if (next !== null && next !== node.url) ctx.setField(node, 'url', next);
      },
    };
  };
}
