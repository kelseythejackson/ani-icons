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
import type { AniAlert, AniBack, AniBell, AniBookmark, AniDownload, AniCheck, AniChevron, AniCopy, AniEye, AniHeart, AniPlay, AniMenu, AniProgress, AniRefresh, AniSearch, AniSend, AniSpinner, AniToggleEvent, AniTrash, AniTrigger } from './index';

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
  /** Action icons (copy, download, refresh, send, trash): async state. Requires ani-icons/status. */
  status?: 'pending' | 'success' | 'error';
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
type DefineCustomElement<
  E extends HTMLElement,
  Props,
  Events extends EventMap<Events> = {},
> = new () => E & {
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
    'ani-search': DefineCustomElement<AniSearch, AniToggleIconVueProps, AniToggleIconEvents>;
    'ani-eye': DefineCustomElement<AniEye, AniToggleIconVueProps, AniToggleIconEvents>;
    // camelCase: vue-tsc normalizes the template's active-label to activeLabel (Vue still sets the attribute)
    'ani-play': DefineCustomElement<AniPlay, AniToggleIconVueProps & { activeLabel?: string }, AniToggleIconEvents>;
    'ani-chevron': DefineCustomElement<AniChevron, AniToggleIconVueProps & { direction?: 'down' | 'right' }, AniToggleIconEvents>;
    'ani-copy': DefineCustomElement<AniCopy, AniToggleIconVueProps & { activeLabel?: string; duration?: number | string }, AniToggleIconEvents>;
  }
}
