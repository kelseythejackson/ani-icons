/**
 * <ani-globe> — language / region menu button. Opening: the meridian sweeps
 * round, as if the globe turns. The open state is shown by color
 * (--ani-active-color) and aria-expanded.
 *
 * Default trigger="click": renders <button aria-expanded>, label "Language".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniGlobe extends AnimatedIcon {
  static defaultLabel = 'Language';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  static svg =
    '<circle class="L" cx="12" cy="12" r="8.75"/><circle part="shape" cx="12" cy="12" r="8.75"/>' +
    '<path part="detail" d="M3.25 12h17.5"/><ellipse class="m A" part="accent" cx="12" cy="12" rx="3.75" ry="8.75"/>';

  static styles = `
.m{transform-origin:12px 12px}
/* One turn: the meridian narrows to the edge-on line, then widens back */
:host([active]) .m{animation:ani-turn calc(.6s / var(--_speed)) ease-in-out}
@keyframes ani-turn{50%{transform:scaleX(.15)}}
${reduced((h) => `${h} .m{animation:none}`)}
`;
}

define('ani-globe', AniGlobe);
