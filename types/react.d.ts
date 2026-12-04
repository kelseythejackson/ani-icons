/**
 * JSX typings for using the <ani-*> elements in React + TypeScript.
 *
 * Opt in once per project, e.g. in any .ts file or a global .d.ts:
 *   import type {} from 'ani-icons/react';
 * or in tsconfig.json: "compilerOptions": { "types": ["ani-icons/react"] }
 *
 * Works with @types/react 18 and 19. React 18 renders props as attributes and
 * ignores custom-event props, so there pass '' | undefined for booleans and
 * listen for `ani-toggle` with a ref (see README → Framework usage).
 */
import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type {
  AniAlert,
  AniBack,
  AniBell,
  AniBookmark,
  AniDownload,
  AniCheck,
  AniChevron,
  AniCopy,
  AniEye,
  AniHeart,
  AniPlay,
  AniMenu,
  AniProgress,
  AniRefresh,
  AniSearch,
  AniSend,
  AniSpinner,
  AniToggleEvent,
  AniTrash,
  AniTrigger,
  AniUpload,
  AniShare,
  AniUndo,
  AniPin,
  AniLock,
  AniFilter,
  AniTheme,
  AniStar,
  AniPlus,
  AniVolume,
  AniSettings,
  AniEdit,
  AniExternal,
  AniLogout,
  AniCart,
  AniFullscreen,
  AniMore,
  AniMic,
  AniFolder,
  AniThumbs,
  AniCode,
  AniComment,
  AniLink,
  AniAttach,
  AniClose,
  AniInfo,
  AniSort,
  AniLocation,
  AniCalendar,
  AniCamera,
  AniMail,
  AniSidebar,
  AniFlag,
  AniRepeat,
  AniWifi,
  AniSparkle,
  AniHome,
  AniGlobe,
  AniClock,
  AniSkip,
  AniShield,
  AniRocket,
} from './index.js';

/** React 19 takes real booleans; React 18 needs '' (present) or undefined (absent). */
type BoolAttr = boolean | '';

type Base<E extends HTMLElement> = DetailedHTMLProps<HTMLAttributes<E>, E> & {
  /** Number (px) or any CSS length. */
  size?: number | string;
  /** Speed multiplier, e.g. 2 = twice as fast. */
  speed?: number | string;
  /** Accessible name. "" makes a non-interactive icon decorative. */
  label?: string;
  /** Override the OS reduced-motion setting for this instance. */
  motion?: 'reduce' | 'full';
  /** Async state, for the action icons that have one (see ani-icons/status → ICONS: cart, copy, download, send, …). Requires ani-icons/status. */
  status?: 'pending' | 'success' | 'error';
  /** Announcement overrides for the async states. Requires ani-icons/status. */
  'pending-label'?: string;
  'success-label'?: string;
  'error-label'?: string;
};

/** Props for the toggle icons: the ones with an on/off state, like heart, menu and bell. */
export type AniToggleIconProps<E extends HTMLElement> = Base<E> & {
  active?: BoolAttr;
  disabled?: BoolAttr;
  trigger?: AniTrigger;
  /** With trigger="hover": the closest ancestor matching this CSS selector (e.g. ".card") drives the hover. Requires ani-icons/playback. */
  target?: string;
  /** React 19 only. Cancelable: preventDefault() to control `active` yourself. */
  'onani-toggle'?: (event: AniToggleEvent<E>) => void;
};

/** Props for <ani-spinner>, which isn't interactive. */
export type AniSpinnerProps = Base<AniSpinner> & {
  /** Freezes the animation in place. */
  paused?: BoolAttr;
};

declare module 'react' {
  /** Lets `style={{ '--ani-color': 'red' }}` type-check without a cast. */
  interface CSSProperties {
    [key: `--ani-${string}`]: string | number | undefined;
  }
  namespace JSX {
    interface IntrinsicElements {
      'ani-spinner': AniSpinnerProps;
      /** Determinate progress ring: `value` out of `max` (default 100). */
      'ani-progress': Base<AniProgress> & { value?: number | string; max?: number | string };
      'ani-heart': AniToggleIconProps<AniHeart>;
      'ani-menu': AniToggleIconProps<AniMenu>;
      'ani-bell': AniToggleIconProps<AniBell>;
      'ani-check': AniToggleIconProps<AniCheck>;
      'ani-alert': AniToggleIconProps<AniAlert>;
      /** Every click fires `ani-toggle`: delete there. `active` holds the lid open. */
      'ani-trash': AniToggleIconProps<AniTrash>;
      /** Every click fires `ani-toggle`: start the download there. `active` = downloading, `done` = finished. */
      'ani-download': AniToggleIconProps<AniDownload> & { done?: BoolAttr };
      /** Every click fires `ani-toggle`: refresh there. `active` = syncing. */
      'ani-refresh': AniToggleIconProps<AniRefresh>;
      'ani-bookmark': AniToggleIconProps<AniBookmark>;
      /** Every click fires `ani-toggle`: send there. `active` = sending. */
      'ani-send': AniToggleIconProps<AniSend>;
      /** Every click fires `ani-toggle`: navigate there. Flips in RTL. */
      'ani-back': AniToggleIconProps<AniBack>;
      'ani-upload': AniToggleIconProps<AniUpload> & { done?: BoolAttr };
      'ani-share': AniToggleIconProps<AniShare>;
      'ani-undo': AniToggleIconProps<AniUndo>;
      'ani-pin': AniToggleIconProps<AniPin>;
      'ani-lock': AniToggleIconProps<AniLock>;
      'ani-filter': AniToggleIconProps<AniFilter>;
      'ani-theme': AniToggleIconProps<AniTheme>;
      'ani-star': AniToggleIconProps<AniStar>;
      'ani-plus': AniToggleIconProps<AniPlus>;
      'ani-volume': AniToggleIconProps<AniVolume>;
      'ani-settings': AniToggleIconProps<AniSettings>;
      'ani-edit': AniToggleIconProps<AniEdit>;
      'ani-external': AniToggleIconProps<AniExternal>;
      'ani-logout': AniToggleIconProps<AniLogout>;
      'ani-cart': AniToggleIconProps<AniCart>;
      'ani-fullscreen': AniToggleIconProps<AniFullscreen>;
      'ani-more': AniToggleIconProps<AniMore>;
      'ani-mic': AniToggleIconProps<AniMic>;
      'ani-folder': AniToggleIconProps<AniFolder>;
      'ani-thumbs': AniToggleIconProps<AniThumbs>;
      'ani-code': AniToggleIconProps<AniCode>;
      'ani-comment': AniToggleIconProps<AniComment>;
      'ani-link': AniToggleIconProps<AniLink>;
      'ani-attach': AniToggleIconProps<AniAttach>;
      'ani-close': AniToggleIconProps<AniClose>;
      'ani-info': AniToggleIconProps<AniInfo>;
      'ani-sort': AniToggleIconProps<AniSort>;
      'ani-location': AniToggleIconProps<AniLocation>;
      'ani-calendar': AniToggleIconProps<AniCalendar>;
      'ani-camera': AniToggleIconProps<AniCamera>;
      'ani-mail': AniToggleIconProps<AniMail>;
      'ani-sidebar': AniToggleIconProps<AniSidebar>;
      'ani-flag': AniToggleIconProps<AniFlag>;
      'ani-repeat': AniToggleIconProps<AniRepeat>;
      'ani-wifi': AniToggleIconProps<AniWifi>;
      'ani-sparkle': AniToggleIconProps<AniSparkle>;
      'ani-home': AniToggleIconProps<AniHome>;
      'ani-globe': AniToggleIconProps<AniGlobe>;
      'ani-clock': AniToggleIconProps<AniClock>;
      'ani-skip': AniToggleIconProps<AniSkip>;
      'ani-shield': AniToggleIconProps<AniShield>;
      'ani-rocket': AniToggleIconProps<AniRocket>;
      /** `active` = search open (aria-expanded). */
      'ani-search': AniToggleIconProps<AniSearch>;
      /** `active` = password visible (aria-pressed). */
      'ani-eye': AniToggleIconProps<AniEye>;
      /** `active` = playing. `active-label` names the pause action (default "Pause"). */
      'ani-play': AniToggleIconProps<AniPlay> & { 'active-label'?: string };
      /** `active` = expanded. */
      'ani-chevron': AniToggleIconProps<AniChevron> & { direction?: 'down' | 'right' };
      /** Every click fires `ani-toggle` with { active: true }: copy there. Reverts after `duration` ms. */
      'ani-copy': AniToggleIconProps<AniCopy> & { 'active-label'?: string; duration?: number | string };
    }
  }
}
