/**
 * <ani-repeat> — repeat / loop toggle for players. Turning on or off: the arrows
 * turn half a turn (the glyph lands on itself, so only the color says which).
 *
 * Default trigger="click": renders <button aria-pressed>, label "Repeat".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniRepeat extends AnimatedIcon {
  static defaultLabel = 'Repeat';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg = '<path class="g" part="shape" d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/>';

  static styles = `
.g{transform-origin:12px 12px;transition:transform calc(.5s / var(--_speed)) cubic-bezier(.3,1.2,.5,1)}
/* Half a turn: the two arrows trade places, so on and off look alike apart from color */
:host([active]) .g{transform:rotate(180deg)}
${reduced((h) => `${h} .g{transition:none}`)}
`;
}

define('ani-repeat', AniRepeat);
