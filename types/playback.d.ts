/**
 * Typings for `import 'ani-icons/playback'`: adds play() to every icon and the
 * trigger="hover" | "in-view" | "loop" modes (see AniTrigger).
 */
import type {} from './index.js';

declare module './index.js' {
  interface AnimatedIcon {
    /**
     * Plays the icon's motion once: to its "on" state, a short hold, and back to rest.
     * Resolves when it's back at rest; calls during a run share it. No-op (resolves
     * immediately) on trigger="click" controls and on spinner / progress.
     */
    play(): Promise<void>;
  }
}
