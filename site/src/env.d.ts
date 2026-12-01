// Lets Astro templates use the icons as dynamic tags (`const Tag = icon.tag; <Tag size="24" />`).
// The tag list comes from the library's own typings (HTMLElementTagNameMap), so a new
// icon there is automatically valid here. Attributes are loose on purpose: these
// render as plain HTML, and the library's framework typings cover app usage.
import type {} from 'ani-icons';

declare global {
  type AniTag = Extract<keyof HTMLElementTagNameMap, `ani-${string}`>;
  type AniElements = {
    [K in AniTag]: astroHTML.JSX.HTMLAttributes & Record<string, string | number | boolean | null | undefined>;
  };
  namespace astroHTML.JSX {
    interface IntrinsicElements extends AniElements {}
  }
}
