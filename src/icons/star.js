/**
 * <ani-star> — favorite / star toggle. Starring: the star fills, twirls one
 * point round and pops. Unstarring: the fill fades out.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Favorite".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniStar extends AnimatedIcon {
  static defaultLabel = 'Favorite';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg = '<path class="s" part="shape" d="M12 3l2.5 6.1 6.5.5-5 4.2 1.6 6.4-5.6-3.5-5.6 3.5 1.6-6.4-5-4.2 6.5-.5Z"/>';

  static styles = `
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.s{fill:transparent;transform-origin:12px 12.5px;transition:fill calc(.2s / var(--_speed))}
/* One point (72°) round, so it lands looking the same, with a pop */
:host([active]) .s{fill:currentColor;animation:ani-twirl calc(.5s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
@keyframes ani-twirl{from{transform:rotate(-72deg) scale(.7)}60%{transform:rotate(6deg) scale(1.15)}}
button:active .s{transform:scale(.88)}
${reduced((h) => `${h} .s{transition:none;animation:none}`)}
`;
}

define('ani-star', AniStar);
