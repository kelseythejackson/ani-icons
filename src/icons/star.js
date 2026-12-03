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

  static svg =
    '<g class="s"><path class="L" d="M12 3.25l2.43 5.93 6.32.49-4.86 4.08 1.56 6.22-5.44-3.4-5.44 3.4 1.56-6.22-4.86-4.08 6.32-.49Z"/><path part="shape" d="M12 3.25l2.43 5.93 6.32.49-4.86 4.08 1.56 6.22-5.44-3.4-5.44 3.4 1.56-6.22-4.86-4.08 6.32-.49Z"/>' +
    // Bold accent: a small solid star inside
    '<path class="F" part="accent" d="M12 8.67l1.02 2.49 2.65.21-2.04 1.71.66 2.61-2.28-1.43-2.28 1.43.66-2.61-2.04-1.71 2.65-.21Z"/></g>';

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
