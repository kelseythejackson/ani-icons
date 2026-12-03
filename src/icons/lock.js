/**
 * <ani-lock> — lock toggle. `active` = locked. Locking: the shackle drops shut
 * with a small bounce. Unlocking: it lifts back open.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Lock". The
 * label stays constant; aria-pressed says whether it's locked.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniLock extends AnimatedIcon {
  static defaultLabel = 'Lock';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<rect class="L" x="5.25" y="11" width="13.5" height="9.75" rx="2.75"/><path class="sh A" part="accent" d="M8.25 11V7.75a3.75 3.75 0 0 1 7.5 0V11"/>' +
    '<rect part="shape" x="5.25" y="11" width="13.5" height="9.75" rx="2.75"/>' +
    '<path part="detail" d="M12 14.75V17"/>';

  static styles = `
/* Open: the shackle sits raised, clear of the body */
.sh{transform:translateY(-3px);transition:transform calc(.25s / var(--_speed)) ease-out}
/* Locked: it drops shut, overshooting a touch */
:host([active]) .sh{transform:none;transition-timing-function:cubic-bezier(.3,1.8,.6,1)}
:host([active]) svg{animation:ani-clunk calc(.35s / var(--_speed)) ease-out calc(.12s / var(--_speed))}
@keyframes ani-clunk{40%{transform:translateY(1px)}}
${reduced((h) => `${h} .sh,${h} svg{transition:none;animation:none}`)}
`;
}

define('ani-lock', AniLock);
