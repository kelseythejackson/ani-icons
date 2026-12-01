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
    '<g class="c"><path part="shape" d="M3 4h2.5l2.2 10.5h10.3L20 7H6.1"/>' +
    '<circle part="detail" cx="9" cy="19" r="1.5"/><circle part="detail" cx="17" cy="19" r="1.5"/></g>' +
    '<rect class="it" part="accent" x="10.5" y="8.5" width="5" height="3.5" rx=".5"/>';

  static styles = `
.c{transition:transform calc(.25s / var(--_speed)) ease-out}
.it{opacity:0}
/* Hint: rolls forward on keyboard focus, and on hover where it exists */
button:focus-visible .c{transform:translateX(1px)}
@media (hover:hover){button:hover .c{transform:translateX(1px)}}
/* Adding: an item drops in, the cart bumps as it lands (names via variables so
   reduced motion can swap in a gentle pulse) */
:host([active]) .it{animation:var(--_an,ani-in) calc(1s / var(--_speed)) ease-in infinite}
:host([active]) .c{animation:var(--_an,ani-bump) calc(1s / var(--_speed)) infinite}
@keyframes ani-in{from{transform:translateY(-7px)}from,to{opacity:0}25%,85%{opacity:1}50%{transform:none}}
@keyframes ani-bump{50%{transform:none}60%{transform:translateY(1px)}75%{transform:none}}
${reduced((h) => `
  ${h} .c{transition:none}
  ${h}{--_an:ani-fade}
`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-cart', AniCart);
