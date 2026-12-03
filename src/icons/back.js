/**
 * <ani-back> — back arrow. Hover or keyboard focus: the arrow nudges back;
 * press: it nudges further, then springs back on release.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) —
 * navigate there — and leaves `active` alone. Flips automatically in
 * right-to-left contexts. Inside a link (decorative), trigger the nudge from
 * outside with `--ani-nudge: 1`, e.g. `a:hover ani-back { --ani-nudge: 1 }`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniBack extends AnimatedIcon {
  static defaultLabel = 'Back';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    // .R: everything that turns or flips, so a style's filter on the <svg> (Ink's shadow) stays put
    '<g class="R"><g class="ar"><path part="shape" d="M18.8 12H8.11"/><path class="H" part="accent" d="M11.03 6.17 5.2 12l5.83 5.83Z"/></g></g>';

  static styles = `
.R{transform-origin:12px 12px}
/* Right-to-left: "back" points the other way (the nudge flips with it) */
:host(:dir(rtl)) .R{transform:scaleX(-1)}
.ar{transform:translateX(calc(var(--ani-nudge,0) * -2px));
  transition:transform calc(.3s / var(--_speed)) cubic-bezier(.34,1.8,.64,1)}
button:focus-visible .ar{transform:translateX(-2px)}
@media (hover:hover){button:hover .ar{transform:translateX(-2px)}}
/* Press: nudge further, fast; release springs back with an overshoot */
button:active .ar{transform:translateX(-3.5px);transition-duration:calc(.08s / var(--_speed))}
${reduced((h) => `${h} .ar{transition:none}`)}
`;
}

define('ani-back', AniBack);
