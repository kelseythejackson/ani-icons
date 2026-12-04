/**
 * Element typings for using the <ani-*> elements in Svelte 4/5 + TypeScript
 * (checked by svelte-check / the Svelte VS Code extension).
 *
 * Opt in once per project, e.g. in src/app.d.ts:
 *   import type {} from 'ani-icons/svelte';
 * or in tsconfig.json: "compilerOptions": { "types": ["ani-icons/svelte"] }
 *
 * Svelte needs no extra config to render custom elements: tags with a hyphen
 * are passed through, and bound values are set as properties once the element
 * is defined. Uses the documented `svelte/elements` augmentation.
 */
import type { HTMLAttributes } from 'svelte/elements';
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

/** null / undefined remove the attribute (safe before the element upgrades). */
type BoolProp = boolean | null | undefined;

type Base<E extends HTMLElement> = HTMLAttributes<E> & {
  /** Number (px) or any CSS length. */
  size?: number | string | null;
  /** Speed multiplier, e.g. 2 = twice as fast. */
  speed?: number | string | null;
  /** Accessible name. "" makes a non-interactive icon decorative. */
  label?: string | null;
  /** Override the OS reduced-motion setting for this instance. */
  motion?: 'reduce' | 'full' | null;
  /** Async state, for the action icons that have one (see ani-icons/status → ICONS: cart, copy, download, send, …). Requires ani-icons/status. */
  status?: 'pending' | 'success' | 'error' | null;
  /** Announcement overrides for the async states. Requires ani-icons/status. */
  'pending-label'?: string | null;
  'success-label'?: string | null;
  'error-label'?: string | null;
};

/** Props for the toggle icons (heart, menu, bell). */
export type AniToggleIconSvelteProps<E extends HTMLElement> = Base<E> & {
  active?: BoolProp;
  disabled?: BoolProp;
  trigger?: AniTrigger | null;
  /** With trigger="hover": the closest ancestor matching this CSS selector (e.g. ".card") drives the hover. Requires ani-icons/playback. */
  target?: string | null;
  /** Svelte 5 event attribute. Cancelable: preventDefault() to control `active` yourself. */
  'onani-toggle'?: ((event: AniToggleEvent<E>) => void) | null;
  /** Svelte 4 / legacy-mode event directive. */
  'on:ani-toggle'?: ((event: AniToggleEvent<E>) => void) | null;
};

/** Props for <ani-spinner>, which isn't interactive. */
export type AniSpinnerSvelteProps = Base<AniSpinner> & {
  /** Freezes the animation in place. */
  paused?: BoolProp;
};

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
    'ani-spinner': AniSpinnerSvelteProps;
    'ani-progress': Base<AniProgress> & { value?: number | string | null; max?: number | string | null };
    'ani-heart': AniToggleIconSvelteProps<AniHeart>;
    'ani-menu': AniToggleIconSvelteProps<AniMenu>;
    'ani-bell': AniToggleIconSvelteProps<AniBell>;
    'ani-check': AniToggleIconSvelteProps<AniCheck>;
    'ani-alert': AniToggleIconSvelteProps<AniAlert>;
    'ani-trash': AniToggleIconSvelteProps<AniTrash>;
    'ani-download': AniToggleIconSvelteProps<AniDownload> & { done?: BoolProp };
    'ani-refresh': AniToggleIconSvelteProps<AniRefresh>;
    'ani-bookmark': AniToggleIconSvelteProps<AniBookmark>;
    'ani-send': AniToggleIconSvelteProps<AniSend>;
    'ani-back': AniToggleIconSvelteProps<AniBack>;
    'ani-upload': AniToggleIconSvelteProps<AniUpload> & { done?: BoolProp };
    'ani-share': AniToggleIconSvelteProps<AniShare>;
    'ani-undo': AniToggleIconSvelteProps<AniUndo>;
    'ani-pin': AniToggleIconSvelteProps<AniPin>;
    'ani-lock': AniToggleIconSvelteProps<AniLock>;
    'ani-filter': AniToggleIconSvelteProps<AniFilter>;
    'ani-theme': AniToggleIconSvelteProps<AniTheme>;
    'ani-star': AniToggleIconSvelteProps<AniStar>;
    'ani-plus': AniToggleIconSvelteProps<AniPlus>;
    'ani-volume': AniToggleIconSvelteProps<AniVolume>;
    'ani-settings': AniToggleIconSvelteProps<AniSettings>;
    'ani-edit': AniToggleIconSvelteProps<AniEdit>;
    'ani-external': AniToggleIconSvelteProps<AniExternal>;
    'ani-logout': AniToggleIconSvelteProps<AniLogout>;
    'ani-cart': AniToggleIconSvelteProps<AniCart>;
    'ani-fullscreen': AniToggleIconSvelteProps<AniFullscreen>;
    'ani-more': AniToggleIconSvelteProps<AniMore>;
    'ani-mic': AniToggleIconSvelteProps<AniMic>;
    'ani-folder': AniToggleIconSvelteProps<AniFolder>;
    'ani-thumbs': AniToggleIconSvelteProps<AniThumbs>;
    'ani-code': AniToggleIconSvelteProps<AniCode>;
    'ani-comment': AniToggleIconSvelteProps<AniComment>;
    'ani-link': AniToggleIconSvelteProps<AniLink>;
    'ani-attach': AniToggleIconSvelteProps<AniAttach>;
    'ani-close': AniToggleIconSvelteProps<AniClose>;
    'ani-info': AniToggleIconSvelteProps<AniInfo>;
    'ani-sort': AniToggleIconSvelteProps<AniSort>;
    'ani-location': AniToggleIconSvelteProps<AniLocation>;
    'ani-calendar': AniToggleIconSvelteProps<AniCalendar>;
    'ani-camera': AniToggleIconSvelteProps<AniCamera>;
    'ani-mail': AniToggleIconSvelteProps<AniMail>;
    'ani-sidebar': AniToggleIconSvelteProps<AniSidebar>;
    'ani-flag': AniToggleIconSvelteProps<AniFlag>;
    'ani-repeat': AniToggleIconSvelteProps<AniRepeat>;
    'ani-wifi': AniToggleIconSvelteProps<AniWifi>;
    'ani-sparkle': AniToggleIconSvelteProps<AniSparkle>;
    'ani-home': AniToggleIconSvelteProps<AniHome>;
    'ani-globe': AniToggleIconSvelteProps<AniGlobe>;
    'ani-clock': AniToggleIconSvelteProps<AniClock>;
    'ani-skip': AniToggleIconSvelteProps<AniSkip>;
    'ani-shield': AniToggleIconSvelteProps<AniShield>;
    'ani-rocket': AniToggleIconSvelteProps<AniRocket>;
    'ani-search': AniToggleIconSvelteProps<AniSearch>;
    'ani-eye': AniToggleIconSvelteProps<AniEye>;
    'ani-play': AniToggleIconSvelteProps<AniPlay> & { 'active-label'?: string | null };
    'ani-chevron': AniToggleIconSvelteProps<AniChevron> & { direction?: 'down' | 'right' | null };
    'ani-copy': AniToggleIconSvelteProps<AniCopy> & {
      'active-label'?: string | null;
      duration?: number | string | null;
    };
  }
}
