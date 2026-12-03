/**
 * <ani-search> — search button that morphs into a close (×) icon when the
 * search field opens. The magnifier's handle is the tail of the ×'s first
 * diagonal: opening shrinks the lens away, extends the handle to the full
 * diagonal, and draws in the second one.
 *
 * Default trigger="click": renders <button aria-expanded>. `active` = open.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniSearch extends AnimatedIcon {
  static defaultLabel = 'Search';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  static svg =
    '<g class="lens"><circle class="L" cx="10.5" cy="10.5" r="6.25"/><circle part="shape" cx="10.5" cy="10.5" r="6.25"/><circle class="F" part="accent" cx="10.5" cy="10.5" r="3"/></g>' +
    '<path class="d1" part="shape" d="M6 6 20 20" pathLength="100"/>' +
    '<path class="d2 A D" part="accent" d="M18 6 6 18" pathLength="100"/>';

  static styles = `
.lens{transform-box:fill-box;transform-origin:center;transition:calc(.25s / var(--_speed))}
.d1{stroke-dasharray:34 100;stroke-dashoffset:-66;transition:calc(.3s / var(--_speed)) ease-in-out}
/* Hidden at rest by the base .D dash */
.d2{transition:calc(.25s / var(--_speed)) ease-out}
:host([active]) .lens{transform:scale(0);opacity:0}
:host([active]) .d1{stroke-dasharray:86 100;stroke-dashoffset:0}
/* Second stroke draws in once the first is on its way */
:host([active]) .d2{stroke-dashoffset:0;transition-delay:calc(.12s / var(--_speed))}
${reduced((h) => `${h} .lens,${h} .d1,${h} .d2{transition:none}`)}
`;
}

define('ani-search', AniSearch);
