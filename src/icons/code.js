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
    '<path class="l" part="shape" d="M8 7l-5 5 5 5"/><path class="r" part="shape" d="M16 7l5 5-5 5"/>' +
    '<path class="sl" part="detail" d="M13.5 5l-3 14" pathLength="100"/>';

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
