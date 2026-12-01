/**
 * <ani-external> — "opens elsewhere" (external link, new tab). Hover or keyboard
 * focus: the arrow lifts up and out of the box; press: further, then springs back.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) and leaves
 * `active` alone. Most often decorative inside a link: `label=""` (or
 * trigger="manual") and drive the lift from outside with `--ani-nudge: 1`, e.g.
 * `a:hover ani-external { --ani-nudge: 1 }`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniExternal extends AnimatedIcon {
  static defaultLabel = 'Open in new tab';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<path part="shape" d="M18 13.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5.5"/>' +
    '<path class="ar" part="detail" d="M14 4h6v6M20 4l-9 9"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
.ar{transform:translate(calc(var(--ani-nudge,0) * 1.5px),calc(var(--ani-nudge,0) * -1.5px));
  transition:transform calc(.3s / var(--_speed)) cubic-bezier(.34,1.8,.64,1)}
/* Press: further, fast; release springs back */
button:active .ar{transform:translate(2.5px,-2.5px);transition-duration:calc(.08s / var(--_speed))}
${reduced((h) => `${h} .ar{transition:none}`)}
`;
}

define('ani-external', AniExternal);
