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
import type { AniAlert, AniBack, AniBell, AniBookmark, AniDownload, AniCheck, AniChevron, AniCopy, AniEye, AniHeart, AniPlay, AniMenu, AniProgress, AniRefresh, AniSearch, AniSend, AniSpinner, AniToggleEvent, AniTrash, AniTrigger } from './index';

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
  /** Action icons (copy, download, refresh, send, trash): async state. Requires ani-icons/status. */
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
  'onani-toggle'?: ((event: AniToggleEvent) => void) | null;
  /** Svelte 4 / legacy-mode event directive. */
  'on:ani-toggle'?: ((event: AniToggleEvent) => void) | null;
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
    'ani-search': AniToggleIconSvelteProps<AniSearch>;
    'ani-eye': AniToggleIconSvelteProps<AniEye>;
    'ani-play': AniToggleIconSvelteProps<AniPlay> & { 'active-label'?: string | null };
    'ani-chevron': AniToggleIconSvelteProps<AniChevron> & { direction?: 'down' | 'right' | null };
    'ani-copy': AniToggleIconSvelteProps<AniCopy> & { 'active-label'?: string | null; duration?: number | string | null };
  }
}
