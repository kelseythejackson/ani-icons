/**
 * <ani-rocket> — deploy / launch button. Hover or keyboard focus: the rocket
 * lifts. `active` (deploying): a flame lights at the nozzle and flickers while
 * the rocket shakes on the pad, on a loop. Reduced motion: the flame shows, still.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — start
 * the deploy there — and leaves `active` alone. With ani-icons/status, `track()`
 * shows deploying → deployed (a check) or failed.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniRocket extends AnimatedIcon {
  static defaultLabel = 'Deploy';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<g class="r"><path part="shape" d="M12 3.5c3 2.2 4.5 6 4.5 10.5l-1.5 4h-6l-1.5-4c0-4.5 1.5-8.3 4.5-10.5Z"/>' +
    '<circle part="detail" cx="12" cy="11" r="1.75"/><path part="detail" d="M7.5 14 5 18.5h3m8.5-4.5 2.5 4.5h-3"/>' +
    '<path class="fl" part="accent" d="M10 18c0 2 1 4 2 5 1-1 2-3 2-5"/></g>';

  static styles = `
.r{transition:calc(.3s / var(--_speed))}
/* The flame grows from the nozzle (12,18) and flickers in time with the shake */
.fl{opacity:0;transform-origin:12px 18px}
button:focus-visible .r{translate:0 -1.5px}
@media (hover:hover){button:hover .r{translate:0 -1.5px}}
:host([active]) .r{animation:ani-shake calc(.3s / var(--_speed)) infinite}
:host([active]) .fl{opacity:1;animation:ani-flick calc(.3s / var(--_speed)) infinite}
@keyframes ani-shake{25%{translate:-.5px -.5px}75%{translate:.5px .5px}}
@keyframes ani-flick{50%{scale:1 .7}}
/* Reduced motion: no shake or flicker; the lit flame alone says "deploying" */
${reduced((h) => `${h} .r,${h} .fl{animation:none;transition:none}`)}
`;
}

define('ani-rocket', AniRocket);
