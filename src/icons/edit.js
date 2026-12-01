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
    '<g class="p"><path part="shape" d="M15.5 3.5l4 4L9 18H5v-4Z"/><path part="detail" d="M13 6l4 4"/></g>' +
    '<path class="ln" part="accent" d="M5 21.5h9" pathLength="100"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
/* Pivot on the tip: the pencil lifts as the stroke draws */
.p{transform-origin:5px 18px;transform:rotate(calc(var(--ani-nudge,0) * -8deg));
  transition:transform calc(.3s / var(--_speed)) ease-out}
.ln{stroke-dasharray:100 102;stroke-dashoffset:calc(101 - var(--ani-nudge,0) * 101);
  transition:stroke-dashoffset calc(.35s / var(--_speed)) ease-out}
button:active .p{transform:rotate(4deg);transition-duration:calc(.1s / var(--_speed))}
${reduced((h) => `${h} .p,${h} .ln{transition:none}`)}
`;
}

define('ani-edit', AniEdit);
