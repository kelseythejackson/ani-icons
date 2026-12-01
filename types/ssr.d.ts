/**
 * ani-icons/ssr: server rendering with declarative shadow DOM. Runs anywhere
 * (Node, Deno, Bun, edge workers); no DOM needed. The client reuses the
 * rendered DOM when its modules load, so nothing moves or replays.
 */

/** Attribute values as you'd write them in HTML: `true` = present, `false`/`null`/`undefined` = absent. */
export type AniSsrAttrs = Record<string, string | number | boolean | null | undefined>;

/**
 * One icon as HTML, with its shadow root inline.
 * @param name  "heart" or "ani-heart"
 * @example renderIcon('heart', { size: 32, label: 'Like post' })
 */
export function renderIcon(name: string, attrs?: AniSsrAttrs): string;

/**
 * Adds a declarative shadow root to every known `<ani-*>` element in an HTML
 * string (e.g. a whole rendered page). Elements that already have one are left
 * alone; your attributes are kept as written.
 */
export function injectShadowRoots(html: string): string;

/** Every tag the renderer knows, e.g. "ani-heart". */
export const tags: readonly string[];
