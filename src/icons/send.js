/**
 * <ani-send> — send button. Hover or keyboard focus: the paper plane nudges
 * toward the upper right. `active` (sending): it flies off and a fresh plane
 * fades back in, looping until `active` is cleared.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — send
 * there — and leaves `active` alone. Your code sets `active` while sending.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniSend extends AnimatedIcon {
  static defaultLabel = 'Send';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true; // every click means "send"
  static action = true; // …and doesn't change `active`

  static svg =
    '<g class="pl"><path class="L" d="M20.25 3.75 3.75 10.6l6.6 2.9 2.9 6.75Z"/><path part="shape" d="M20.25 3.75 3.75 10.6l6.6 2.9 2.9 6.75Z"/><path class="A" part="accent" d="M10.35 13.5 20.25 3.75"/></g>';

  static styles = `
.pl{transition:transform calc(.2s / var(--_speed))}
/* Hint: nudge toward the upper right on keyboard focus, and on hover where it exists */
button:focus-visible .pl{transform:translate(1.5px,-1.5px)}
@media (hover:hover){button:hover .pl{transform:translate(1.5px,-1.5px)}}
/* Sending: fly off, then a fresh plane fades in at rest (name via a variable so
   reduced motion can swap in a gentle pulse) */
:host([active]) .pl{animation:var(--_an,ani-fly) calc(.9s / var(--_speed)) ease-in infinite}
@keyframes ani-fly{45%{transform:translate(9px,-9px);opacity:0}46%{transform:translate(-3px,3px);opacity:0}80%{transform:none;opacity:1}}
${reduced((h) => `${h} .pl{transition:none}`)}
`;
}

define('ani-send', AniSend);
