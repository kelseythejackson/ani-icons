/**
 * Template typings for using the <ani-*> elements in Vue 3 + TypeScript
 * (checked by vue-tsc / the Vue VS Code extension).
 *
 * Opt in once per project, e.g. in env.d.ts:
 *   import type {} from 'ani-icons/vue';
 * or in tsconfig.json: "compilerOptions": { "types": ["ani-icons/vue"] }
 *
 * You still need compilerOptions.isCustomElement = (tag) => tag.startsWith('ani-')
 * in your Vue plugin config so Vue renders these tags as custom elements.
 * Pattern follows the Vue docs' "Web Components and TypeScript" guide.
 */
import type { EmitFn, HTMLAttributes, PublicProps } from 'vue';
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

/**
 * Booleans: once the element is defined, Vue sets the `active` property, so
 * true/false work. `null` removes the attribute, which is what the
 * `:active="open || null"` pattern relies on before the element upgrades.
 */
type BoolProp = boolean | null;

interface BaseProps {
  /** Number (px) or any CSS length. */
  size?: number | string;
  /** Speed multiplier, e.g. 2 = twice as fast. */
  speed?: number | string;
  /** Accessible name. "" makes a non-interactive icon decorative. */
  label?: string;
  /** Override the OS reduced-motion setting for this instance. */
  motion?: 'reduce' | 'full';
  /** Async state, for the action icons that have one (see ani-icons/status → ICONS: cart, copy, download, send, …). Requires ani-icons/status. `null` removes it (back to rest). */
  status?: 'pending' | 'success' | 'error' | null;
  /** Announcement overrides for the async states. Requires ani-icons/status. */
  'pending-label'?: string;
  'success-label'?: string;
  'error-label'?: string;
}

/** Props for the toggle icons (heart, menu, bell). */
export interface AniToggleIconVueProps extends BaseProps {
  active?: BoolProp;
  disabled?: BoolProp;
  trigger?: AniTrigger;
  /** With trigger="hover": the closest ancestor matching this CSS selector (e.g. ".card") drives the hover. Requires ani-icons/playback. */
  target?: string;
}

/** Props for <ani-spinner>, which isn't interactive. */
export interface AniSpinnerVueProps extends BaseProps {
  /** Freezes the animation in place. */
  paused?: BoolProp;
}

/** Events the toggle icons emit. Cancelable: preventDefault() to control `active` yourself. */
export interface AniToggleIconEvents {
  'ani-toggle': AniToggleEvent;
}

/** Every value must be an Event. (Mapped constraint, so interfaces qualify without an index signature.) */
type EventMap<T> = { [K in keyof T]: Event };

type VueEmit<T extends EventMap<T>> = EmitFn<{ [K in keyof T]: (event: T[K]) => void }>;

/** Turns an element class into something Vue's template type checker understands. */
type DefineCustomElement<E extends HTMLElement, Props, Events extends EventMap<Events> = {}> = new () => E & {
  /** Props as Vue sees them in templates. */
  $props: HTMLAttributes & Props & PublicProps;
  /** Lets vue-tsc type @event handlers. */
  $emit: VueEmit<Events>;
};

declare module 'vue' {
  interface GlobalComponents {
    'ani-spinner': DefineCustomElement<AniSpinner, AniSpinnerVueProps>;
    'ani-progress': DefineCustomElement<AniProgress, BaseProps & { value?: number | string; max?: number | string }>;
    'ani-heart': DefineCustomElement<AniHeart, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-menu': DefineCustomElement<AniMenu, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-bell': DefineCustomElement<AniBell, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-check': DefineCustomElement<AniCheck, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-alert': DefineCustomElement<AniAlert, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-trash': DefineCustomElement<AniTrash, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-download': DefineCustomElement<AniDownload, AniToggleIconVueProps & { done?: BoolProp }, AniToggleIconEvents>;
    'ani-refresh': DefineCustomElement<AniRefresh, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-bookmark': DefineCustomElement<AniBookmark, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-send': DefineCustomElement<AniSend, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-back': DefineCustomElement<AniBack, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-upload': DefineCustomElement<AniUpload, AniToggleIconVueProps & { done?: BoolProp }, AniToggleIconEvents>;
    'ani-share': DefineCustomElement<AniShare, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-undo': DefineCustomElement<AniUndo, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-pin': DefineCustomElement<AniPin, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-lock': DefineCustomElement<AniLock, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-filter': DefineCustomElement<AniFilter, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-theme': DefineCustomElement<AniTheme, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-star': DefineCustomElement<AniStar, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-plus': DefineCustomElement<AniPlus, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-volume': DefineCustomElement<AniVolume, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-settings': DefineCustomElement<AniSettings, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-edit': DefineCustomElement<AniEdit, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-external': DefineCustomElement<AniExternal, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-logout': DefineCustomElement<AniLogout, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-cart': DefineCustomElement<AniCart, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-fullscreen': DefineCustomElement<AniFullscreen, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-more': DefineCustomElement<AniMore, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-mic': DefineCustomElement<AniMic, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-folder': DefineCustomElement<AniFolder, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-thumbs': DefineCustomElement<AniThumbs, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-code': DefineCustomElement<AniCode, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-comment': DefineCustomElement<AniComment, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-link': DefineCustomElement<AniLink, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-attach': DefineCustomElement<AniAttach, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-close': DefineCustomElement<AniClose, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-info': DefineCustomElement<AniInfo, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-sort': DefineCustomElement<AniSort, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-location': DefineCustomElement<AniLocation, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-calendar': DefineCustomElement<AniCalendar, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-camera': DefineCustomElement<AniCamera, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-mail': DefineCustomElement<AniMail, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-sidebar': DefineCustomElement<AniSidebar, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-flag': DefineCustomElement<AniFlag, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-repeat': DefineCustomElement<AniRepeat, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-wifi': DefineCustomElement<AniWifi, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-sparkle': DefineCustomElement<AniSparkle, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-home': DefineCustomElement<AniHome, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-globe': DefineCustomElement<AniGlobe, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-clock': DefineCustomElement<AniClock, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-skip': DefineCustomElement<AniSkip, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-shield': DefineCustomElement<AniShield, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-rocket': DefineCustomElement<AniRocket, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-search': DefineCustomElement<AniSearch, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-eye': DefineCustomElement<AniEye, AniToggleIconVueProps, AniToggleIconEvents>;
    // camelCase: vue-tsc normalizes the template's active-label to activeLabel (Vue still sets the attribute)
    'ani-play': DefineCustomElement<AniPlay, AniToggleIconVueProps & { activeLabel?: string }, AniToggleIconEvents>;
    'ani-chevron': DefineCustomElement<
      AniChevron,
      AniToggleIconVueProps & { direction?: 'down' | 'right' },
      AniToggleIconEvents
    >;
    'ani-copy': DefineCustomElement<
      AniCopy,
      AniToggleIconVueProps & { activeLabel?: string; duration?: number | string },
      AniToggleIconEvents
    >;
  }
}
