/**
 * How the icon is driven.
 * - "click": a real <button> the user toggles (the default for interactive icons)
 * - "manual": presentational; your code sets `active` (status icons announce changes)
 * - "hover" | "in-view" | "loop": presentational playback, driven by the optional
 *   `ani-icons/playback` module (import it once). Spinner and progress ignore these.
 */
export type AniTrigger = 'click' | 'manual' | 'hover' | 'in-view' | 'loop';

/** Shared API of every <ani-*> element. Attributes mirror these properties. */
export declare class AnimatedIcon extends HTMLElement {
  static svg: string;
  static styles: string;
  static defaultLabel: string;
  static defaultTrigger: 'click' | 'manual';
  /** null = action button with no pressed/expanded state. */
  static stateAttr: 'aria-pressed' | 'aria-expanded' | null;
  static role: 'img' | 'status' | 'alert';
  /** Role "status" only: keep the live region empty until `active`. */
  static announceWhenActive?: boolean;
  /** Every click means "on" (an action like copy) instead of flipping. */
  static momentary?: boolean;
  /** Clicks fire `ani-toggle` but leave `active` unchanged (the app owns it). */
  static action?: boolean;
  /** Pressed / expanded / "on" state. */
  active: boolean;
  disabled: boolean;
  /** See {@link AniTrigger}. "hover", "in-view" and "loop" need `import 'ani-icons/playback'`. */
  trigger: AniTrigger;
  /** Accessible name. `""` makes a non-interactive icon decorative. */
  label: string;
  /** Number (px) or any CSS length. `null` falls back to --ani-size. */
  size: string | null;
  /** Any CSS color. `null` falls back to --ani-color / currentColor. */
  color: string | null;
  /** Speed multiplier as a string, e.g. "2" = twice as fast. */
  speed: string | null;
  /** Flip `active` (no-op when disabled). Returns the new state. */
  toggle(force?: boolean): boolean;
}

export declare class AniSpinner extends AnimatedIcon {}
export declare class AniHeart extends AnimatedIcon {}
export declare class AniMenu extends AnimatedIcon {}
export declare class AniBell extends AnimatedIcon {}
export declare class AniCheck extends AnimatedIcon {}
/** `active` = playing. Set the pause label with the `active-label` attribute (no JS property). */
export declare class AniPlay extends AnimatedIcon {}
/** `active` = expanded. Resting direction via the `direction` attribute ("down" | "right"). */
export declare class AniChevron extends AnimatedIcon {}
/** `active` = showing "copied"; reverts itself after the `duration` attribute (ms). Attributes: `active-label`, `duration`. */
export declare class AniCopy extends AnimatedIcon {}
/** `active` = showing the error; announced assertively (role="alert") when it turns on. */
export declare class AniAlert extends AnimatedIcon {}
/** Delete button. Clicks fire `ani-toggle` and leave `active` alone; `active` holds the lid open. */
export declare class AniTrash extends AnimatedIcon {}
/** Download button. Clicks fire `ani-toggle` and change nothing; `active` = downloading, `done` attribute = finished. */
export declare class AniDownload extends AnimatedIcon {}
/** Refresh / sync button. Clicks fire `ani-toggle` and change nothing; `active` = syncing (continuous spin). */
export declare class AniRefresh extends AnimatedIcon {}
/** Save / bookmark toggle (aria-pressed). `active` = saved. */
export declare class AniBookmark extends AnimatedIcon {}
/** Send button. Clicks fire `ani-toggle` and change nothing; `active` = sending (flight loop). */
export declare class AniSend extends AnimatedIcon {}
/** Back arrow button (flips in RTL). Clicks fire `ani-toggle`; nudge from outside with `--ani-nudge: 1`. */
export declare class AniBack extends AnimatedIcon {}
/** Search button that morphs to × (aria-expanded). `active` = search open. */
export declare class AniSearch extends AnimatedIcon {}
/** Show/hide password toggle (aria-pressed). `active` = password visible. */
export declare class AniEye extends AnimatedIcon {}
/** Determinate progress ring (role="progressbar"). Out of `max` (attribute, default 100). */
export declare class AniProgress extends AnimatedIcon {
  /** Current progress, 0 to `max`; clamped. */
  value: number;
}

export declare const define: (tag: string, ctor: CustomElementConstructor) => void;
export declare const reduced: (rules: (host: string) => string) => string;

export type AniToggleEvent = CustomEvent<{ active: boolean }>;

declare global {
  interface HTMLElementTagNameMap {
    'ani-spinner': AniSpinner;
    'ani-heart': AniHeart;
    'ani-menu': AniMenu;
    'ani-bell': AniBell;
    'ani-check': AniCheck;
    'ani-play': AniPlay;
    'ani-chevron': AniChevron;
    'ani-copy': AniCopy;
    'ani-alert': AniAlert;
    'ani-trash': AniTrash;
    'ani-download': AniDownload;
    'ani-refresh': AniRefresh;
    'ani-bookmark': AniBookmark;
    'ani-send': AniSend;
    'ani-back': AniBack;
    'ani-search': AniSearch;
    'ani-eye': AniEye;
    'ani-progress': AniProgress;
  }
  interface HTMLElementEventMap {
    'ani-toggle': AniToggleEvent;
  }
}
