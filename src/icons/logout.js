/**
 * <ani-logout> — sign out. Hover or keyboard focus: the arrow slides out through
 * the door; press: further, then springs back.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — sign out
 * there — and leaves `active` alone. Flips automatically in right-to-left
 * contexts. Decorative (inside your own button), drive the slide from outside
 * with `--ani-nudge: 1`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniLogout extends AnimatedIcon {
  static defaultLabel = 'Sign out';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    // .R: everything that turns or flips, so a style's filter on the <svg> (Ink's shadow) stays put
    '<g class="R"><path part="shape" d="M9.08 19.78H6.17a1.94 1.94 0 0 1-1.94-1.94V6.17a1.94 1.94 0 0 1 1.94-1.94h2.92"/>' +
    '<g class="ar"><path part="detail" d="M16.86 12H9.57"/><path class="H" part="accent" d="M14.92 8.11 18.8 12l-3.88 3.89Z"/></g></g>';

  static styles = `
.R{transform-origin:12px 12px}
/* Right-to-left: the door is on the right and the arrow leaves leftward (the slide flips with it) */
:host(:dir(rtl)) .R{transform:scaleX(-1)}
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
.ar{transform:translateX(calc(var(--ani-nudge,0) * 2px));
  transition:transform calc(.3s / var(--_speed)) cubic-bezier(.34,1.8,.64,1)}
button:active .ar{transform:translateX(3.5px);transition-duration:calc(.08s / var(--_speed))}
${reduced((h) => `${h} .ar{transition:none}`)}
`;
}

define('ani-logout', AniLogout);
