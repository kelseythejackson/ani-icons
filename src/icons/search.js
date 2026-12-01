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
    '<circle class="lens" part="shape" cx="10" cy="10" r="6"/>' +
    // Diagonal 1 (5,5)→(19,19): at rest only its last 32% shows, as the handle
    '<path class="d1" part="shape" d="M5 5 19 19" pathLength="100"/>' +
    // Diagonal 2 (19,5)→(5,19): hidden at rest
    '<path class="d2" part="detail" d="M19 5 5 19" pathLength="100"/>';

  static styles = `
.lens{transform-box:fill-box;transform-origin:center;transition:calc(.25s / var(--_speed))}
.d1{stroke-dasharray:32 100;stroke-dashoffset:-68;transition:calc(.3s / var(--_speed)) ease-in-out}
/* Hidden = offset 101 with a 102 gap: no zero-length dash touches the path, so no round-cap dot */
.d2{stroke-dasharray:100 102;stroke-dashoffset:101;transition:calc(.25s / var(--_speed)) ease-out}
:host([active]) .lens{transform:scale(0);opacity:0}
:host([active]) .d1{stroke-dasharray:100 100;stroke-dashoffset:0}
/* Second stroke draws in once the first is on its way */
:host([active]) .d2{stroke-dashoffset:0;transition-delay:calc(.12s / var(--_speed))}
${reduced((h) => `${h} .lens,${h} .d1,${h} .d2{transition:none}`)}
`;
}

define('ani-search', AniSearch);
