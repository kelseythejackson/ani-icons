/**
 * <ani-location> — "use my location" button. Hover or keyboard focus: the pin
 * lifts. `active` (locating): the pin bounces and a ring pulses out from its tip.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — ask for
 * the position there — and leaves `active` alone. With ani-icons/status,
 * `track()` shows locating → found (a check) or failed.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniLocation extends AnimatedIcon {
  static defaultLabel = 'Use my location';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<ellipse class="rg" part="accent" cx="12" cy="21" rx="5" ry="1.5"/>' +
    '<g class="p"><path class="L" d="M12 20.25s-6.75-5.5-6.75-10.75a6.75 6.75 0 0 1 13.5 0c0 5.25-6.75 10.75-6.75 10.75Z"/><path part="shape" d="M12 20.25s-6.75-5.5-6.75-10.75a6.75 6.75 0 0 1 13.5 0c0 5.25-6.75 10.75-6.75 10.75Z"/>' +
    '<circle class="F" part="accent" cx="12" cy="9.5" r="2.75"/></g>';

  static styles = `
.p{transition:transform calc(.2s / var(--_speed))}
.rg{opacity:0;transform-origin:12px 21px}
button:focus-visible .p{transform:translateY(-1.5px)}
@media (hover:hover){button:hover .p{transform:translateY(-1.5px)}}
/* Locating: bounce, ring pulses out as it lands (names via a variable so reduced motion
   swaps both for a gentle pulse: the pin dims, the ring glows faintly in place) */
:host([active]) .p{animation:var(--_an,ani-bounce) calc(1s / var(--_speed)) infinite}
:host([active]) .rg{animation:var(--_an,ani-ring) calc(1s / var(--_speed)) infinite}
@keyframes ani-bounce{30%{transform:translateY(-3px)}55%,to{transform:none}}
@keyframes ani-ring{55%{opacity:.8;transform:scale(.3)}to{opacity:0;transform:scale(1.2)}}
${reduced((h) => `${h} .p{transition:none}`)}
`;
}

define('ani-location', AniLocation);
