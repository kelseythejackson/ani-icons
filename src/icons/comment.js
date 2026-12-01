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
    '<g class="b"><path part="shape" d="M20 15a1 1 0 0 1-1 1H8l-4 4V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1Z"/>' +
    // Filled dots (a stroke wider than the circle leaves a hole when drawn as an image: exports)
    '<circle part="detail" cx="8" cy="10" r="1.25"/><circle part="detail" cx="12" cy="10" r="1.25"/><circle part="detail" cx="16" cy="10" r="1.25"/></g>';

  static styles = `
.b{transition:transform calc(.2s / var(--_speed))}
circle{fill:currentColor;stroke:none}
button:focus-visible .b{transform:translateY(-1px)}
@media (hover:hover){button:hover .b{transform:translateY(-1px)}}
/* Posting: a typing indicator (name via a variable so reduced motion can swap in a pulse) */
:host([active]) circle{animation:var(--_an,ani-type) calc(1s / var(--_speed)) ease-in-out infinite}
:host([active]) circle+circle{animation-delay:calc(.15s / var(--_speed))}
:host([active]) circle+circle+circle{animation-delay:calc(.3s / var(--_speed))}
@keyframes ani-type{25%{transform:translateY(-2px)}50%{transform:none}}
${reduced((h) => `
  ${h} .b{transition:none}
  ${h}{--_an:ani-fade}
`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-comment', AniComment);
