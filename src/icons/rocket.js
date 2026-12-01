/**
 * <ani-rocket> — deploy / launch button. Hover or keyboard focus: the rocket
 * lifts. `active` (deploying): its flame lights and it shakes on the pad, on a
 * loop.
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
    '<g class="r"><path part="shape" d="M12 2.5c3 2.2 4.5 6 4.5 10.5l-1.5 4h-6l-1.5-4c0-4.5 1.5-8.3 4.5-10.5Z"/>' +
    '<circle part="detail" cx="12" cy="10" r="1.75"/><path part="detail" d="M7.5 13 5 17.5h3m8.5-4.5 2.5 4.5h-3"/>' +
    '<path class="fl" part="accent" d="M10.5 19c0 1.3.7 2 1.5 3 .8-1 1.5-1.7 1.5-3"/></g>';

  static styles = `
.r{transition:transform calc(.25s / var(--_speed)) ease-out}
.fl{opacity:0}
button:focus-visible .r{transform:translateY(-1.5px)}
@media (hover:hover){button:hover .r{transform:translateY(-1.5px)}}
/* Deploying (names via a variable so reduced motion can swap in a gentle pulse) */
:host([active]) .r{animation:var(--_an,ani-shake) calc(.3s / var(--_speed)) linear infinite}
:host([active]) .fl{opacity:1}
@keyframes ani-shake{25%{transform:translate(-.5px,-.5px)}75%{transform:translate(.5px,.5px)}}
${reduced((h) => `
  ${h} .r{transition:none}
  ${h}{--_an:ani-fade}
`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-rocket', AniRocket);
