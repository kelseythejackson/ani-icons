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
    '<g class="p"><path class="b" part="shape" d="M10 3.5v5L6.5 13h11L14 8.5v-5Z"/>' +
    '<path part="detail" d="M8.5 3.5h7M12 13v7.5"/></g>';

  static styles = `
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.b{fill:transparent;transition:fill calc(.2s / var(--_speed))}
/* Pivot on the needle's tip, where the pin meets the board */
.p{transform-origin:12px 20.5px}
:host([active]) .b{fill:currentColor}
/* Pinning: comes in tilted and raised, presses down past rest, settles */
:host([active]) .p{animation:ani-push calc(.45s / var(--_speed)) cubic-bezier(.3,1.4,.5,1)}
@keyframes ani-push{from{transform:translateY(-3px) rotate(-25deg)}55%{transform:translateY(1px) scaleY(.92)}}
button:active .p{transform:translateY(.5px)}
${reduced((h) => `${h} .b,${h} .p{transition:none;animation:none}`)}
`;
}

define('ani-pin', AniPin);
