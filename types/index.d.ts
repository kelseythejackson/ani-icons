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
  /** Overrides the OS reduced-motion setting for this instance. `null` follows the OS. */
  motion: 'reduce' | 'full' | null;
  /** With trigger "hover": a CSS selector; the closest matching ancestor drives the hover. */
  target: string | null;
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
/** Upload button. Clicks fire `ani-toggle` and change nothing; `active` = uploading, `done` attribute = finished. */
export declare class AniUpload extends AnimatedIcon {}
/** Share button. Clicks fire `ani-toggle` and change nothing; `active` = sharing (links draw out on a loop). */
export declare class AniShare extends AnimatedIcon {}
/** Undo button (flips in RTL). Clicks fire `ani-toggle`; swing from outside with `--ani-nudge: 1`. */
export declare class AniUndo extends AnimatedIcon {}
/** Pin toggle (aria-pressed). `active` = pinned. */
export declare class AniPin extends AnimatedIcon {}
/** Lock toggle (aria-pressed). `active` = locked. */
export declare class AniLock extends AnimatedIcon {}
/** Filter toggle (aria-pressed). `active` = filters on. */
export declare class AniFilter extends AnimatedIcon {}
/** Light / dark theme toggle (aria-pressed). `active` = dark. */
export declare class AniTheme extends AnimatedIcon {}
/** Favorite / star toggle (aria-pressed). `active` = starred. */
export declare class AniStar extends AnimatedIcon {}
/** Add button that turns into × (aria-expanded). `active` = open. */
export declare class AniPlus extends AnimatedIcon {}
/** Mute toggle (aria-pressed). `active` = muted. */
export declare class AniVolume extends AnimatedIcon {}
/** Settings gear button. Clicks fire `ani-toggle` and change nothing; `active` = working (slow spin). */
export declare class AniSettings extends AnimatedIcon {}
/** Edit button. Clicks fire `ani-toggle`; draw the stroke from outside with `--ani-nudge: 1`. */
export declare class AniEdit extends AnimatedIcon {}
/** External link / new tab button. Clicks fire `ani-toggle`; lift the arrow from outside with `--ani-nudge: 1` (e.g. inside a link). */
export declare class AniExternal extends AnimatedIcon {}
/** Sign-out button (flips in RTL). Clicks fire `ani-toggle`; slide the arrow from outside with `--ani-nudge: 1`. */
export declare class AniLogout extends AnimatedIcon {}
/** Add-to-cart button. Clicks fire `ani-toggle` and change nothing; `active` = adding (item drops in on a loop). */
export declare class AniCart extends AnimatedIcon {}
/** Full screen toggle (aria-pressed). `active` = full screen. */
export declare class AniFullscreen extends AnimatedIcon {}
/** "More options" menu button (aria-expanded). `active` = open. */
export declare class AniMore extends AnimatedIcon {}
/** Microphone mute toggle (aria-pressed). `active` = muted. */
export declare class AniMic extends AnimatedIcon {}
/** Folder that opens (aria-expanded). `active` = open. */
export declare class AniFolder extends AnimatedIcon {}
/** Thumbs-up toggle (aria-pressed). `active` = on (helpful / liked). */
export declare class AniThumbs extends AnimatedIcon {}
/** Show / hide code toggle (aria-pressed). `active` = code shown. */
export declare class AniCode extends AnimatedIcon {}
/** Comment button. Clicks fire `ani-toggle` and change nothing; `active` = posting (typing dots). */
export declare class AniComment extends AnimatedIcon {}
/** Copy-link button. Clicks fire `ani-toggle` and change nothing; `active` = copying (halves snap together on a loop). */
export declare class AniLink extends AnimatedIcon {}
/** Attach-file button. Clicks fire `ani-toggle`; swing the clip from outside with `--ani-nudge: 1`. */
export declare class AniAttach extends AnimatedIcon {}
/** Close / dismiss button. Clicks fire `ani-toggle`; turn the × from outside with `--ani-nudge: 1`. */
export declare class AniClose extends AnimatedIcon {}
/** Info button for a toggletip (aria-expanded). `active` = open. */
export declare class AniInfo extends AnimatedIcon {}
/** Sort order toggle (aria-pressed). Rest = ascending, `active` = descending. */
export declare class AniSort extends AnimatedIcon {}
/** "Use my location" button. Clicks fire `ani-toggle` and change nothing; `active` = locating (bounce and pulse ring). */
export declare class AniLocation extends AnimatedIcon {}
/** Date picker button (aria-expanded). `active` = open. */
export declare class AniCalendar extends AnimatedIcon {}
/** Take-photo button. Clicks fire `ani-toggle`; zoom the lens from outside with `--ani-nudge: 1`. */
export declare class AniCamera extends AnimatedIcon {}
/** Email button. Clicks fire `ani-toggle`; open the flap from outside with `--ani-nudge: 1` (e.g. inside a mailto: link). */
export declare class AniMail extends AnimatedIcon {}
/** Show / hide sidebar toggle (aria-expanded; mirrors in RTL). `active` = open. */
export declare class AniSidebar extends AnimatedIcon {}
/** Flag toggle (aria-pressed). `active` = flagged. */
export declare class AniFlag extends AnimatedIcon {}
/** Repeat / loop toggle (aria-pressed). `active` = repeat on. */
export declare class AniRepeat extends AnimatedIcon {}
/** Wi-Fi / connection status (role="img"). `active` = connecting (arcs light in turn). */
export declare class AniWifi extends AnimatedIcon {}
/** AI / generate button. Clicks fire `ani-toggle` and change nothing; `active` = generating (twinkle loop). */
export declare class AniSparkle extends AnimatedIcon {}
/** Home button. Clicks fire `ani-toggle`; open the door from outside with `--ani-nudge: 1` (e.g. inside a nav link). */
export declare class AniHome extends AnimatedIcon {}
/** Language / region menu button (aria-expanded). `active` = open. */
export declare class AniGlobe extends AnimatedIcon {}
/** Scheduled / waiting status (role="img"). `active` = waiting (hands sweep). */
export declare class AniClock extends AnimatedIcon {}
/** Next-track / skip button. Clicks fire `ani-toggle`; nudge from outside with `--ani-nudge: 1`. */
export declare class AniSkip extends AnimatedIcon {}
/** Protection toggle (aria-pressed). `active` = protected (check shown). */
export declare class AniShield extends AnimatedIcon {}
/** Deploy / launch button. Clicks fire `ani-toggle` and change nothing; `active` = deploying (shake and flame). */
export declare class AniRocket extends AnimatedIcon {}
/** Determinate progress ring (role="progressbar"). Out of `max` (attribute, default 100). */
export declare class AniProgress extends AnimatedIcon {
  /** Current progress, 0 to `max`; clamped. */
  value: number;
}

export declare const define: (tag: string, ctor: CustomElementConstructor) => void;
export declare const reduced: (rules: (host: string) => string) => string;

/**
 * The `ani-toggle` event. Pass the icon's type to get a typed `currentTarget` where the listener
 * is on the icon itself (framework event props do this): `AniToggleEvent<AniSend>`.
 */
export type AniToggleEvent<T extends EventTarget | null = EventTarget | null> = CustomEvent<{ active: boolean }> & {
  readonly currentTarget: T;
};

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
    'ani-upload': AniUpload;
    'ani-share': AniShare;
    'ani-undo': AniUndo;
    'ani-pin': AniPin;
    'ani-lock': AniLock;
    'ani-filter': AniFilter;
    'ani-theme': AniTheme;
    'ani-star': AniStar;
    'ani-plus': AniPlus;
    'ani-volume': AniVolume;
    'ani-settings': AniSettings;
    'ani-edit': AniEdit;
    'ani-external': AniExternal;
    'ani-logout': AniLogout;
    'ani-cart': AniCart;
    'ani-fullscreen': AniFullscreen;
    'ani-more': AniMore;
    'ani-mic': AniMic;
    'ani-folder': AniFolder;
    'ani-thumbs': AniThumbs;
    'ani-code': AniCode;
    'ani-comment': AniComment;
    'ani-link': AniLink;
    'ani-attach': AniAttach;
    'ani-close': AniClose;
    'ani-info': AniInfo;
    'ani-sort': AniSort;
    'ani-location': AniLocation;
    'ani-calendar': AniCalendar;
    'ani-camera': AniCamera;
    'ani-mail': AniMail;
    'ani-sidebar': AniSidebar;
    'ani-flag': AniFlag;
    'ani-repeat': AniRepeat;
    'ani-wifi': AniWifi;
    'ani-sparkle': AniSparkle;
    'ani-home': AniHome;
    'ani-globe': AniGlobe;
    'ani-clock': AniClock;
    'ani-skip': AniSkip;
    'ani-shield': AniShield;
    'ani-rocket': AniRocket;
  }
  interface HTMLElementEventMap {
    'ani-toggle': AniToggleEvent;
  }
}
