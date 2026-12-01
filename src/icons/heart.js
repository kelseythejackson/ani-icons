/**
 * <ani-heart> — "like" toggle that fills and pulses when activated.
 *
 * Default trigger="click": renders a real <button aria-pressed>, so Enter,
 * Space, focus and screen readers all work natively. Fires `ani-toggle`.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 * Active color: the shared --ani-active-color (see base).
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniHeart extends AnimatedIcon {
  static defaultLabel = 'Like';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<path class="h" part="shape" d="M12 20.3 4.6 13a4.9 4.9 0 0 1 7-7l.4.5.4-.5a4.9 4.9 0 0 1 7 7Z"/>' +
    // Burst ring: expands and fades once when the heart becomes active
    '<circle class="ring" part="accent" cx="12" cy="12" r="10"/>';

  static styles = `
.h,.ring{transform-box:fill-box;transform-origin:center}
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.h{fill:transparent;transition:calc(.2s / var(--_speed))}
.ring{opacity:0;stroke-width:1}
:host([active]) .h{fill:currentColor;
  animation:ani-pulse calc(.45s / var(--_speed)) cubic-bezier(.3,1.6,.5,1)}
:host([active]) .ring{animation:ani-ring calc(.5s / var(--_speed)) ease-out}
button:active .h{transform:scale(.88)}
/* Squash then overshoot; omitted 0%/100% stops fall back to the resting scale(1) */
@keyframes ani-pulse{30%{transform:scale(.75)}65%{transform:scale(1.2)}}
@keyframes ani-ring{from{opacity:.8;transform:scale(.4)}to{opacity:0;transform:scale(1.25)}}
${reduced((h) => `
  ${h} .h{transition:none;animation:none!important;transform:none!important}
  ${h} .ring{display:none}
`)}
`;
}

define('ani-heart', AniHeart);
