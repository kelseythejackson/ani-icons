/**
 * <ani-flag> — flag / report / mark-for-follow-up toggle. Flagging: the flag
 * waves and fills. Unflagging: the fill fades out.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Flag".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniFlag extends AnimatedIcon {
  static defaultLabel = 'Flag';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<path class="f" part="shape" d="M5 4.5c3-1.5 5 1.5 8 0s4.5-1 6.5-.5v9c-2-.5-3.5-1-6.5.5s-5-1.5-8 0Z"/>' +
    '<path part="detail" d="M5 21V3.5"/>';

  static styles = `
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.f{fill:transparent;transform-origin:5px 4px;transition:fill calc(.2s / var(--_speed))}
:host([active]) .f{fill:currentColor;animation:ani-wave calc(.6s / var(--_speed)) ease-in-out}
/* Waves out from the pole */
@keyframes ani-wave{25%{transform:skewY(-7deg)}55%{transform:skewY(5deg)}80%{transform:skewY(-2deg)}}
${reduced((h) => `${h} .f{transition:none;animation:none}`)}
`;
}

define('ani-flag', AniFlag);
