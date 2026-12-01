/**
 * <ani-more> — "more options" menu button. Opening: the row of dots turns
 * upright (⋯ → ⋮) while each dot pops in turn. Closing: it turns back.
 *
 * Default trigger="click": renders <button aria-expanded>, label "More options".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniMore extends AnimatedIcon {
  static defaultLabel = 'More options';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  // r=1 with the 2-unit stroke: solid dots
  static svg = '<g class="r"><circle part="shape" cx="5" cy="12" r="1"/><circle part="shape" cx="12" cy="12" r="1"/><circle part="shape" cx="19" cy="12" r="1"/></g>';

  static styles = `
.r{transform-origin:12px 12px;transition:transform calc(.35s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
circle{transform-box:fill-box;transform-origin:center}
:host([active]) .r{transform:rotate(90deg)}
:host([active]) circle{animation:ani-pop calc(.3s / var(--_speed)) ease-out}
:host([active]) circle+circle{animation-delay:calc(.06s / var(--_speed))}
:host([active]) circle+circle+circle{animation-delay:calc(.12s / var(--_speed))}
@keyframes ani-pop{50%{transform:scale(1.5)}}
${reduced((h) => `${h} .r,${h} circle{transition:none;animation:none}`)}
`;
}

define('ani-more', AniMore);
