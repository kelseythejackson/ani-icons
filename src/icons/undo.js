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

  static svg =
    // .R: everything that turns or flips, so a style's filter on the <svg> (Ink's shadow) stays put
    '<g class="R"><g class="ar"><path part="shape" d="M5.68 9.08h8.75a5.35 5.35 0 0 1 0 10.69H11.03"/>' +
    // Bold accent: the solid arrowhead
    '<path class="H" part="accent" d="M9.08 4.22 4.22 9.08l4.86 4.86Z"/></g></g>';

  static styles = `
.R{transform-origin:12px 12px}
/* Right-to-left: undo curls the other way (the swing flips with it) */
:host(:dir(rtl)) .R{transform:scaleX(-1)}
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
