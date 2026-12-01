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
    '<path part="shape" d="M4 9V4h5"/><path part="shape" d="M15 4h5v5"/>' +
    '<path part="shape" d="M20 15v5h-5"/><path part="shape" d="M9 20H4v-5"/>';

  static styles = `
path{transform-box:fill-box;transform-origin:center;transition:transform calc(.35s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
/* Half a turn: the corner ⌜ at the top left becomes ⌟, pointing in */
:host([active]) path{transform:rotate(180deg)}
button:active svg{transform:scale(.9)}
${reduced((h) => `${h} path{transition:none}`)}
`;
}

define('ani-fullscreen', AniFullscreen);
