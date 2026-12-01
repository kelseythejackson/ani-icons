/**
 * <ani-undo> — undo button. Hover or keyboard focus: the arrow swings back a
 * little; press: further, then springs back on release.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — undo
 * there — and leaves `active` alone. Flips automatically in right-to-left
 * contexts. Decorative (inside a labelled button), trigger the swing from
 * outside with `--ani-nudge: 1`, e.g. `button:hover ani-undo { --ani-nudge: 1 }`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniUndo extends AnimatedIcon {
  static defaultLabel = 'Undo';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg = '<g class="ar"><path part="shape" d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11M9 4 4 9l5 5"/></g>';

  static styles = `
/* Right-to-left: undo curls the other way (the swing flips with it) */
:host(:dir(rtl)) svg{transform:scaleX(-1)}
.ar{transform-origin:12px 12px;transform:rotate(calc(var(--ani-nudge,0) * -18deg));
  transition:transform calc(.35s / var(--_speed)) cubic-bezier(.34,1.8,.64,1)}
button:focus-visible .ar{transform:rotate(-18deg)}
@media (hover:hover){button:hover .ar{transform:rotate(-18deg)}}
/* Press: swing further, fast; release springs back with an overshoot */
button:active .ar{transform:rotate(-40deg);transition-duration:calc(.1s / var(--_speed))}
${reduced((h) => `${h} .ar{transition:none}`)}
`;
}

define('ani-undo', AniUndo);
