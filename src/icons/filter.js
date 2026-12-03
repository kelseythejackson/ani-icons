/**
 * <ani-filter> — filter toggle (filters on / off). Turning on: the funnel fills
 * and gives a small squeeze. Turning off: the fill fades out.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Filter".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniFilter extends AnimatedIcon {
  static defaultLabel = 'Filter';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<g class="g"><path class="f L" d="M3.74 4.71h16.52l-6.32 7.78v5.83l-3.89 1.94v-7.78Z"/><path class="f" part="shape" d="M3.74 4.71h16.52l-6.32 7.78v5.83l-3.89 1.94v-7.78Z"/>' +
    '<path class="F" part="accent" d="M7.7 7.1h8.6L12 11.8Z"/></g>';

  static styles = `
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.f{fill:transparent;transition:fill calc(.2s / var(--_speed))}
.g{transform-origin:12px 4.71px}
:host([active]) .f{fill:currentColor}
:host([active]) .g{animation:ani-squeeze calc(.4s / var(--_speed)) cubic-bezier(.3,1.5,.5,1)}
@keyframes ani-squeeze{35%{transform:scale(.88,1.06)}}
button:active .g{transform:scale(.94)}
${reduced((h) => `${h} .f,${h} .g{transition:none;animation:none}`)}
`;
}

define('ani-filter', AniFilter);
