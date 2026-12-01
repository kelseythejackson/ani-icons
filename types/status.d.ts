/**
 * Typings for `import 'ani-icons/status'`: async states for the action icons
 * (cart, comment, copy, download, link, location, refresh, rocket, send, share, sparkle, trash, upload).
 */
import type {} from './index';

/** pending → success or error. `null` = at rest. */
export type AniStatus = 'pending' | 'success' | 'error';

export interface AniTrackOptions {
  /** Announced while pending (default per icon, e.g. "Sending…"). */
  pending?: string;
  /** Announced on success (e.g. "Sent"). Copy announces "Copied" itself. */
  success?: string;
  /** Announced assertively on error (e.g. "Couldn't send"). */
  error?: string;
  /** ms before returning to rest after success or error. Default 2000; `false` stays. */
  reset?: number | false;
}

declare module './index' {
  interface AnimatedIcon {
    /** The async state, reflected to the `status` attribute. Action icons only. */
    status: AniStatus | null;
    /**
     * Shows `work`'s progress: pending now, then success or error, then back to rest.
     * Returns the same promise, so `await el.track(fetch(url))` gives you the response.
     * Clicks are ignored while pending. A newer call takes over from an older one.
     * @param work  a promise, or a function to call (a synchronous throw counts as an error)
     */
    track<T>(work: Promise<T> | (() => T | Promise<T>), opts?: AniTrackOptions): Promise<Awaited<T>>;
  }
}
