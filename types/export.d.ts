/**
 * ani-icons/export: a live icon as static or animated files, in its current look
 * (size, color, theme, text direction). Browser only.
 */

/**
 * Standalone SVG markup using plain presentation attributes (no CSS), so it works in
 * <img>, email-safe pipelines, design tools and slides.
 * @param el    an upgraded `<ani-*>` element
 * @param opts  `size`: width/height of the SVG in px (default: the icon's rendered size)
 */
export function toSVG(el: HTMLElement, opts?: { size?: number }): string;

/**
 * PNG of the icon's current state.
 * @param opts  `size` in CSS px (default: rendered size); `scale`: pixel density (default 2)
 */
export function toPNG(el: HTMLElement, opts?: { size?: number; scale?: number }): Promise<Blob>;

/** Options for animated exports. */
export interface AniFrameOptions {
  /** Icon size in CSS px. Default: the icon's rendered size. */
  size?: number;
  /** Pixel density. Default 1 (`toFrames`, `toGIF`, `toAPNG`, `toWebP` all accept it). */
  scale?: number;
  /** Frames per second. Default 30 (25 for GIF, whose delays are in 1/100 s). */
  fps?: number;
  /** Export the reduced-motion version. Default false. */
  reduced?: boolean;
  /** Solid color behind the icon; `null` = transparent. Default: transparent (GIF: `#ffffff`). */
  background?: string | null;
  /** ms held on the "on" state before going back to rest. Default 700 (divided by `speed`). */
  hold?: number;
  /** ms at rest before the loop repeats. Default 600 (divided by `speed`). */
  pause?: number;
  /** Icons hidden at rest (check, alert) start on their shown state, for first-frame-only viewers. Default true. */
  startShown?: boolean;
}

/**
 * The icon's motion as evenly spaced frames (one per 1000/fps ms): rest → on → hold →
 * back → pause; one cycle for icons that repeat (spinner); icons hidden at rest
 * (check, alert) start on their shown state.
 */
export function toFrames(
  el: HTMLElement,
  opts?: AniFrameOptions,
): Promise<{ width: number; height: number; fps: number; frames: ImageData[] }>;

/** Animated GIF, looping. On white by default (GIF transparency is on/off only); `background: null` for transparent. */
export function toGIF(el: HTMLElement, opts?: AniFrameOptions): Promise<Blob>;

/** Animated PNG, full transparency, looping. Lossless when the animation has ≤ 256 colors (flat icons usually do). */
export function toAPNG(el: HTMLElement, opts?: AniFrameOptions): Promise<Blob>;

/**
 * Animated WebP, full transparency, looping. Needs a browser that encodes WebP
 * (Chrome, Edge, Firefox); throws in Safari.
 * @param opts  `quality`: 0–1, default 0.9
 */
export function toWebP(el: HTMLElement, opts?: AniFrameOptions & { quality?: number }): Promise<Blob>;

/** A Lottie (Bodymovin) animation, as JSON-ready data. `JSON.stringify` it to save. */
export interface AniLottie {
  v: string;
  fr: number;
  ip: number;
  op: number;
  w: number;
  h: number;
  nm: string;
  layers: unknown[];
  /** "rest", "on", "off" (none for the always-moving spinner). */
  markers: { tm: number; cm: 'rest' | 'on' | 'off'; dr: number }[];
  [key: string]: unknown;
}

/**
 * Lottie JSON of the icon's motion, for lottie-ios, lottie-android, React Native,
 * Flutter and lottie-web. Vector (scales to any size), with "rest" / "on" / "off"
 * markers so an app can play just the half it needs. Natural order: rest first.
 * Uses shape layers, transforms, trim paths and masks only (supported by all
 * Lottie players). The Ink theme's drop shadow becomes an offset copy.
 * @param opts  `size`: composition size in px (default: rendered size); `fps`, `reduced`, `hold`, `pause` as for the other animated formats
 */
export function toLottie(
  el: HTMLElement,
  opts?: { size?: number; fps?: number; reduced?: boolean; hold?: number; pause?: number },
): Promise<AniLottie>;
