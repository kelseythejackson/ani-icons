/**
 * <ani-home> — home button or link. Hover or keyboard focus: the door swings
 * open on its hinge.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — go home
 * there — and leaves `active` alone. Inside a nav link (decorative), drive the
 * door from outside with `--ani-nudge: 1`, e.g. `a:hover ani-home { --ani-nudge: 1 }`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniHome extends AnimatedIcon {
  static defaultLabel = 'Home';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<path part="shape" d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/>' +
    '<path class="d" part="detail" d="M10 21v-6.5h4V21"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
/* Open: the door narrows toward its hinge, as if swung inward */
.d{transform-origin:10px 21px;transform:scaleX(calc(1 - var(--ani-nudge,0) * .6));
  transition:transform calc(.3s / var(--_speed)) ease-out}
${reduced((h) => `${h} .d{transition:none}`)}
`;
}

define('ani-home', AniHome);
