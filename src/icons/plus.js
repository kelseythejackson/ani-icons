/**
 * <ani-plus> — add / create button that turns into a close ×, for menus and
 * floating action buttons. Opening: the + spins 135° into an ×. Closing: back.
 *
 * Default trigger="click": renders <button aria-expanded>, label "Add". Point
 * it at what it opens with aria-controls on your own markup, or describe the
 * menu in the label ("Create").
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniPlus extends AnimatedIcon {
  static defaultLabel = 'Add';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  static svg =
    '<path class="p" part="shape" d="M12 5.25v13.5M5.25 12h13.5"/>';

  static styles = `
.p{transform-origin:12px 12px;transition:transform calc(.4s / var(--_speed)) cubic-bezier(.3,1.4,.5,1)}
/* 135°, not 45°: same ×, but a turn you can see */
:host([active]) .p{transform:rotate(135deg)}
${reduced((h) => `${h} .p{transition:none}`)}
`;
}

define('ani-plus', AniPlus);
