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
    '<path part="shape" d="M11 5 6.5 9H3v6h3.5l4.5 4Z"/>' +
    '<path class="v wv" part="detail" d="M15 9.5a3.5 3.5 0 0 1 0 5" pathLength="100"/>' +
    '<path class="v wv" part="detail" d="M18 6.5a7.5 7.5 0 0 1 0 11" pathLength="100"/>' +
    '<path class="v x" part="accent" d="M16 9.5l5 5" pathLength="100"/>' +
    '<path class="v x" part="accent" d="M21 9.5l-5 5" pathLength="100"/>';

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
