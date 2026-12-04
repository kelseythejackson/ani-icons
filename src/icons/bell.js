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
    '<g class="b"><path class="body L" d="M5 17h14c-1-1-1.5-2.2-1.5-3.6V10.5a5.5 5.5 0 0 0-11 0v2.9C6.5 14.8 6 16 5 17Z"/><path class="body" part="shape" d="M5 17h14c-1-1-1.5-2.2-1.5-3.6V10.5a5.5 5.5 0 0 0-11 0v2.9C6.5 14.8 6 16 5 17Z"/>' +
    '<path class="c F" part="accent" d="M9.75 19.5h4.5a2.25 2.25 0 0 1-4.5 0Z"/></g>';

  static styles = `
/* Pivot just above the bell's crown (12,5) in viewBox units */
.b,.c{transform-box:view-box;transform-origin:12px 4px}
.body,.c{transition:calc(.2s / var(--_speed))}
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.body{fill:transparent}
:host([active]) .body{fill:currentColor}
:host([active]) .b{animation:ani-swing calc(.8s / var(--_speed)) ease-in-out}
:host([active]) .c{animation:ani-swing calc(.8s / var(--_speed)) calc(.06s / var(--_speed)) ease-in-out}
/* Damped swing; omitted 0%/100% stops rest at rotate(0) */
@keyframes ani-swing{15%{transform:rotate(16deg)}35%{transform:rotate(-13deg)}55%{transform:rotate(8deg)}75%{transform:rotate(-4deg)}}
${reduced(
  (h) => `
  ${h} .body,${h} .c{transition:none}
  ${h} .b,${h} .c{animation:none}
`,
)}
`;
}

define('ani-bell', AniBell);
