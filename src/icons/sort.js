/**
 * <ani-sort> — sort order toggle. Rest = ascending (bars short to long);
 * `active` = descending (long to short). Switching: the bars change length in
 * turn and the arrow dips.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Descending".
 * In a sortable table, the column header owns the state (aria-sort); use the
 * icon decoratively there (trigger="manual" label="").
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniSort extends AnimatedIcon {
  static defaultLabel = 'Descending';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<path class="ar" part="shape" d="M7.14 4.22v15.55M3.74 16.37l3.4 3.4 3.4-3.4"/>' +
    // Bold accent: the two bars that trade lengths
    '<path class="b t A" part="accent" d="M13.46 6.17h6.8" pathLength="100"/>' +
    '<path part="detail" d="M13.46 12h4.37"/>' +
    '<path class="b u A" part="accent" d="M13.46 17.83h6.8" pathLength="100"/>';

  static styles = `
/* Bar lengths as dash lengths (path length 100 = full bar) */
.b{transition:stroke-dasharray calc(.3s / var(--_speed)) ease-out}
.t,:host([active]) .u{stroke-dasharray:30 100}
.u,:host([active]) .t{stroke-dasharray:100 100}
:host([active]) .u{transition-delay:calc(.08s / var(--_speed))}
.ar{transition:transform calc(.3s / var(--_speed))}
button:active .ar{transform:translateY(1.5px)}
:host([active]) .ar{animation:ani-dip calc(.35s / var(--_speed)) ease-out}
@keyframes ani-dip{40%{transform:translateY(2px)}}
${reduced((h) => `${h} .b,${h} .ar{transition:none;animation:none}`)}
`;
}

define('ani-sort', AniSort);
