/**
 * <ani-close> — close / dismiss button for dialogs, toasts and panels. Hover or
 * keyboard focus: the × turns a quarter turn; press: it pinches in.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — close
 * there — and leaves `active` alone. Decorative (inside your own button), drive
 * the turn from outside with `--ani-nudge: 1`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniClose extends AnimatedIcon {
  static defaultLabel = 'Close';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<path class="x" part="shape" d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
.x{transform-origin:12px 12px;transform:rotate(calc(var(--ani-nudge,0) * 90deg));
  transition:transform calc(.35s / var(--_speed)) cubic-bezier(.3,1.4,.5,1)}
button:active .x{transform:rotate(90deg) scale(.8);transition-duration:calc(.1s / var(--_speed))}
${reduced((h) => `${h} .x{transition:none}`)}
`;
}

define('ani-close', AniClose);
