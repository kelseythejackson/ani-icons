/**
 * <ani-attach> — attach a file (paperclip). Hover or keyboard focus: the clip
 * swings; press: further, then springs back.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — open the
 * file picker there — and leaves `active` alone. Decorative (inside your own
 * button), drive the swing from outside with `--ani-nudge: 1`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniAttach extends AnimatedIcon {
  static defaultLabel = 'Attach file';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg = '<path class="c" part="shape" d="M20 11.5l-8.2 8.2a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
.c{transform-origin:12px 12px;transform:rotate(calc(var(--ani-nudge,0) * -15deg));
  transition:transform calc(.4s / var(--_speed)) cubic-bezier(.3,1.8,.5,1)}
button:active .c{transform:rotate(-28deg);transition-duration:calc(.1s / var(--_speed))}
${reduced((h) => `${h} .c{transition:none}`)}
`;
}

define('ani-attach', AniAttach);
