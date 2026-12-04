/**
 * ani-icons/ssr — server rendering with declarative shadow DOM, for any JS runtime
 * (Node, Deno, Bun, edge workers). No DOM needed.
 *
 *   renderIcon('heart', { size: 32, active: true })   → '<ani-heart …><template shadowrootmode="open">…</template></ani-heart>'
 *   injectShadowRoots(html)                            → the same, for every <ani-*> tag already in an HTML string
 *
 * The output paints before any JavaScript loads, and works with none at all (the
 * resting or active state shows; motion and clicks need the client modules). When
 * the client module loads, the element takes over the server-rendered shadow root
 * (attachShadow() returns it, emptied) and renders the same markup into it, so
 * nothing moves or flashes.
 *
 * Each icon carries its own <style> (declarative shadow roots can't share a
 * stylesheet), about 1.5–2.5 KB per icon before compression; repeated copies
 * compress very well over gzip/brotli.
 */
// @ts-ignore -- generated next to the built file (dist/ssr-data.js) by scripts/ssr-data.mjs
import data from './ssr-data.js';

/** @typedef {Record<string, string | number | boolean | null | undefined>} Attrs */

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** HTML semantics: an attribute is present unless it's null/undefined/false (so active="false" is on). */
const has = (a, k) => a[k] != null && a[k] !== false;

/**
 * The shadow root contents for an icon: what the client renders, as HTML.
 * Mirrors AnimatedIcon's #render/#sync, plus the extra work play and progress do
 * after it (the label swap, the arc). The client reuses this DOM when it loads.
 * @param {string} tag  e.g. "ani-heart"
 * @param {Attrs} a     the element's attributes
 */
function shadow(tag, a) {
  const d = data[tag];
  const trigger = has(a, 'trigger') ? String(a.trigger) : d.trigger;
  const interactive = trigger == 'click';
  const label = has(a, 'label') ? String(a.label) : d.label;
  const active = has(a, 'active');
  const w = []; // wrapper attributes
  let text = ''; // live-region text inside the wrapper
  // (Copy's "Copied" live region is added by the client: nothing can be copied before it loads.)

  if (interactive) {
    w.push('type="button"', `aria-label="${esc(label || d.label)}"`);
    if (d.state) w.push(`${d.state}="${active}"`);
    if (has(a, 'disabled')) w.push('disabled');
  } else if (!label) {
    w.push('aria-hidden="true"');
  } else if (d.role != 'img' && trigger == 'manual') {
    w.push(`role="${d.role}"`);
    if (!d.announce || active) text = label;
  } else {
    w.push('role="img"', `aria-label="${esc(label)}"`);
  }

  let svg = d.svg;
  if (tag == 'ani-play' && label) {
    const name = active ? (has(a, 'active-label') ? a['active-label'] : 'Pause') : label || 'Play';
    const i = w.findIndex((x) => x.startsWith('aria-label='));
    if (i >= 0) w[i] = `aria-label="${esc(name)}"`;
  }
  if (tag == 'ani-progress') {
    const pct = Math.min(100, Math.max(0, ((+a.value || 0) / (+a.max || 100)) * 100));
    svg = svg.replace(/class="a[^"]*"/, (c) => `${c} style="stroke-dashoffset: ${pct ? 100 - pct : 101};"`);
    if (label) {
      const r = w.findIndex((x) => x.startsWith('role='));
      w[r] = 'role="progressbar"';
      w.push(`aria-valuenow="${pct}"`);
    }
  }

  const el = interactive ? 'button' : 'span';
  return (
    `<style>${d.css}</style>` +
    `<${el} class="w" part="wrapper" ${w.join(' ')}>` +
    `<svg viewBox="0 0 24 24" part="svg" aria-hidden="true">${svg}</svg>` +
    `<span class="sr">${esc(text)}</span></${el}>`
  );
}

/** Attributes as the client's #sync applies them: size/color/speed become inline custom properties. */
function hostStyle(a) {
  const vars = ['size', 'color', 'speed'].flatMap((p) => {
    const v = a[p];
    if (v == null || v === '' || v === false) return [];
    return [`--ani-${p}: ${p == 'size' && +v ? v + 'px' : v};`];
  });
  return [has(a, 'style') ? String(a.style).trim().replace(/;?$/, ';') : '', ...vars].filter(Boolean).join(' ');
}

const tagOf = (name) => {
  const tag = name.startsWith('ani-') ? name : 'ani-' + name;
  if (!data[tag]) throw new Error(`ani-icons/ssr: unknown icon "${name}". Known: ${Object.keys(data).join(', ')}`);
  return tag;
};

/**
 * Render one icon as HTML with a declarative shadow root.
 * @param {string} name   "heart" or "ani-heart"
 * @param {Attrs} [attrs] attributes, as you'd write them in HTML. true = present, false/null = absent.
 * @returns {string}
 */
export function renderIcon(name, attrs = {}) {
  const tag = tagOf(name);
  const style = hostStyle(attrs);
  const out = Object.entries(attrs).flatMap(([k, v]) => {
    if (k == 'style' || v == null || v === false) return [];
    return [v === true ? k : `${k}="${esc(v)}"`];
  });
  if (style) out.push(`style="${esc(style)}"`);
  return `<${tag}${out.length ? ' ' + out.join(' ') : ''}><template shadowrootmode="open" shadowrootdelegatesfocus>${shadow(tag, attrs)}</template></${tag}>`;
}

/** Parse an opening tag's attributes (HTML syntax: name, name=value, name="value", name='value'). */
function parseAttrs(src) {
  /** @type {Attrs} */
  const attrs = {};
  for (const [, k, dq, sq, uq] of src.matchAll(/([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    const raw = dq ?? sq ?? uq;
    attrs[k.toLowerCase()] =
      raw == null
        ? true
        : raw
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&');
  }
  return attrs;
}

/**
 * Add declarative shadow roots to every known <ani-*> element in an HTML string,
 * e.g. a whole server-rendered page. Elements that already have one are left alone.
 * Your attributes stay exactly as written; only the shadow root and the inline
 * custom properties for size/color/speed are added.
 * @param {string} html
 * @returns {string}
 */
export function injectShadowRoots(html) {
  // Leave text that isn't markup alone: comments and raw-text elements (a stylesheet or
  // script that mentions "<ani-play>" must not get a shadow root injected into it).
  // split() with two groups yields [text, skipped region, tag name, text, …]: keep the
  // region as is, drop the tag-name capture, process the text.
  return html
    .split(/(<!--[\s\S]*?-->|<(script|style|textarea|title)\b[^>]*>[\s\S]*?<\/\2\s*>)/i)
    .map((part, i) => (i % 3 == 0 ? inject(part) : i % 3 == 1 ? part : ''))
    .join('');
}

// One attribute with its leading space: name, name=value, name="value" or name='value'.
// Quoted values may hold ">" (HTML allows it, and Astro emits it), so tags are matched
// attribute by attribute rather than up to the first ">".
const ATTR = String.raw`\s+[^\s"'>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?`;
const OPEN_TAG = new RegExp(String.raw`<(ani-[a-z]+)((?:${ATTR})*)\s*\/?>(?!\s*<template\s[^>]*shadowrootmode)`, 'g');
const ATTR_TOKEN = new RegExp(ATTR, 'g');

function inject(html) {
  return html.replace(OPEN_TAG, (m, tag, rawAttrs) => {
    if (!data[tag]) return m;
    const attrs = parseAttrs(rawAttrs);
    const style = hostStyle(attrs);
    // Drop the style attribute itself (never text inside another attribute's value), then add the merged one
    const rest = rawAttrs.replace(ATTR_TOKEN, (tok) => (/^\s+style(?=\s*=|$)/i.test(tok) ? '' : tok));
    const open = style ? `<${tag}${rest} style="${esc(style)}">` : m;
    return `${open}<template shadowrootmode="open" shadowrootdelegatesfocus>${shadow(tag, attrs)}</template>`;
  });
}

/** Every icon this renderer knows, e.g. "ani-heart". */
export const tags = Object.keys(data);
