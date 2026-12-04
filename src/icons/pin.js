/**
 * <ani-pin> — pin toggle (pin a message, a tab, a column). Pinning: the pin
 * drops in at an angle, presses down and fills. Unpinning: the fill fades out.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Pin".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniPin extends AnimatedIcon {
  static defaultLabel = 'Pin';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<g class="p"><path class="b A" part="accent" d="M10.06 3.74v4.86L6.65 12.97h10.69L13.94 8.6V3.74Z"/>' +
    '<path part="shape" d="M8.6 3.74h6.8M12 12.97v7.29"/></g>';

  static styles = `
/* The accent body is an outline at rest and fills when pinned.
   transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.b{fill:transparent;transition:fill calc(.2s / var(--_speed))}
/* Pivot on the needle's tip, where the pin meets the board */
.p{transform-origin:12px 20.25px}
/* Pinned: filled with the line color, like the other icons that fill when on (heart, star, bookmark…) */
:host([active]) .b{fill:currentColor}
/* Pinning: comes in tilted and raised, presses down past rest, settles */
:host([active]) .p{animation:ani-push calc(.45s / var(--_speed)) cubic-bezier(.3,1.4,.5,1)}
@keyframes ani-push{from{transform:translateY(-3px) rotate(-25deg)}55%{transform:translateY(1px) scaleY(.92)}}
button:active .p{transform:translateY(.5px)}
${reduced((h) => `${h} .b,${h} .p{transition:none;animation:none}`)}
`;
}

define('ani-pin', AniPin);
