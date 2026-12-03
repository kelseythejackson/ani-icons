/**
 * <ani-fullscreen> — enter / exit full screen. `active` = full screen. Each of
 * the four corners turns about its own center, so the outward corners of
 * "enter" become the inward corners of "exit".
 *
 * Default trigger="click": renders <button aria-pressed>, label "Full screen".
 * Your code calls requestFullscreen() / exitFullscreen().
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniFullscreen extends AnimatedIcon {
  static defaultLabel = 'Full screen';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<path part="shape" d="M4.22 9.08V4.22h4.86"/><path part="shape" d="M14.92 4.22h4.86v4.86"/>' +
    '<path part="shape" d="M19.78 14.92v4.86h-4.86"/><path part="shape" d="M9.08 19.78H4.22v-4.86"/>';

  static styles = `
[part]{transform-box:fill-box;transform-origin:center;transition:transform calc(.35s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
/* Half a turn: the corner ⌜ at the top left becomes ⌟, pointing in */
:host([active]) [part]{transform:rotate(180deg)}
button:active svg{transform:scale(.9)}
${reduced((h) => `${h} [part]{transition:none}`)}
`;
}

define('ani-fullscreen', AniFullscreen);
