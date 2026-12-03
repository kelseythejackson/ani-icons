/**
 * <ani-mic> — microphone mute toggle. `active` = muted: a slash draws through
 * the microphone. Unmuting: the slash retracts.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Mute
 * microphone". Your code mutes the track; the icon only shows the state.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniMic extends AnimatedIcon {
  static defaultLabel = 'Mute microphone';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<rect class="L" x="9" y="3.25" width="6" height="10.75" rx="3"/><rect class="F" part="accent" x="9" y="3.25" width="6" height="10.75" rx="3"/><rect part="shape" x="9" y="3.25" width="6" height="10.75" rx="3"/>' +
    '<path part="detail" d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3.25"/>' +
    '<path class="sl D" part="detail" d="M4 4l16 16" pathLength="100"/>';

  static styles = `
/* Hidden at rest by the base .D dash */
.sl{transition:stroke-dashoffset calc(.25s / var(--_speed)) ease-out}
:host([active]) .sl{stroke-dashoffset:0}
${reduced((h) => `${h} .sl{transition:none}`)}
`;
}

define('ani-mic', AniMic);
