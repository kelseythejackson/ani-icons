/**
 * <ani-cart> — add to cart. Hover or keyboard focus: the cart rolls forward a
 * touch. `active` (adding): an item drops into the cart and the cart bumps, on a
 * loop.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — add the
 * item there — and leaves `active` alone. With ani-icons/status, `track()` shows
 * adding → added (a check) or failed.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniCart extends AnimatedIcon {
  static defaultLabel = 'Add to cart';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true; // every click means "add"
  static action = true; // …and doesn't change `active`

  static svg =
    '<g class="c"><path class="L" d="M3.25 4.25h2.5l2 10h10l2-7H6.25"/><path part="shape" d="M3.25 4.25h2.5l2 10h10l2-7H6.25"/>' +
    '<circle part="detail" cx="9" cy="18.75" r="1.75"/><circle part="detail" cx="16.75" cy="18.75" r="1.75"/></g>' +
    // Bold accent: the item in the cart; it drops in again while adding
    '<rect class="it F" part="accent" x="10" y="9.5" width="5.5" height="3" rx="1"/>';

  static styles = `
.c{transition:transform calc(.25s / var(--_speed)) ease-out}
[part=detail]{fill:currentColor;stroke:none}
/* Hint: rolls forward on keyboard focus, and on hover where it exists */
button:focus-visible .c{transform:translateX(1px)}
@media (hover:hover){button:hover .c{transform:translateX(1px)}}
/* Adding: an item drops in, the cart bumps as it lands (names via variables so
   reduced motion can swap in a gentle pulse) */
:host([active]) .it{animation:var(--_an,ani-in) calc(1s / var(--_speed)) ease-in infinite}
:host([active]) .c{animation:var(--_an,ani-bump) calc(1s / var(--_speed)) infinite}
@keyframes ani-in{from{transform:translateY(-7px)}from,to{opacity:0}25%,85%{opacity:1}50%{transform:none}}
@keyframes ani-bump{50%{transform:none}60%{transform:translateY(1px)}75%{transform:none}}
${reduced((h) => `${h} .c{transition:none}`)}
`;
}

define('ani-cart', AniCart);
