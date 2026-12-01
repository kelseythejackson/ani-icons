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

  static svg = '<path class="f" part="shape" d="M3.5 4.5h17L14 12.5v6l-4 2v-8Z"/>';

  static styles = `
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.f{fill:transparent;transform-origin:12px 4.5px;transition:fill calc(.2s / var(--_speed))}
:host([active]) .f{fill:currentColor;animation:ani-squeeze calc(.4s / var(--_speed)) cubic-bezier(.3,1.5,.5,1)}
@keyframes ani-squeeze{35%{transform:scale(.88,1.06)}}
button:active .f{transform:scale(.94)}
${reduced((h) => `${h} .f{transition:none;animation:none}`)}
`;
}

define('ani-filter', AniFilter);
