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
    '<g class="r"><path class="L" d="M12 3.3c2.5 1.9 3.8 5 3.8 8.8l-1.3 3.4h-5l-1.3-3.4c0-3.8 1.3-6.9 3.8-8.8Z"/><path part="shape" d="M12 3.3c2.5 1.9 3.8 5 3.8 8.8l-1.3 3.4h-5l-1.3-3.4c0-3.8 1.3-6.9 3.8-8.8Z"/>' +
    '<path part="detail" d="M12 9.6v.01M8.2 12.2 6.1 15.9h2.5m7.2-3.7 2.1 3.7h-2.5"/>' +
    '<path class="fl F" part="accent" d="M10.6 17.9h2.8c0 1.5-.5 2.9-1.4 4-.9-1.1-1.4-2.5-1.4-4Z"/></g>';

  static styles = `
.r{transition:calc(.3s / var(--_speed))}
/* The window is a dot: a tiny segment with round caps. A small pilot flame at rest; deploying, it grows from the nozzle (12,18) and flickers with the shake */
.fl{scale:1 .55;transform-origin:12px 18px}
button:focus-visible .r{translate:0 -1.5px}
@media (hover:hover){button:hover .r{translate:0 -1.5px}}
:host([active]) .r{animation:ani-shake calc(.3s / var(--_speed)) infinite}
:host([active]) .fl{scale:1;animation:ani-flick calc(.3s / var(--_speed)) infinite}
@keyframes ani-shake{25%{translate:-.5px -.5px}75%{translate:.5px .5px}}
@keyframes ani-flick{50%{scale:1 .7}}
/* Reduced motion: no shake or flicker; the full flame alone says "deploying" */
${reduced((h) => `${h} .r,${h} .fl{animation:none;transition:none}`)}
`;
}

define('ani-rocket', AniRocket);
