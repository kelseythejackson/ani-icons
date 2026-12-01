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
    '<path class="s" part="shape" d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6Z"/>' +
    '<path class="ck" part="accent" d="M8.5 12l2.5 2.5 4.5-5" pathLength="100"/>';

  static styles = `
/* Hidden = offset 101 with a 102 gap: no zero-length dash touches the path, so no round-cap dot */
.ck{stroke-dasharray:100 102;stroke-dashoffset:101;transition:stroke-dashoffset calc(.3s / var(--_speed)) ease-out}
.s{transform-origin:12px 12px}
:host([active]) .ck{stroke-dashoffset:0;transition-delay:calc(.1s / var(--_speed))}
:host([active]) .s{animation:ani-pulse calc(.4s / var(--_speed)) cubic-bezier(.3,1.5,.5,1)}
@keyframes ani-pulse{40%{transform:scale(1.08)}}
${reduced((h) => `${h} .ck,${h} .s{transition:none;animation:none}`)}
`;
}

define('ani-shield', AniShield);
