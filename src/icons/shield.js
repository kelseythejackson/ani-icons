/**
 * <ani-shield> — protection toggle (two-factor, encryption, safe mode).
 * Turning on: a check draws into the shield and it pulses. Turning off: the
 * check retracts.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Protection".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniShield extends AnimatedIcon {
  static defaultLabel = 'Protection';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<path class="s L" d="M12 3.25l7.29 2.92v5.35c0 4.37-3.11 7.78-7.29 9.23-4.18-1.46-7.29-4.86-7.29-9.23V6.17Z"/><path class="s" part="shape" d="M12 3.25l7.29 2.92v5.35c0 4.37-3.11 7.78-7.29 9.23-4.18-1.46-7.29-4.86-7.29-9.23V6.17Z"/>' +
    // Bold accent: the check, drawn in when protection turns on
    '<path class="ck A D" part="accent" d="M8.75 12l2.4 2.4 4.1-4.4" pathLength="100"/>';

  static styles = `
/* Hidden at rest by the base .D dash */
.ck{transition:stroke-dashoffset calc(.3s / var(--_speed)) ease-out}
.s{transform-origin:12px 12px}
:host([active]) .ck{stroke-dashoffset:0;transition-delay:calc(.1s / var(--_speed))}
:host([active]) .s{animation:ani-pulse calc(.4s / var(--_speed)) cubic-bezier(.3,1.5,.5,1)}
@keyframes ani-pulse{40%{transform:scale(1.08)}}
${reduced((h) => `${h} .ck,${h} .s{transition:none;animation:none}`)}
`;
}

define('ani-shield', AniShield);
