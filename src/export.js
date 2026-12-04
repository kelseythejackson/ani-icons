/**
 * ani-icons/export — turn a live icon into files for email, slides, docs, design
 * tools and native apps, in its current look (size, color, theme, direction).
 * Browser only.
 *
 *   toSVG(el, { size? })                     → SVG string of the current state (plain attributes, no CSS)
 *   toPNG(el, { size?, scale? })             → Promise<Blob> image/png of the current state
 *   toFrames(el, opts)                       → Promise<{ width, height, fps, frames: ImageData[] }> of the motion
 *   toGIF / toAPNG / toWebP(el, opts)        → Promise<Blob> animated, looping
 *
 * Animated exports play the icon's real motion (the same change a user or
 * ani-icons/playback would make): rest → on → hold → back → pause, looping; one
 * cycle for icons that repeat; icons hidden at rest (check, alert) start on their
 * shown state, so a viewer that shows only the first frame (Outlook) still shows it.
 * `reduced: true` exports the reduced-motion version.
 *
 * How: a settled copy of the icon (same attributes, reduced motion, animations
 * cancelled) is rendered next to the original so it inherits the same styles. Each
 * SVG element's computed style becomes attributes: paint, strokes and dashes,
 * opacity, every transform (including transform-origin and the translate / rotate /
 * scale properties) baked into one matrix, polygon() and inset() clip-paths as
 * <clipPath>, and the Ink theme's drop shadow and tilt.
 */

// The ESM build: the package's "browser" field points at CommonJS, which would make esbuild
// add interop helpers to a chunk every entry (even the base) imports.
import { GIFEncoder, quantize, applyPalette } from 'gifenc/dist/gifenc.esm.js';
import { REVEAL, set, animations, remaining, flush } from './motion.js';

const NS = 'http://www.w3.org/2000/svg';
const PAINT = [
  'fill',
  'fill-opacity',
  'fill-rule',
  'stroke',
  'stroke-opacity',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-dasharray',
  'stroke-dashoffset',
  'opacity',
];
const DEFAULTS = {
  'fill-opacity': '1',
  'stroke-opacity': '1',
  opacity: '1',
  'fill-rule': 'nonzero',
  'stroke-miterlimit': '4',
  'stroke-dasharray': 'none',
  'stroke-dashoffset': '0',
};
let uid = 0;

// Chrome can report a resolved calc() as-is ("calc(101px)"): unwrap it
const num = (v) => parseFloat(String(v).replace(/^calc\(/, '')) || 0;
const fmt = (n) => +n.toFixed(4);
const matrixAttr = (m) => `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map(fmt).join(' ')})`;
const isIdentity = (m) => [m.a - 1, m.b, m.c, m.d - 1, m.e, m.f].every((v) => Math.abs(v) < 1e-6);

/** A CSS length or percentage against a reference length. */
const len = (v, ref) => (v.endsWith('%') ? (num(v) / 100) * ref : num(v));

/**
 * The full 2D transform CSS applies to an element: translate → rotate → scale →
 * transform, around transform-origin (which is relative to the transform box).
 * @param {CSSStyleDeclaration} cs
 * @param {{ x: number, y: number }} box  reference box origin in the element's user space
 */
function cssMatrix(cs, box) {
  const [ox, oy] = cs.transformOrigin.split(' ').map(num);
  let m = new DOMMatrix().translate(box.x + ox, box.y + oy);
  if (cs.translate && cs.translate != 'none') {
    const [tx, ty = '0px'] = cs.translate.split(' ');
    m = m.translate(num(tx), num(ty));
  }
  if (cs.rotate && cs.rotate != 'none') m = m.rotate(num(cs.rotate.split(' ').pop()));
  if (cs.scale && cs.scale != 'none') {
    const [sx, sy = sx] = cs.scale.split(' ');
    m = m.scale(num(sx), num(sy));
  }
  if (cs.transform && cs.transform != 'none') m = m.multiply(new DOMMatrix(cs.transform));
  return m.translate(-(box.x + ox), -(box.y + oy));
}

/**
 * A basic-shape clip-path in the element's fill box → an SVG shape in user space.
 * polygon() (play's halves) and inset() (bookmark's rising fill). Returns null for
 * anything else, and an empty shape when the inset clips everything away.
 * @returns {[string, Record<string, string | number>] | null}
 */
function clipShape(clip, b) {
  let m = /^polygon\((?:(?:nonzero|evenodd),\s*)?(.*)\)$/.exec(clip);
  if (m) {
    const points = m[1]
      .split(',')
      .map((pair) => {
        const [x, y] = pair.trim().split(/\s+/);
        return `${fmt(b.x + len(x, b.width))},${fmt(b.y + len(y, b.height))}`;
      })
      .join(' ');
    return ['polygon', { points }];
  }
  m = /^inset\(([^)]*?)(?:\s+round\s+([^)]*))?\)$/.exec(clip);
  if (m) {
    const v = m[1].trim().split(/\s+/);
    const [t, r = t, bo = t, l = r] = v; // CSS 1–4 value shorthand
    const top = len(t, b.height),
      right = len(r, b.width),
      bottom = len(bo, b.height),
      left = len(l, b.width);
    const rx = m[2] ? len(m[2].split(/\s+/)[0], b.width) : 0;
    return [
      'rect',
      {
        x: fmt(b.x + left),
        y: fmt(b.y + top),
        width: fmt(Math.max(0, b.width - left - right)),
        height: fmt(Math.max(0, b.height - top - bottom)),
        rx: fmt(rx),
      },
    ];
  }
  return null;
}

/** drop-shadow(color dx dy blur) → an SVG filter, lengths converted from CSS px to user units (k). */
function dropShadowFilter(filter, k, defs) {
  const m = /drop-shadow\((rgba?\([^)]*\)|#[0-9a-f]+|\w+)\s+(-?[\d.]+)px\s+(-?[\d.]+)px(?:\s+([\d.]+)px)?\)/i.exec(
    filter,
  );
  if (!m) return null;
  const id = `ani-f${++uid}`;
  const f = document.createElementNS(NS, 'filter');
  f.setAttribute('id', id);
  f.setAttribute('x', '-20%');
  f.setAttribute('y', '-20%');
  f.setAttribute('width', '140%');
  f.setAttribute('height', '140%');
  const s = document.createElementNS(NS, 'feDropShadow');
  s.setAttribute('dx', fmt(num(m[2]) * k));
  s.setAttribute('dy', fmt(num(m[3]) * k));
  s.setAttribute('stdDeviation', fmt((num(m[4]) * k) / 2));
  s.setAttribute('flood-color', m[1]);
  f.append(s);
  defs.append(f);
  return id;
}

/** Copy computed styles from a live SVG subtree onto its clone, as attributes. */
function bake(src, out, defs) {
  const cs = getComputedStyle(src);
  if (cs.display == 'none' || cs.visibility == 'hidden') return out.remove();
  for (const a of ['class', 'part', 'style', 'transform', 'clip-path']) out.removeAttribute(a);
  for (const p of PAINT) {
    let v = cs.getPropertyValue(p);
    if (!v || v == DEFAULTS[p]) continue;
    if (/^(stroke-width|stroke-dashoffset)$/.test(p)) v = String(num(v));
    if (p == 'stroke-dasharray')
      v = v
        .split(/[\s,]+/)
        .map(num)
        .join(' ');
    out.setAttribute(p, v);
  }
  // Transforms (CSS and the element's own transform attribute both show up in computed style)
  const bb = src.getBBox?.() ?? { x: 0, y: 0, width: 0, height: 0 };
  const box = cs.transformBox == 'fill-box' ? bb : { x: 0, y: 0 };
  const m = cssMatrix(cs, box);
  if (!isIdentity(m)) out.setAttribute('transform', matrixAttr(m));
  // Clip paths (play's halves): polygon in the fill box → <clipPath> in user space
  // Clip paths (play's halves, bookmark's fill): basic shape in the fill box → <clipPath> in user space
  if (cs.clipPath && cs.clipPath != 'none') {
    const shape = clipShape(cs.clipPath, bb);
    if (shape) {
      const [kind, attrs] = shape;
      if (kind == 'rect' && (!+attrs.width || !+attrs.height)) return out.remove(); // clipped away entirely
      const id = `ani-c${++uid}`;
      const cp = document.createElementNS(NS, 'clipPath');
      cp.setAttribute('id', id);
      cp.setAttribute('clipPathUnits', 'userSpaceOnUse');
      const el = document.createElementNS(NS, kind);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      cp.append(el);
      defs.append(cp);
      out.setAttribute('clip-path', `url(#${id})`);
    }
  }
  // Snapshot first: bake() may remove a child (hidden, or clipped away), which would shift indexes
  const outs = [...out.children];
  [...src.children].forEach((c, i) => outs[i] && bake(c, outs[i], defs));
}

/** A copy of the icon with the same attributes and inherited styles, off-screen and not interactive. */
function copyOf(el, motion) {
  if (!el.shadowRoot) throw new Error('ani-icons/export: pass an upgraded <ani-*> element');
  const copy = /** @type {HTMLElement} */ (document.createElement(el.localName));
  for (const { name, value } of el.attributes) copy.setAttribute(name, value);
  copy.setAttribute('motion', motion);
  copy.setAttribute('trigger', 'manual');
  copy.style.cssText += ';position:fixed;left:-10000px;top:0;pointer-events:none';
  el.after(copy);
  return copy;
}

/** The copy's current computed state as standalone SVG. */
function serialize(copy, size) {
  const svg = copy.shadowRoot.querySelector('svg');
  // Layout width, not getBoundingClientRect(): a tilted host (Ink) has a bigger bounding box
  const px = parseFloat(getComputedStyle(svg).width) || 24;
  const k = 24 / px; // CSS px → viewBox units
  const out = document.createElementNS(NS, 'svg');
  const w = String(size ?? Math.round(px));
  for (const [a, v] of [
    ['xmlns', NS],
    ['width', w],
    ['height', w],
    ['viewBox', '0 0 24 24'],
    ['fill', 'none'],
  ])
    out.setAttribute(a, v);
  const defs = document.createElementNS(NS, 'defs');
  const g = document.createElementNS(NS, 'g');
  out.append(defs, g);
  for (const child of svg.children) g.append(child.cloneNode(true));
  const outs = [...g.children];
  [...svg.children].forEach((c, i) => bake(c, outs[i], defs));

  // The svg element's own transform (e.g. RTL flip, a pop) and the host's (Ink tilt), in CSS px → user units
  const host = getComputedStyle(copy);
  const svgCs = getComputedStyle(svg);
  let m = cssMatrix(host, { x: 0, y: 0 }).multiply(cssMatrix(svgCs, { x: 0, y: 0 }));
  m = new DOMMatrix()
    .scale(k)
    .multiply(m)
    .multiply(new DOMMatrix().scale(1 / k));
  if (!isIdentity(m)) g.setAttribute('transform', matrixAttr(m));
  const f = svgCs.filter != 'none' && dropShadowFilter(svgCs.filter, k, defs);
  if (f) g.setAttribute('filter', `url(#${f})`);
  if (!defs.children.length) defs.remove();
  return new XMLSerializer().serializeToString(out);
}

/**
 * Static SVG of an icon's current state.
 * @param {HTMLElement} el      an upgraded <ani-*> element
 * @param {{ size?: number }} [opts]  width/height of the SVG (default: the icon's rendered size)
 * @returns {string}
 */
export function toSVG(el, { size } = {}) {
  const copy = copyOf(el, 'reduce'); // settled: no motion
  try {
    for (const a of animations(copy)) a.cancel();
    return serialize(copy, size);
  } finally {
    copy.remove();
  }
}

/** Draw SVG markup into a canvas of `px` × `px` device pixels, optionally on a solid background. */
async function draw(svg, px, background) {
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = px;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, px, px);
  }
  ctx.drawImage(img, 0, 0, px, px);
  return canvas;
}

const toBlob = (canvas, type, quality) =>
  new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error(`${type} encoding failed`))), type, quality),
  );

/**
 * Static PNG of an icon's current state.
 * @param {HTMLElement} el
 * @param {{ size?: number, scale?: number }} [opts]  size in CSS px (default: rendered size); scale = pixel density (default 2)
 * @returns {Promise<Blob>}
 */
export async function toPNG(el, { size, scale = 2 } = {}) {
  const svg = toSVG(el, { size });
  const w = +/width="([\d.]+)"/.exec(svg)[1];
  return toBlob(await draw(svg, Math.round(w * scale)), 'image/png');
}

/**
 * @typedef {object} FrameOptions
 * @property {number} [size]        icon size in CSS px (default: rendered size)
 * @property {number} [scale]       pixel density (default 1)
 * @property {number} [fps]         frames per second (default 30)
 * @property {boolean} [reduced]    export the reduced-motion version (default false)
 * @property {string|null} [background]  solid color behind the icon; null = transparent
 * @property {number} [hold]        ms on the "on" state before going back (default 700; divided by speed)
 * @property {number} [pause]       ms at rest before the loop repeats (default 600; divided by speed)
 * @property {boolean} [startShown]  icons hidden at rest (check, alert) start on their shown state, so
 *                                  first-frame-only viewers show them (default true); false = rest first
 */

/**
 * The icon's motion as evenly spaced frames (one per 1000/fps ms), ready to encode.
 * Plays the real CSS on an off-screen copy and freezes it at each frame's time.
 * @param {HTMLElement} el
 * @param {FrameOptions} [opts]
 * @returns {Promise<{ width: number, height: number, fps: number, frames: ImageData[] }>}
 */
export async function toFrames(
  el,
  { size, scale = 1, fps = 30, reduced = false, background = null, hold = 700, pause = 600, startShown = true } = {},
) {
  let px = 0;
  const { frames, shownAt } = await timeline(el, { size, fps, reduced, hold, pause }, async (copy, css) => {
    px = Math.round(css * scale);
    return (await draw(serialize(copy, css), px, background)).getContext('2d').getImageData(0, 0, px, px);
  });
  // Hidden at rest (check, alert): start where it's shown, so first-frame-only viewers show it
  const out =
    startShown && shownAt != null && REVEAL.includes(el.tagName)
      ? [...frames.slice(shownAt), ...frames.slice(0, shownAt)]
      : frames;
  return { width: px, height: px, fps, frames: out };
}

/**
 * Drive an off-screen copy of the icon through its motion, capturing one frame
 * every 1000/fps ms: rest → on → hold → back to rest → pause (spinner: one cycle).
 * Each animation is frozen at the frame's time, so capture is exact, not real-time.
 * @template T
 * @param {HTMLElement} el
 * @param {{ size?: number, fps: number, reduced: boolean, hold: number, pause: number }} o
 * @param {(copy: HTMLElement, css: number) => Promise<T> | T} capture
 * @returns {Promise<{ frames: T[], shownAt: number | null, marks: { rest: number, on: number, hold: number, off: number, end: number } | null }>}
 */
async function timeline(el, { size, fps, reduced, hold, pause }, capture) {
  const copy = copyOf(el, reduced ? 'reduce' : 'full');
  try {
    const speed = parseFloat(getComputedStyle(copy).getPropertyValue('--_speed')) || 1;
    const css = Math.round(size ?? (parseFloat(getComputedStyle(copy.shadowRoot.querySelector('svg')).width) || 24));
    const step = 1000 / fps;
    /** @type {T[]} */
    const frames = [];
    const shoot = async () => frames.push(await capture(copy, css));
    const repeat = (ms) => {
      for (let i = 1; i < Math.round(ms / step); i++) frames.push(frames[frames.length - 1]);
    };
    // Sample everything running for `ms`, freezing each animation at the frame's time.
    // Finite ones stop at their end; repeating ones keep going.
    const sample = async (ms) => {
      const anims = animations(copy);
      for (let t = 0; t < ms - 0.5; t += step) {
        for (const a of anims) {
          a.pause();
          a.currentTime = t;
        }
        await shoot();
      }
    };
    const finishAll = () =>
      animations(copy).forEach((a) => a.effect.getComputedTiming().iterations != Infinity && a.finish());

    if (copy.tagName == 'ANI-SPINNER') {
      // Always moving: one cycle of its loop
      await sample(remaining(copy) || step);
      return { frames, shownAt: null, marks: null };
    }
    // Start from rest
    copy.removeAttribute('active');
    copy.removeAttribute('done');
    set(copy, 0);
    flush(copy);
    for (const a of animations(copy)) a.cancel();
    await shoot();
    repeat(pause / speed);
    // On: the motion, then hold (repeating motion keeps going while held)
    const on = frames.length;
    flush(copy);
    set(copy, 1);
    const onMs = remaining(copy);
    const shownAt = frames.length + Math.ceil(onMs / step);
    await sample(onMs + hold / speed);
    // Back to rest
    const off = frames.length;
    finishAll();
    flush(copy);
    set(copy, 0);
    await sample(remaining(copy) || step);
    return { frames, shownAt, marks: { rest: 0, on, hold: Math.min(shownAt, off), off, end: frames.length } };
  } finally {
    copy.remove();
  }
}

/** Merge identical consecutive frames into one longer frame. */
function runs(frames, fps) {
  const step = 1000 / fps;
  /** @type {{ frame: ImageData, ms: number }[]} */
  const out = [];
  for (const f of frames) {
    const last = out[out.length - 1];
    if (last && (last.frame === f || same(last.frame, f))) last.ms += step;
    else out.push({ frame: f, ms: step });
  }
  return out;
}
const same = (a, b) => {
  const x = new Uint32Array(a.data.buffer),
    y = new Uint32Array(b.data.buffer);
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
  return true;
};

/** Bounding box of the pixels that differ from the previous frame (the whole frame for the first). */
function changed(prev, cur, even) {
  const { width: w, height: h } = cur;
  if (!prev) return { x: 0, y: 0, w, h };
  const a = new Uint32Array(prev.data.buffer),
    b = new Uint32Array(cur.data.buffer);
  let x0 = w,
    y0 = h,
    x1 = -1,
    y1 = -1;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (a[y * w + x] !== b[y * w + x]) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  if (x1 < 0) return { x: 0, y: 0, w: 1, h: 1 }; // identical (only possible if runs() didn't merge): a 1-px no-op
  if (even) {
    x0 -= x0 & 1;
    y0 -= y0 & 1;
  } // WebP frame offsets are stored halved
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}
/** A rectangle of an ImageData, as a new ImageData-like object. */
function crop(img, { x, y, w, h }) {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let r = 0; r < h; r++)
    out.set(img.data.subarray(((y + r) * img.width + x) * 4, ((y + r) * img.width + x + w) * 4), r * w * 4);
  return { data: out, width: w, height: h };
}

/**
 * Animated GIF (loops forever). GIF has only on/off transparency, so by default the
 * icon is drawn on white (`background`); pass `background: null` for transparent.
 * @param {HTMLElement} el
 * @param {FrameOptions} [opts]
 * @returns {Promise<Blob>}
 */
export async function toGIF(el, opts = {}) {
  const background = 'background' in opts ? opts.background : '#ffffff';
  const { width, height, fps, frames } = await toFrames(el, { fps: 25, ...opts, background });
  const gif = GIFEncoder();
  let carry = 0; // GIF delays are in 1/100 s: keep the rounding error from drifting
  for (const { frame, ms } of runs(frames, fps)) {
    const delay = Math.max(20, Math.round((ms + carry) / 10) * 10);
    carry += ms - delay;
    const rgba = frame.data;
    if (background) {
      const palette = quantize(rgba, 256);
      gif.writeFrame(applyPalette(rgba, palette), width, height, { palette, delay, repeat: 0 });
    } else {
      const palette = quantize(rgba, 256, { format: 'rgba4444', oneBitAlpha: true });
      const transparentIndex = Math.max(
        0,
        palette.findIndex((c) => c[3] === 0),
      );
      gif.writeFrame(applyPalette(rgba, palette, 'rgba4444'), width, height, {
        palette,
        delay,
        repeat: 0,
        transparent: true,
        transparentIndex,
        dispose: 2,
      });
    }
  }
  gif.finish();
  return new Blob([gif.bytes()], { type: 'image/gif' });
}

// ---- APNG: PNG with animation chunks; zlib via the browser's CompressionStream ----
const CRC = new Int32Array(256).map((_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n;
});
const crc32 = (bytes) => {
  let c = -1;
  for (const b of bytes) c = CRC[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
};
const u32 = (n) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const u16 = (n) => [(n >>> 8) & 255, n & 255];
function chunk(type, data) {
  const body = new Uint8Array(4 + data.length);
  body.set([...type].map((c) => c.charCodeAt(0)));
  body.set(data, 4);
  return [new Uint8Array(u32(data.length)), body, new Uint8Array(u32(crc32(body)))];
}
async function zlib(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
/**
 * One palette for the whole animation (PNG allows a single PLTE): exact when the frames
 * use 256 colors or fewer (lossless), quantized otherwise. RGBA entries: alpha goes in tRNS.
 */
function sharedPalette(frames) {
  const seen = new Map();
  for (const f of frames) {
    const px = new Uint32Array(f.data.buffer);
    for (let i = 0; i < px.length; i++) {
      if (!seen.has(px[i])) {
        seen.set(px[i], seen.size);
        if (seen.size > 256) break;
      }
    }
    if (seen.size > 256) break;
  }
  if (seen.size <= 256) {
    const palette = [...seen.keys()].map((v) => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, v >>> 24]); // little-endian RGBA
    return {
      palette,
      index: (f) => {
        const px = new Uint32Array(f.data.buffer);
        return Uint8Array.from(px, (v) => seen.get(v));
      },
      exact: true,
    };
  }
  // Quantize from a sample of every frame, so colors that appear late are covered
  const stride = Math.max(1, Math.floor(frames.length / 24));
  const sample = frames.filter((_, i) => i % stride == 0).map((f) => f.data);
  const all = new Uint8ClampedArray(sample.reduce((n, d) => n + d.length, 0));
  sample.reduce((o, d) => (all.set(d, o), o + d.length), 0);
  const palette = quantize(all, 256, { format: 'rgba4444' });
  return { palette, index: (f) => applyPalette(f.data, palette, 'rgba4444'), exact: false };
}

/** Indexed scanlines (filter None: the PNG spec's advice for palette images). */
function indexedScanlines(idx, width, height) {
  const out = new Uint8Array(height * (width + 1));
  for (let y = 0; y < height; y++) out.set(idx.subarray(y * width, (y + 1) * width), y * (width + 1) + 1);
  return out;
}

/**
 * Animated PNG (APNG), full 8-bit transparency, loops forever. Viewers without APNG
 * support show the first frame. Uses a shared palette (one byte per pixel): lossless
 * when the animation has 256 colors or fewer, which flat icon art usually does.
 * @param {HTMLElement} el
 * @param {FrameOptions} [opts]
 * @returns {Promise<Blob>}
 */
export async function toAPNG(el, opts = {}) {
  const { width, height, fps, frames } = await toFrames(el, opts);
  const list = runs(frames, fps);
  const { palette, index } = sharedPalette(list.map((r) => r.frame));
  const indexed = list.map((r) => index(r.frame));
  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])];
  parts.push(...chunk('IHDR', new Uint8Array([...u32(width), ...u32(height), 8, 3, 0, 0, 0])));
  parts.push(...chunk('acTL', new Uint8Array([...u32(list.length), ...u32(0)])));
  parts.push(...chunk('PLTE', new Uint8Array(palette.flatMap((c) => [c[0], c[1], c[2]]))));
  parts.push(...chunk('tRNS', new Uint8Array(palette.map((c) => c[3] ?? 255))));
  let seq = 0;
  for (let i = 0; i < list.length; i++) {
    const { ms } = list[i];
    // Only the rectangle that changed since the previous frame (the first frame is whole).
    // fcTL: region, delay in ms (num/den), dispose none, blend source (replaces the region, alpha included)
    const box = indexedChanged(indexed[i - 1], indexed[i], width, height);
    parts.push(
      ...chunk(
        'fcTL',
        new Uint8Array([
          ...u32(seq++),
          ...u32(box.w),
          ...u32(box.h),
          ...u32(box.x),
          ...u32(box.y),
          ...u16(Math.round(ms)),
          ...u16(1000),
          0,
          0,
        ]),
      ),
    );
    const region = new Uint8Array(box.w * box.h);
    for (let r = 0; r < box.h; r++)
      region.set(indexed[i].subarray((box.y + r) * width + box.x, (box.y + r) * width + box.x + box.w), r * box.w);
    const z = await zlib(indexedScanlines(region, box.w, box.h));
    if (i == 0) parts.push(...chunk('IDAT', z));
    else {
      const d = new Uint8Array(4 + z.length);
      d.set(u32(seq++));
      d.set(z, 4);
      parts.push(...chunk('fdAT', d));
    }
  }
  parts.push(...chunk('IEND', new Uint8Array()));
  return new Blob(parts, { type: 'image/apng' });
}

/** Changed-rectangle for indexed frames. */
function indexedChanged(prev, cur, w, h) {
  if (!prev) return { x: 0, y: 0, w, h };
  let x0 = w,
    y0 = h,
    x1 = -1,
    y1 = -1;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (prev[y * w + x] !== cur[y * w + x]) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  return x1 < 0 ? { x: 0, y: 0, w: 1, h: 1 } : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

// ---- Animated WebP: frames encoded by the browser, assembled into an ANIM container ----
const u24 = (n) => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255];
const le32 = (n) => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, n >>> 24];
function riffChunk(fourcc, data) {
  const pad = data.length & 1;
  const out = new Uint8Array(8 + data.length + pad);
  out.set([...fourcc].map((c) => c.charCodeAt(0)));
  out.set(le32(data.length), 4);
  out.set(data, 8);
  return out;
}
/** The image chunks (ALPH + VP8, or VP8L) inside a still WebP file. */
function webpImageChunks(bytes) {
  const tag = (o) => String.fromCharCode(...bytes.slice(o, o + 4));
  if (tag(0) != 'RIFF' || tag(8) != 'WEBP')
    throw new Error("ani-icons/export: this browser can't encode WebP (Safari can't); use toAPNG or toGIF");
  const out = [];
  for (let o = 12; o < bytes.length;) {
    const len = bytes[o + 4] | (bytes[o + 5] << 8) | (bytes[o + 6] << 16) | (bytes[o + 7] << 24);
    if (/^(ALPH|VP8 |VP8L)$/.test(tag(o))) out.push(bytes.slice(o, o + 8 + len + (len & 1)));
    o += 8 + len + (len & 1);
  }
  return out;
}

/**
 * Animated WebP, full transparency, loops forever. Needs a browser that encodes
 * WebP (Chrome, Edge, Firefox; not Safari).
 * @param {HTMLElement} el
 * @param {FrameOptions & { quality?: number }} [opts]  quality 0–1 (default 0.9)
 * @returns {Promise<Blob>}
 */
export async function toWebP(el, { quality = 0.9, ...opts } = {}) {
  const { width, height, fps, frames } = await toFrames(el, opts);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const anmf = [];
  const list = runs(frames, fps);
  for (let i = 0; i < list.length; i++) {
    const { frame, ms } = list[i];
    // Only the rectangle that changed (offsets must be even: they're stored halved)
    const box = changed(list[i - 1]?.frame, frame, true);
    canvas.width = box.w;
    canvas.height = box.h;
    const part = crop(frame, box);
    ctx.putImageData(new ImageData(part.data, part.width, part.height), 0, 0);
    const still = new Uint8Array(await (await toBlob(canvas, 'image/webp', quality)).arrayBuffer());
    const body = webpImageChunks(still);
    // ANMF: x/2, y/2, width-1, height-1, duration (24-bit each), flags: no blending (replace the region), no disposal
    const head = new Uint8Array([
      ...u24(box.x / 2),
      ...u24(box.y / 2),
      ...u24(box.w - 1),
      ...u24(box.h - 1),
      ...u24(Math.round(ms)),
      0b10,
    ]);
    anmf.push(riffChunk('ANMF', concat([head, ...body])));
  }
  const vp8x = riffChunk('VP8X', new Uint8Array([0b10010, 0, 0, 0, ...u24(width - 1), ...u24(height - 1)])); // alpha + animation
  const anim = riffChunk('ANIM', new Uint8Array([0, 0, 0, 0, 0, 0])); // transparent background, loop forever
  const body = concat([new Uint8Array([87, 69, 66, 80]), vp8x, anim, ...anmf]); // "WEBP"
  return new Blob([riffChunk('RIFF', body)], { type: 'image/webp' });
}
const concat = (arrays) => {
  const out = new Uint8Array(arrays.reduce((n, a) => n + a.length, 0));
  let o = 0;
  for (const a of arrays) {
    out.set(a, o);
    o += a.length;
  }
  return out;
};

// ---------------------------------------------------------------------------
// Lottie (Bodymovin JSON) — for native iOS / Android / React Native / Flutter
// ---------------------------------------------------------------------------
//
// The same timeline as the raster formats, but each frame records vector state
// instead of pixels: every drawn SVG element becomes one Lottie shape layer whose
// transform, opacity, paint, stroke width, trim (from stroke-dasharray) and mask
// (from clip-path) are keyframed only where they change. Geometry is converted to
// cubic Béziers starting where the SVG spec starts each shape, so trims line up
// with SVG dashes exactly.

const LEAVES = new Set(['path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon']);
const KAPPA = 0.5522847498;
const r3 = (n) => Math.round(n * 1000) / 1000;

/** SVG arc (endpoint form) → cubic segments [c1x, c1y, c2x, c2y, x, y]. */
function arcToCubics(x1, y1, rx, ry, phi, large, sweep, x2, y2) {
  if (!rx || !ry) return [[x1, y1, x2, y2, x2, y2]];
  const s = Math.sin((phi * Math.PI) / 180),
    c = Math.cos((phi * Math.PI) / 180);
  const dx = (x1 - x2) / 2,
    dy = (y1 - y2) / 2;
  const x1p = c * dx + s * dy,
    y1p = -s * dx + c * dy;
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lam > 1) {
    rx *= Math.sqrt(lam);
    ry *= Math.sqrt(lam);
  }
  const sign = large == sweep ? -1 : 1;
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const co = sign * Math.sqrt(Math.max(0, num / (rx * rx * y1p * y1p + ry * ry * x1p * x1p)));
  const cxp = (co * rx * y1p) / ry,
    cyp = (-co * ry * x1p) / rx;
  const cx = c * cxp - s * cyp + (x1 + x2) / 2,
    cy = s * cxp + c * cyp + (y1 + y2) / 2;
  const ang = (ux, uy, vx, vy) => {
    const a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    return a;
  };
  const t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!sweep && dt > 0) dt -= 2 * Math.PI;
  if (sweep && dt < 0) dt += 2 * Math.PI;
  const n = Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-9) || 1;
  const d = dt / n,
    k = (4 / 3) * Math.tan(d / 4);
  const pt = (t) => [
    cx + rx * Math.cos(t) * c - ry * Math.sin(t) * s,
    cy + rx * Math.cos(t) * s + ry * Math.sin(t) * c,
  ];
  const der = (t) => [-rx * Math.sin(t) * c - ry * Math.cos(t) * s, -rx * Math.sin(t) * s + ry * Math.cos(t) * c];
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = t1 + i * d,
      b = a + d;
    const [ax, ay] = pt(a),
      [bx, by] = pt(b),
      [dax, day] = der(a),
      [dbx, dby] = der(b);
    out.push([ax + k * dax, ay + k * day, bx - k * dbx, by - k * dby, bx, by]);
  }
  out[out.length - 1][4] = x2;
  out[out.length - 1][5] = y2;
  return out;
}

/** SVG path data → subpaths of cubic segments. */
function parsePath(d) {
  const toks = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi) ?? [];
  const subs = [];
  let i = 0,
    cmd = '',
    x = 0,
    y = 0,
    sx = 0,
    sy = 0,
    /** @type {{ x: number, y: number, segs: any[], closed: boolean } | null} */
    cur = null,
    lc = null,
    lq = null;
  const n = () => +toks[i++];
  const flag = () => {
    // arc flags can be packed ("01")
    const t = toks[i];
    if (t.length > 1 && /^[01]/.test(t) && !t.includes('.')) {
      toks[i] = t.slice(1);
      return +t[0];
    }
    i++;
    return +t;
  };
  const start = (px, py) => {
    cur = { x: px, y: py, segs: [], closed: false };
    subs.push(cur);
  };
  const seg = (s) => {
    if (!cur) start(x, y);
    cur.segs.push(s);
    x = s[4];
    y = s[5];
  };
  while (i < toks.length) {
    if (/[a-z]/i.test(toks[i])) cmd = toks[i++];
    const rel = cmd == cmd.toLowerCase() && cmd != 'z' ? 1 : 0;
    const ox = rel ? x : 0,
      oy = rel ? y : 0;
    switch (cmd.toUpperCase()) {
      case 'M': {
        x = n() + ox;
        y = n() + oy;
        sx = x;
        sy = y;
        start(x, y);
        cmd = rel ? 'l' : 'L';
        lc = lq = null;
        break;
      }
      case 'L': {
        const px = n() + ox,
          py = n() + oy;
        seg([x, y, px, py, px, py]);
        lc = lq = null;
        break;
      }
      case 'H': {
        const px = n() + (rel ? x : 0);
        seg([x, y, px, y, px, y]);
        lc = lq = null;
        break;
      }
      case 'V': {
        const py = n() + (rel ? y : 0);
        seg([x, y, x, py, x, py]);
        lc = lq = null;
        break;
      }
      case 'C': {
        const s = [n() + ox, n() + oy, n() + ox, n() + oy, n() + ox, n() + oy];
        seg(s);
        lc = [s[2], s[3]];
        lq = null;
        break;
      }
      case 'S': {
        const c1 = lc ? [2 * x - lc[0], 2 * y - lc[1]] : [x, y];
        const s = [c1[0], c1[1], n() + ox, n() + oy, n() + ox, n() + oy];
        seg(s);
        lc = [s[2], s[3]];
        lq = null;
        break;
      }
      case 'Q': {
        const qx = n() + ox,
          qy = n() + oy,
          px = n() + ox,
          py = n() + oy;
        seg([
          x + (2 / 3) * (qx - x),
          y + (2 / 3) * (qy - y),
          px + (2 / 3) * (qx - px),
          py + (2 / 3) * (qy - py),
          px,
          py,
        ]);
        lq = [qx, qy];
        lc = null;
        break;
      }
      case 'T': {
        const qx = lq ? 2 * x - lq[0] : x,
          qy = lq ? 2 * y - lq[1] : y,
          px = n() + ox,
          py = n() + oy;
        seg([
          x + (2 / 3) * (qx - x),
          y + (2 / 3) * (qy - y),
          px + (2 / 3) * (qx - px),
          py + (2 / 3) * (qy - py),
          px,
          py,
        ]);
        lq = [qx, qy];
        lc = null;
        break;
      }
      case 'A': {
        const rx = n(),
          ry = n(),
          phi = n(),
          la = flag(),
          sw = flag(),
          px = n() + ox,
          py = n() + oy;
        for (const s of arcToCubics(x, y, rx, ry, phi, la, sw, px, py)) seg(s);
        lc = lq = null;
        break;
      }
      case 'Z': {
        if (cur) {
          cur.closed = true;
        }
        x = sx;
        y = sy;
        cur = null;
        lc = lq = null;
        break;
      }
      default:
        i++;
    }
  }
  return subs;
}

/** An SVG shape element's geometry as subpaths, starting where the SVG spec starts it. */
function geometry(el) {
  const cs = getComputedStyle(el);
  const g = (attr, prop) => {
    const v = cs.getPropertyValue(prop ?? attr);
    return v && v != 'auto' ? num(v) : num(el.getAttribute(attr));
  };
  const pts = (s) =>
    (s ?? '')
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .reduce((a, v, i) => (i % 2 ? a[a.length - 1].push(v) : a.push([v]), a), []);
  const line = (x1, y1, x2, y2) => [x1, y1, x2, y2, x2, y2];
  switch (el.localName) {
    case 'path':
      return parsePath(
        cs
          .getPropertyValue('d')
          .replace(/^path\("|"\)$/g, '')
          .replace(/^none$/, '') ||
          el.getAttribute('d') ||
          '',
      );
    case 'circle':
    case 'ellipse': {
      const cx = g('cx'),
        cy = g('cy');
      const rx = el.localName == 'circle' ? g('r') : g('rx'),
        ry = el.localName == 'circle' ? g('r') : g('ry');
      const kx = rx * KAPPA,
        ky = ry * KAPPA;
      // From the rightmost point, clockwise (SVG 2 spec)
      return [
        {
          x: cx + rx,
          y: cy,
          closed: true,
          segs: [
            [cx + rx, cy + ky, cx + kx, cy + ry, cx, cy + ry],
            [cx - kx, cy + ry, cx - rx, cy + ky, cx - rx, cy],
            [cx - rx, cy - ky, cx - kx, cy - ry, cx, cy - ry],
            [cx + kx, cy - ry, cx + rx, cy - ky, cx + rx, cy],
          ],
        },
      ];
    }
    case 'rect': {
      const x = g('x'),
        y = g('y'),
        w = g('width'),
        h = g('height');
      let rx = g('rx'),
        ry = g('ry');
      // rx/ry default to each other ("auto"): read the computed value, not a property that may not exist
      if (!el.hasAttribute('ry') && cs.getPropertyValue('ry') == 'auto') ry = rx;
      if (!el.hasAttribute('rx') && cs.getPropertyValue('rx') == 'auto') rx = ry;
      rx = Math.min(rx, w / 2);
      ry = Math.min(ry, h / 2);
      if (!rx || !ry)
        return [
          {
            x,
            y,
            closed: true,
            segs: [
              line(x, y, x + w, y),
              line(x + w, y, x + w, y + h),
              line(x + w, y + h, x, y + h),
              line(x, y + h, x, y),
            ],
          },
        ];
      const kx = rx * KAPPA,
        ky = ry * KAPPA;
      return [
        {
          x: x + rx,
          y,
          closed: true,
          segs: [
            line(x + rx, y, x + w - rx, y),
            [x + w - rx + kx, y, x + w, y + ry - ky, x + w, y + ry],
            line(x + w, y + ry, x + w, y + h - ry),
            [x + w, y + h - ry + ky, x + w - rx + kx, y + h, x + w - rx, y + h],
            line(x + w - rx, y + h, x + rx, y + h),
            [x + rx - kx, y + h, x, y + h - ry + ky, x, y + h - ry],
            line(x, y + h - ry, x, y + ry),
            [x, y + ry - ky, x + rx - kx, y, x + rx, y],
          ],
        },
      ];
    }
    case 'line':
      return [{ x: g('x1'), y: g('y1'), closed: false, segs: [line(g('x1'), g('y1'), g('x2'), g('y2'))] }];
    case 'polyline':
    case 'polygon': {
      const p = pts(el.getAttribute('points'));
      return p.length
        ? [
            {
              x: p[0][0],
              y: p[0][1],
              closed: el.localName == 'polygon',
              segs: p.slice(1).map((q, i) => line(p[i][0], p[i][1], q[0], q[1])),
            },
          ]
        : [];
    }
  }
  return [];
}

/** Subpath → Lottie bezier {i, o, v, c}, optionally transformed by a matrix. */
function bezier(sub, m) {
  const tx = m ? (x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f] : (x, y) => [x, y];
  const v = [tx(sub.x, sub.y)],
    i = [[0, 0]],
    o = [];
  const segs = sub.segs;
  const last = segs[segs.length - 1];
  const wraps = sub.closed && last && Math.hypot(last[4] - sub.x, last[5] - sub.y) < 1e-6;
  for (let k = 0; k < segs.length; k++) {
    const [c1x, c1y, c2x, c2y, x, y] = segs[k];
    const p0 = v[v.length - 1],
      c1 = tx(c1x, c1y),
      c2 = tx(c2x, c2y),
      p = tx(x, y);
    o.push([c1[0] - p0[0], c1[1] - p0[1]]);
    if (wraps && k == segs.length - 1) {
      i[0] = [c2[0] - v[0][0], c2[1] - v[0][1]];
      break;
    }
    v.push(p);
    i.push([c2[0] - p[0], c2[1] - p[1]]);
  }
  if (o.length < v.length) o.push([0, 0]);
  const rd = (a) => a.map((q) => [r3(q[0]), r3(q[1])]);
  return { i: rd(i), o: rd(o), v: rd(v), c: !!sub.closed };
}

/** stroke-dasharray/offset → the one visible stretch as a trim [start%, end%], or null for "no dash". */
function trimOf(el, cs) {
  const arr = cs.strokeDasharray;
  if (!arr || arr == 'none') return null;
  let a = arr.split(/[\s,]+/).map(num);
  if (a.length % 2) a = a.concat(a);
  const P = a.reduce((x, y) => x + y, 0);
  if (!P) return null;
  const L = el.hasAttribute('pathLength') ? +el.getAttribute('pathLength') : (el.getTotalLength?.() ?? 0);
  if (!L) return null;
  const off = num(cs.strokeDashoffset);
  let pos = (((-off % P) + P) % P) - P;
  const vis = [];
  while (pos < L) {
    for (let k = 0; k < a.length && pos < L; k++) {
      if (k % 2 == 0) {
        const s = Math.max(0, pos),
          e = Math.min(L, pos + a[k]);
        if (e - s > 1e-6) vis.push([s, e]);
      }
      pos += a[k];
    }
  }
  if (!vis.length) return [0, 0];
  // Adjacent stretches (touching at the path's start/end) count as one; otherwise the first wins
  return [r3((vis[0][0] / L) * 100), r3((vis[vis.length - 1][1] / L) * 100)];
}

/** rgb()/rgba() → [r, g, b] 0–1 and alpha, or null for none. */
function paint(v, opacity) {
  const m = /rgba?\(([^)]+)\)/.exec(v);
  if (!m) return null;
  const p = m[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number);
  return { c: [r3(p[0] / 255), r3(p[1] / 255), r3(p[2] / 255)], a: (p.length > 3 ? p[3] : 1) * opacity };
}

const geoCache = new WeakMap();

/** One frame: every leaf's state, in document (paint) order. */
function snapshot(copy, css) {
  const svg = copy.shadowRoot.querySelector('svg');
  const px = parseFloat(getComputedStyle(svg).width) || 24;
  const svgCs = getComputedStyle(svg);
  // user units → comp px (comp is css × css): host and svg transforms (CSS px, about their origins) × viewBox scale
  const H = cssMatrix(getComputedStyle(copy), { x: 0, y: 0 }).multiply(cssMatrix(svgCs, { x: 0, y: 0 }));
  const root = new DOMMatrix()
    .scale(css / px)
    .multiply(H)
    .multiply(new DOMMatrix().scale(px / 24));
  const leaves = [];
  const walk = (node, m, op, shown) => {
    for (const el of node.children) {
      const cs = getComputedStyle(el);
      const visible = shown && cs.display != 'none' && cs.visibility != 'hidden';
      const bb = el.getBBox?.() ?? { x: 0, y: 0, width: 0, height: 0 };
      const mm = m.multiply(cssMatrix(cs, cs.transformBox == 'fill-box' ? bb : { x: 0, y: 0 }));
      const o = op * num(cs.opacity === '' ? '1' : cs.opacity);
      if (LEAVES.has(el.localName)) {
        const clip = cs.clipPath && cs.clipPath != 'none' ? clipShape(cs.clipPath, bb) : null;
        // Geometry is read here, while the copy is in the document: computed styles (rx/ry "auto",
        // the CSS d property) are empty once it's removed
        if (!geoCache.has(el)) geoCache.set(el, geometry(el));
        leaves.push({
          el,
          geo: geoCache.get(el),
          m: mm,
          op: visible ? o : 0,
          fill: paint(cs.fill, num(cs.fillOpacity)),
          stroke: paint(cs.stroke, num(cs.strokeOpacity)),
          sw: num(cs.strokeWidth),
          cap: cs.strokeLinecap,
          join: cs.strokeLinejoin,
          rule: cs.fillRule,
          trim: trimOf(el, cs),
          clip,
        });
      } else walk(el, mm, o, visible);
    }
  };
  walk(svg, root, 1, true);
  const sh =
    svgCs.filter != 'none' &&
    /drop-shadow\((rgba?\([^)]*\)|#[0-9a-f]+|\w+)\s+(-?[\d.]+)px\s+(-?[\d.]+)px/i.exec(svgCs.filter);
  // CSS applies the filter before the element's transforms, so the offset turns with them (Ink's tilt)
  const ox = num(sh?.[2]),
    oy = num(sh?.[3]);
  const shadow = sh
    ? {
        color: paint(sh[1], 1) ?? { c: [0, 0, 0], a: 1 },
        dx: ((H.a * ox + H.c * oy) * css) / px,
        dy: ((H.b * ox + H.d * oy) * css) / px,
      }
    : null;
  return { leaves, shadow };
}

/**
 * A Lottie property from per-frame values: static if constant, otherwise linear keyframes
 * where it changes. Numeric values moving at a steady rate (a spin) keep only the ends of
 * the run, since linear interpolation between them gives the same frames.
 */
function prop(values, eq = (a, b) => JSON.stringify(a) == JSON.stringify(b)) {
  if (values.every((v) => eq(v, values[0]))) return { a: 0, k: values[0] };
  const k = [];
  const box = (v) => (Array.isArray(v) || typeof v == 'object' ? (Array.isArray(v) ? v : [v]) : [v]);
  const nums = (v) =>
    typeof v == 'number' ? [v] : Array.isArray(v) && v.every((x) => typeof x == 'number') ? v : null;
  const steady = (t) => {
    const [a, b, c] = [values[t - 1], values[t], values[t + 1]].map(nums);
    return a && b && c && b.every((x, j) => Math.abs(x - a[j] - (c[j] - x)) < 2.5e-3); // values are rounded to 0.001
  };
  for (let t = 0; t < values.length; t++) {
    const keep =
      t == 0 ||
      t == values.length - 1 ||
      ((!eq(values[t], values[t - 1]) || !eq(values[t], values[t + 1])) && !steady(t));
    // Linear easing as plain numbers: they apply to every dimension in all players
    if (keep) k.push({ t, s: box(values[t]), i: { x: 1, y: 1 }, o: { x: 0, y: 0 } });
  }
  delete k[k.length - 1].i;
  delete k[k.length - 1].o;
  return { a: 1, k };
}

/** Matrix → Lottie transform parts, or null if it skews (then geometry is baked instead). */
function decompose(m) {
  const sx = Math.hypot(m.a, m.b);
  if (!sx) return { p: [m.e, m.f], r: 0, s: [0, 0] };
  const det = m.a * m.d - m.b * m.c;
  if (Math.abs(m.a * m.c + m.b * m.d) > 1e-6 * Math.max(1, sx * sx)) return null; // skew
  return { p: [r3(m.e), r3(m.f)], r: (Math.atan2(m.b, m.a) * 180) / Math.PI, s: [r3(sx * 100), r3((det / sx) * 100)] };
}

const opt = (o, defaults) => ({ hold: 700, pause: 600, fps: 30, reduced: false, ...defaults, ...o });

/**
 * Lottie (Bodymovin) JSON of the icon's motion, for lottie-ios, lottie-android,
 * lottie-react-native, Flutter's lottie and lottie-web. Same sequence as the other
 * animated formats (rest → on → hold → back → pause; spinner: one cycle), with
 * markers "rest", "on" and "off" so an app can play just the half it needs, e.g.
 * `animationView.play(fromMarker: "on", toMarker: "off")` when the user likes a post.
 * Vector: scales to any size. The Ink theme's drop shadow becomes an offset copy.
 * @param {HTMLElement} el
 * @param {{ size?: number, fps?: number, reduced?: boolean, hold?: number, pause?: number }} [opts]
 * @returns {Promise<object>}  the Lottie JSON (JSON.stringify it to save)
 */
export async function toLottie(el, opts = {}) {
  const o = opt(opts);
  let comp = 24;
  const { frames, marks } = await timeline(el, o, (copy, css) => {
    comp = css;
    return snapshot(copy, css);
  });
  const N = frames.length;
  const first = frames[0];
  const layers = [];
  const shapeLayer = (idx, name, leafAt, shadow) => {
    const leaf0 = leafAt(0);
    const geo = leaf0.geo;
    const ms = frames.map((f, t) => leafAt(t).m);
    const parts = ms.map(decompose);
    // Anchor at the shape's center, so rotating or scaling about it leaves the position still
    const pts = geo.flatMap((sub) => [[sub.x, sub.y], ...sub.segs.map((g) => [g[4], g[5]])]);
    const mid = (j) => r3((Math.min(...pts.map((q) => q[j])) + Math.max(...pts.map((q) => q[j]))) / 2);
    const anchor = pts.length ? [mid(0), mid(1)] : [0, 0];
    const at = (m) => [r3(m.a * anchor[0] + m.c * anchor[1] + m.e), r3(m.b * anchor[0] + m.d * anchor[1] + m.f)];
    // Bake the transform into the vertices when it skews, and for masked layers: lottie-ios doesn't
    // move a mask with an animated layer transform (Skottie and lottie-web do), so masked shapes
    // keep shape and mask in the same (composition) space for every player
    const masked = frames.some((_, t) => leafAt(t).clip);
    const baked = masked || parts.some((p) => !p);
    const shift = shadow ? (t) => frames[t].shadow : () => null;
    // Unwrap rotation so it doesn't jump at ±180°
    if (!baked)
      for (let t = 1; t < N; t++) {
        while (parts[t].r - parts[t - 1].r > 180) parts[t].r -= 360;
        while (parts[t].r - parts[t - 1].r < -180) parts[t].r += 360;
      }
    const ks = baked
      ? {
          o: prop(frames.map((_, t) => r3(leafAt(t).op * 100))),
          r: { a: 0, k: 0 },
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
        }
      : {
          o: prop(frames.map((_, t) => r3(leafAt(t).op * 100))),
          r: prop(parts.map((p) => r3(p.r))),
          p: prop(
            ms.map((m, t) => {
              const p = at(m),
                s = shift(t);
              return s ? [r3(p[0] + s.dx), r3(p[1] + s.dy)] : p;
            }),
          ),
          a: { a: 0, k: anchor },
          s: prop(parts.map((p) => p.s)),
        };
    // Baked: transform (and shadow offset) applied to the vertices each frame
    const bakedM = (t) => {
      const s = shift(t);
      return s ? new DOMMatrix().translate(s.dx, s.dy).multiply(ms[t]) : ms[t];
    };
    const scaleW = (t) => (baked ? Math.sqrt(Math.abs(ms[t].a * ms[t].d - ms[t].b * ms[t].c)) : 1);
    const items = geo.map((sub, k) => ({
      ty: 'sh',
      nm: `path ${k + 1}`,
      ks: baked ? prop(frames.map((_, t) => bezier(sub, bakedM(t)))) : { a: 0, k: bezier(sub) },
    }));
    if (frames.some((_, t) => leafAt(t).trim)) {
      const tr = frames.map((_, t) => leafAt(t).trim ?? [0, 100]);
      items.push({
        ty: 'tm',
        nm: 'dash',
        s: prop(tr.map((x) => x[0])),
        e: prop(tr.map((x) => x[1])),
        o: { a: 0, k: 0 },
        m: 2,
      });
    }
    const col = (p) => (shadow ? frames[0].shadow.color : p);
    if (frames.some((_, t) => leafAt(t).stroke)) {
      items.push({
        ty: 'st',
        nm: 'stroke',
        c: prop(frames.map((_, t) => [...(col(leafAt(t).stroke) ?? { c: [0, 0, 0] }).c, 1])),
        // A fully trimmed-away stroke is also made transparent: lottie-ios's Core Animation renderer
        // still draws the round caps of a zero-length trim
        o: prop(
          frames.map((_, t) => {
            const l = leafAt(t);
            const gone = l.trim && l.trim[0] == l.trim[1];
            return r3((l.stroke && !gone ? col(l.stroke).a : 0) * 100);
          }),
        ),
        w: prop(frames.map((_, t) => r3(leafAt(t).sw * scaleW(t)))),
        lc: { butt: 1, round: 2, square: 3 }[leaf0.cap] ?? 1,
        lj: { miter: 1, round: 2, bevel: 3 }[leaf0.join] ?? 1,
        ml: 4,
      });
    }
    if (frames.some((_, t) => leafAt(t).fill)) {
      items.push({
        ty: 'fl',
        nm: 'fill',
        c: prop(frames.map((_, t) => [...(col(leafAt(t).fill) ?? { c: [0, 0, 0] }).c, 1])),
        o: prop(frames.map((_, t) => r3((leafAt(t).fill ? col(leafAt(t).fill).a : 0) * 100))),
        r: leaf0.rule == 'evenodd' ? 2 : 1,
      });
    }
    items.push({
      ty: 'tr',
      p: { a: 0, k: [0, 0] },
      a: { a: 0, k: [0, 0] },
      s: { a: 0, k: [100, 100] },
      r: { a: 0, k: 0 },
      o: { a: 0, k: 100 },
      sk: { a: 0, k: 0 },
      sa: { a: 0, k: 0 },
    });
    const layer = {
      ddd: 0,
      ind: idx,
      ty: 4,
      nm: name,
      sr: 1,
      ks,
      ao: 0,
      shapes: [{ ty: 'gr', nm: name, it: items }],
      ip: 0,
      op: N,
      st: 0,
      bm: 0,
    };
    // clip-path → mask, in the same local space as the geometry
    if (masked) {
      const big = {
        x: -1e4,
        y: -1e4,
        segs: [
          [-1e4, -1e4, 1e4, -1e4, 1e4, -1e4],
          [1e4, -1e4, 1e4, 1e4, 1e4, 1e4],
          [1e4, 1e4, -1e4, 1e4, -1e4, 1e4],
        ],
        closed: true,
      };
      const maskAt = (t) => {
        const c = leafAt(t).clip;
        let sub = big;
        if (c && c[0] == 'rect') {
          const { x, y, width: w, height: h } = Object.fromEntries(Object.entries(c[1]).map(([k, v]) => [k, +v]));
          sub = {
            x,
            y,
            closed: true,
            segs: [
              [x, y, x + w, y, x + w, y],
              [x + w, y, x + w, y + h, x + w, y + h],
              [x + w, y + h, x, y + h, x, y + h],
              [x, y + h, x, y, x, y],
            ],
          };
        } else if (c && c[0] == 'polygon') {
          const p = c[1].points.split(' ').map((q) => q.split(',').map(Number));
          sub = {
            x: p[0][0],
            y: p[0][1],
            closed: true,
            segs: p
              .slice(1)
              .concat([p[0]])
              .map((q, i) => [p[i][0], p[i][1], q[0], q[1], q[0], q[1]]),
          };
        }
        return bezier(sub, baked ? bakedM(t) : null);
      };
      layer.hasMask = true;
      layer.masksProperties = [
        {
          inv: false,
          mode: 'a',
          nm: 'clip',
          pt: prop(frames.map((_, t) => maskAt(t))),
          o: { a: 0, k: 100 },
          x: { a: 0, k: 0 },
        },
      ];
    }
    return layer;
  };

  // Lottie draws the first layer on top: reverse paint order. Shadow copies go underneath everything.
  // Shapes that never paint (the fill layer, empty unless a style fills it) are left out
  const count = first.leaves.length;
  const paints = (i) => frames.some((f) => f.leaves[i].fill || f.leaves[i].stroke);
  for (let i = count - 1; i >= 0; i--)
    if (paints(i))
      layers.push(
        shapeLayer(layers.length + 1, `${el.localName.slice(4)} ${i + 1}`, (t) => frames[t].leaves[i], false),
      );
  if (first.shadow)
    for (let i = count - 1; i >= 0; i--)
      if (paints(i)) layers.push(shapeLayer(layers.length + 1, `shadow ${i + 1}`, (t) => frames[t].leaves[i], true));

  const markers = marks
    ? [
        { tm: marks.rest, cm: 'rest', dr: marks.on - marks.rest },
        { tm: marks.on, cm: 'on', dr: marks.off - marks.on },
        { tm: marks.off, cm: 'off', dr: marks.end - marks.off },
      ]
    : [];
  return {
    v: '5.7.4',
    fr: o.fps,
    ip: 0,
    op: N,
    w: comp,
    h: comp,
    nm: el.localName + (o.reduced ? ' (reduced motion)' : ''),
    ddd: 0,
    assets: [],
    layers,
    markers,
  };
}
