/**
 * <ani-camera> — take a photo. Hover or keyboard focus: the lens zooms in a
 * little. Press: the shutter snaps shut, then springs open on release.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — capture
 * there — and leaves `active` alone. Decorative (inside your own button), drive
 * the zoom from outside with `--ani-nudge: 1`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniCamera extends AnimatedIcon {
  static defaultLabel = 'Take photo';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<path class="L" d="M3.25 9a2.5 2.5 0 0 1 2.5-2.5h1.75L9 4.5h6l1.5 2h1.75a2.5 2.5 0 0 1 2.5 2.5v8.25a2.5 2.5 0 0 1-2.5 2.5H5.75a2.5 2.5 0 0 1-2.5-2.5Z"/><path part="shape" d="M3.25 9a2.5 2.5 0 0 1 2.5-2.5h1.75L9 4.5h6l1.5 2h1.75a2.5 2.5 0 0 1 2.5 2.5v8.25a2.5 2.5 0 0 1-2.5 2.5H5.75a2.5 2.5 0 0 1-2.5-2.5Z"/>' +
    '<circle class="l F" part="accent" cx="12" cy="13" r="3.4"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
.l{transform-origin:12px 13px;transform:scale(calc(1 + var(--ani-nudge,0) * .15));
  transition:transform calc(.35s / var(--_speed)) cubic-bezier(.3,1.6,.5,1)}
/* Press: the shutter snaps shut */
button:active .l{transform:scale(.35);transition-duration:calc(.06s / var(--_speed))}
${reduced((h) => `${h} .l{transition:none}`)}
`;
}

define('ani-camera', AniCamera);
