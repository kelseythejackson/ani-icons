/**
 * <ani-bell> — notifications on/off toggle that rings when switched on.
 *
 * Default trigger="click": renders <button aria-pressed>. The bell swings from
 * its top pivot and the clapper follows a beat later, then the bell stays
 * filled while active.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 * Active color: the shared --ani-active-color (see base).
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniBell extends AnimatedIcon {
  static defaultLabel = 'Notifications';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<g class="b"><path class="body" part="shape" d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2h16Z"/>' +
    '<path class="c" part="detail" d="M10 20.5a2 2 0 0 0 4 0"/></g>';

  static styles = `
/* Pivot at the bell's crown (12,4) in viewBox units */
.b,.c{transform-box:view-box;transform-origin:12px 4px}
.body,.c{transition:calc(.2s / var(--_speed))}
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.body{fill:transparent}
:host([active]) .body{fill:currentColor}
:host([active]) .b{animation:ani-swing calc(.8s / var(--_speed)) ease-in-out}
:host([active]) .c{animation:ani-swing calc(.8s / var(--_speed)) calc(.06s / var(--_speed)) ease-in-out}
/* Damped swing; omitted 0%/100% stops rest at rotate(0) */
@keyframes ani-swing{15%{transform:rotate(16deg)}35%{transform:rotate(-13deg)}55%{transform:rotate(8deg)}75%{transform:rotate(-4deg)}}
${reduced((h) => `
  ${h} .body,${h} .c{transition:none}
  ${h} .b,${h} .c{animation:none}
`)}
`;
}

define('ani-bell', AniBell);
