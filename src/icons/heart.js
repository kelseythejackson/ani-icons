/**
 * <ani-heart> — "like" toggle that fills and pulses when activated.
 *
 * Default trigger="click": renders a real <button aria-pressed>, so Enter,
 * Space, focus and screen readers all work natively. Fires `ani-toggle`.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 * Active color: the shared --ani-active-color (see base).
 */
import { AnimatedIcon, define, reduced } from '../base.js';

const HEART =
  'M12 20c-3-2.2-8.25-5.5-8.25-10.25a4.4 4.4 0 0 1 8.25-2.15 4.4 4.4 0 0 1 8.25 2.15c0 4.75-5.25 8.05-8.25 10.25Z';

export class AniHeart extends AnimatedIcon {
  static defaultLabel = 'Like';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  // Bold accent: the same heart, scaled into the middle; liking fills the outer one around it
  static svg =
    `<g class="h"><path class="L" d="${HEART}"/><path part="shape" d="${HEART}"/><path class="F" part="accent" transform="matrix(.5 0 0 .5 6 6.3)" d="${HEART}"/></g>` +
    '<circle class="ring" part="accent" cx="12" cy="12" r="10"/>';

  static styles = `
/* 50% of the 24-unit view box: the center (12,12) */
.h,.ring{transform-origin:50%}
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.h{fill:transparent;transition:calc(.2s / var(--_speed))}
.ring{stroke-width:calc(var(--_sw)*.4);opacity:0}
:host([active]) .h{fill:currentColor;
  animation:ani-pulse calc(.45s / var(--_speed)) cubic-bezier(.3,1.6,.5,1)}
:host([active]) .ring{animation:ani-ring calc(.5s / var(--_speed)) ease-out}
button:active .h{transform:scale(.88)}
/* Squash then overshoot; omitted 0%/100% stops fall back to the resting scale(1) */
@keyframes ani-pulse{30%{transform:scale(.75)}65%{transform:scale(1.2)}}
/* Ends at the resting opacity 0 (an omitted stop falls back to it) */
@keyframes ani-ring{from{opacity:.8;transform:scale(.4)}to{transform:scale(1.25)}}
/* Reduced motion: no pulse or burst (the ring stays hidden), the fill swaps instantly */
${reduced((h) => `${h} .h{transition:none;transform:none!important}${h} *{animation:none!important}`)}
`;
}

define('ani-heart', AniHeart);
