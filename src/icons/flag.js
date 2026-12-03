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
    '<g class="g"><path class="f L" d="M5.2 4.71c2.92-1.46 4.86 1.46 7.78 0s4.37-.97 6.32-.49v8.75c-1.94-.49-3.4-.97-6.32.49s-4.86-1.46-7.78 0Z"/><path class="f" part="shape" d="M5.2 4.71c2.92-1.46 4.86 1.46 7.78 0s4.37-.97 6.32-.49v8.75c-1.94-.49-3.4-.97-6.32.49s-4.86-1.46-7.78 0Z"/>' +
    '<path class="F" part="accent" d="M8.78 6.73c1.46-.73 2.43.73 3.89 0s2.19-.48 3.16-.24v4.38c-.97-.24-1.7-.48-3.16.24s-2.43-.73-3.89 0Z"/></g>' +
    '<path part="detail" d="M5.2 20.75V3.74"/>';

  static styles = `
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.f{fill:transparent;transition:fill calc(.2s / var(--_speed))}
.g{transform-origin:5.2px 4px}
:host([active]) .f{fill:currentColor}
:host([active]) .g{animation:ani-wave calc(.6s / var(--_speed)) ease-in-out}
/* Waves out from the pole */
@keyframes ani-wave{25%{transform:skewY(-7deg)}55%{transform:skewY(5deg)}80%{transform:skewY(-2deg)}}
${reduced((h) => `${h} .f,${h} .g{transition:none;animation:none}`)}
`;
}

define('ani-flag', AniFlag);
