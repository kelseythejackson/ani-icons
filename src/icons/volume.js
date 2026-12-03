/**
 * <ani-volume> — mute toggle. `active` = muted. Muting: the sound waves retract
 * into the speaker and an × draws in. Unmuting: the × retracts and the waves
 * draw back out.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Mute".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniVolume extends AnimatedIcon {
  static defaultLabel = 'Mute';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<path class="L" d="M11.03 5.2 6.65 9.08H3.25v5.83h3.4l4.37 3.89Z"/><path part="shape" d="M11.03 5.2 6.65 9.08H3.25v5.83h3.4l4.37 3.89Z"/>' +
    // Bold accent: the sound waves (and the mute cross that replaces them)
    '<path class="v wv A" part="accent" d="M14.92 9.57a3.4 3.4 0 0 1 0 4.86" pathLength="100"/>' +
    '<path class="v wv A" part="accent" d="M17.83 6.65a7.29 7.29 0 0 1 0 10.69" pathLength="100"/>' +
    '<path class="v x A" part="accent" d="M15.5 9.75l4.5 4.5" pathLength="100"/>' +
    '<path class="v x A" part="accent" d="M20 9.75l-4.5 4.5" pathLength="100"/>';

  static styles = `
/* Hidden = offset 110 with a 120 gap: no dash touches the path, so no round-cap dot. A wider
   margin than the usual 101/102, because arc lengths are measured slightly differently when
   the SVG is drawn as an image (exports) */
.v{stroke-dasharray:100 120;transition:stroke-dashoffset calc(.2s / var(--_speed)) ease-out}
/* Each change first clears what's leaving, then draws what's coming */
.wv,:host([active]) .x{transition-delay:calc(.15s / var(--_speed))}
.x,:host([active]) .wv{stroke-dashoffset:110;transition-delay:0s}
:host([active]) .x{stroke-dashoffset:0}
${reduced((h) => `${h} .v{transition:none}`)}
`;
}

define('ani-volume', AniVolume);
