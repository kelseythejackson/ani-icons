/**
 * <ani-code> — show / hide code toggle, for docs and previews. Turning on: the
 * brackets spread apart and the slash redraws. Turning off: they close back in.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Show code".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniCode extends AnimatedIcon {
  static defaultLabel = 'Show code';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<path class="l" part="shape" d="M8.11 7.14 3.25 12l4.86 4.86"/><path class="r" part="shape" d="M15.89 7.14 20.75 12l-4.86 4.86"/>' +
    '<path class="sl A" part="accent" d="M13.46 5.2l-2.92 13.61" pathLength="100"/>';

  static styles = `
.l,.r{transition:transform calc(.3s / var(--_speed)) cubic-bezier(.3,1.5,.5,1)}
:host([active]) .l{transform:translateX(-1.5px)}
:host([active]) .r{transform:translateX(1.5px)}
/* The slash redraws as the brackets open */
.sl{stroke-dasharray:100 102}
:host([active]) .sl{animation:ani-draw calc(.35s / var(--_speed)) ease-out}
@keyframes ani-draw{from{stroke-dashoffset:101}}
${reduced((h) => `${h} .l,${h} .r,${h} .sl{transition:none;animation:none}`)}
`;
}

define('ani-code', AniCode);
