/**
 * <ani-edit> — edit button. Hover or keyboard focus: the pencil lifts and a
 * writing stroke draws in beneath it; press: the pencil presses down.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — start
 * editing there — and leaves `active` alone. Decorative (inside your own
 * button), trigger the stroke from outside with `--ani-nudge: 1`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniEdit extends AnimatedIcon {
  static defaultLabel = 'Edit';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<g class="p"><path class="L" d="M15.25 3.75l3.5 3.5-9.5 9.5H5.75v-3.5Z"/><path part="shape" d="M15.25 3.75l3.5 3.5-9.5 9.5H5.75v-3.5Z"/><path part="detail" d="M12.75 6.25l3.5 3.5"/></g>' +
    // Bold accent: the line being written; half drawn at rest, finished as the pencil lifts
    '<path class="ln A" part="accent" d="M5.75 20.5h7.5" pathLength="100"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
/* Pivot on the tip: the pencil lifts as the stroke draws */
.p{transform-origin:5.75px 16.75px;transform:rotate(calc(var(--ani-nudge,0) * -8deg));
  transition:transform calc(.3s / var(--_speed)) ease-out}
.ln{stroke-dasharray:100 102;stroke-dashoffset:calc(50 - var(--ani-nudge,0) * 50);
  transition:stroke-dashoffset calc(.35s / var(--_speed)) ease-out}
button:active .p{transform:rotate(4deg);transition-duration:calc(.1s / var(--_speed))}
${reduced((h) => `${h} .p,${h} .ln{transition:none}`)}
`;
}

define('ani-edit', AniEdit);
