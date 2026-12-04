/**
 * <ani-repeat> — repeat / loop toggle for players. Turning on or off: the arrows
 * turn half a turn (the solid accent arrowhead swaps ends), and a dot pops into the
 * middle while on, so the state shows without relying on color.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Repeat".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniRepeat extends AnimatedIcon {
  static defaultLabel = 'Repeat';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<g class="g"><path part="shape" d="M4.22 11.03V9.08a2.92 2.92 0 0 1 2.92-2.92h10.69M7.14 20.75l-2.92-2.92 2.92-2.92M19.78 12.97v1.94a2.92 2.92 0 0 1-2.92 2.92H4.22"/>' +
    '<path class="H" part="accent" d="M16.86 3.25 19.78 6.17 16.86 9.08Z"/></g>' +
    '<circle class="d F" part="accent" cx="12" cy="12" r="1.75"/>';

  static styles = `
.g{transform-origin:12px 12px;transition:transform calc(.5s / var(--_speed)) cubic-bezier(.3,1.2,.5,1)}
/* Half a turn: the two arrows trade places. The outline lands on itself, so the dot is what
   shows "on" without color */
:host([active]) .g{transform:rotate(180deg)}
.d{transform-origin:12px 12px;scale:0;transition:scale calc(.25s / var(--_speed)) calc(.2s / var(--_speed)) cubic-bezier(.3,1.5,.5,1)}
:host([active]) .d{scale:1}
${reduced((h) => `${h} .g,${h} .d{transition:none}`)}
`;
}

define('ani-repeat', AniRepeat);
