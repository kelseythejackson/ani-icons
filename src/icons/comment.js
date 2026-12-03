/**
 * <ani-comment> — comment / reply button. Hover or keyboard focus: the bubble
 * lifts a little. `active` (posting): the dots bounce like a typing indicator.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — open the
 * composer or post there — and leaves `active` alone. With ani-icons/status,
 * `track()` shows posting → posted (a check) or failed.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniComment extends AnimatedIcon {
  static defaultLabel = 'Comment';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<g class="b"><path class="L" d="M20.25 14.25a2 2 0 0 1-2 2H8.25l-4.5 4V5.75a2 2 0 0 1 2-2h12.5a2 2 0 0 1 2 2Z"/><path part="shape" d="M20.25 14.25a2 2 0 0 1-2 2H8.25l-4.5 4V5.75a2 2 0 0 1 2-2h12.5a2 2 0 0 1 2 2Z"/>' +
    // Filled dots (a stroke wider than the circle leaves a hole when drawn as an image: exports)
    '<circle class="F" part="accent" cx="8.25" cy="10" r="1.35"/><circle class="F" part="accent" cx="12" cy="10" r="1.35"/><circle class="F" part="accent" cx="15.75" cy="10" r="1.35"/></g>';

  static styles = `
.b{transition:transform calc(.2s / var(--_speed))}
button:focus-visible .b{transform:translateY(-1px)}
@media (hover:hover){button:hover .b{transform:translateY(-1px)}}
/* Posting: a typing indicator (name via a variable so reduced motion can swap in a pulse) */
:host([active]) .F{animation:var(--_an,ani-type) calc(1s / var(--_speed)) ease-in-out infinite}
:host([active]) .F+.F{animation-delay:calc(.15s / var(--_speed))}
:host([active]) .F+.F+.F{animation-delay:calc(.3s / var(--_speed))}
@keyframes ani-type{25%{transform:translateY(-2px)}50%{transform:none}}
${reduced((h) => `${h} .b{transition:none}`)}
`;
}

define('ani-comment', AniComment);
