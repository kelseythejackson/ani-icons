/**
 * <ani-skip> — next track / skip button. Hover or keyboard focus: the triangle
 * nudges toward the bar; press: further, then springs back. Media controls keep
 * their direction in right-to-left contexts.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — skip
 * there — and leaves `active` alone. Mirror it for "previous" with
 * `transform: scaleX(-1)` and its own label.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniSkip extends AnimatedIcon {
  static defaultLabel = 'Next';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    // Bold accent: a solid triangle under the outline
    '<g class="t"><path class="L" d="M5.68 5.68v12.64L14.92 12Z"/><path class="F" part="accent" d="M5.68 5.68v12.64L14.92 12Z"/><path part="shape" d="M5.68 5.68v12.64L14.92 12Z"/></g><path part="detail" d="M18.32 5.2v13.61"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
.t{transform:translateX(calc(var(--ani-nudge,0) * 1.5px));
  transition:transform calc(.3s / var(--_speed)) cubic-bezier(.34,1.8,.64,1)}
button:active .t{transform:translateX(2.5px);transition-duration:calc(.08s / var(--_speed))}
${reduced((h) => `${h} .t{transition:none}`)}
`;
}

define('ani-skip', AniSkip);
