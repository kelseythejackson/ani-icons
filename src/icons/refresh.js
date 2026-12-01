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

  static svg = '<path part="shape" d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9M18.5 3v4h-4M5.5 21v-4h4"/>';

  static styles = `
svg{transition:transform calc(.6s / var(--_speed)) cubic-bezier(.3,1.2,.5,1)}
/* Hint turn on keyboard focus, and on hover where hovering exists */
button:focus-visible svg{transform:rotate(30deg)}
@media (hover:hover){button:hover svg{transform:rotate(30deg)}}
/* Press: jump to −330° (looks the same as 30°) with no transition; releasing
   eases back to 30°, which reads as one full clockwise turn */
button:active svg{transform:rotate(-330deg);transition:none}
/* Syncing: continuous spin (name via a variable so reduced motion can swap it) */
:host([active]) svg{animation:var(--_an,ani-spin) calc(1s / var(--_speed)) linear infinite}
@keyframes ani-spin{to{transform:rotate(1turn)}}
${reduced((h) => `
  ${h} svg{transition:none}
  ${h}{--_an:ani-fade}
`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-refresh', AniRefresh);
