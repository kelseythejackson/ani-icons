/**
 * <ani-refresh> — refresh / sync button. Hover or keyboard focus: a 30° hint
 * turn. Press: one full clockwise turn. `active` (syncing): spins continuously.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — refresh
 * there — and leaves `active` alone. Your code sets `active` while syncing.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniRefresh extends AnimatedIcon {
  static defaultLabel = 'Refresh';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true; // every click means "refresh"
  static action = true; // …and doesn't change `active`

  static svg =
    // .R: everything that turns or flips, so a style's filter on the <svg> (Ink's shadow) stays put
    '<g class="R"><path part="shape" d="M19.75 12a7.75 7.75 0 0 1-13.85 4.75M4.25 12a7.75 7.75 0 0 1 13.85-4.75M5.75 20.5v-3.75H9.5"/><path class="H" part="accent" d="M18.25 3.5v3.75H14.5Z"/></g>';

  static styles = `
.R{transform-origin:12px 12px}
.R{transition:transform calc(.6s / var(--_speed)) cubic-bezier(.3,1.2,.5,1)}
/* Hint turn on keyboard focus, and on hover where hovering exists */
button:focus-visible .R{transform:rotate(30deg)}
@media (hover:hover){button:hover .R{transform:rotate(30deg)}}
/* Press: jump to −330° (looks the same as 30°) with no transition; releasing
   eases back to 30°, which reads as one full clockwise turn */
button:active .R{transform:rotate(-330deg);transition:none}
/* Syncing: continuous spin (name via a variable so reduced motion can swap it) */
:host([active]) .R{animation:var(--_an,ani-spin) calc(1s / var(--_speed)) linear infinite}
@keyframes ani-spin{to{transform:rotate(1turn)}}
${reduced((h) => `${h} .R{transition:none}`)}
`;
}

define('ani-refresh', AniRefresh);
