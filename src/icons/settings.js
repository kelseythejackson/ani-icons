/**
 * <ani-settings> — settings gear. Hover or keyboard focus: turns one tooth
 * (45°). Press: turns further. `active` (applying / working): spins slowly.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — open
 * settings there — and leaves `active` alone.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniSettings extends AnimatedIcon {
  static defaultLabel = 'Settings';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    // .R: everything that turns or flips, so a style's filter on the <svg> (Ink's shadow) stays put
    '<g class="R"><path class="L" d="M10.18 5.66 10.44 3.14h3.12l.26 2.52 2.76 1.59 2.31-1.04 1.57 2.71-2.06 1.48v3.2l2.06 1.48-1.57 2.71-2.31-1.04-2.76 1.59-.26 2.52h-3.12l-.26-2.52-2.76-1.59-2.31 1.04-1.57-2.71 2.06-1.48v-3.2L3.54 8.92l1.57-2.71 2.31 1.04Z"/><path part="shape" d="M10.18 5.66 10.44 3.14h3.12l.26 2.52 2.76 1.59 2.31-1.04 1.57 2.71-2.06 1.48v3.2l2.06 1.48-1.57 2.71-2.31-1.04-2.76 1.59-.26 2.52h-3.12l-.26-2.52-2.76-1.59-2.31 1.04-1.57-2.71 2.06-1.48v-3.2L3.54 8.92l1.57-2.71 2.31 1.04Z"/>' +
    '<circle class="F" part="accent" cx="12" cy="12" r="3.25"/></g>';

  static styles = `
.R{transform-origin:12px 12px}
.R{transition:transform calc(.5s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
/* One tooth (45°) on keyboard focus, and on hover where it exists */
button:focus-visible .R{transform:rotate(45deg)}
@media (hover:hover){button:hover .R{transform:rotate(45deg)}}
button:active .R{transform:rotate(90deg);transition-duration:calc(.2s / var(--_speed))}
/* Working: a slow spin (name via a variable so reduced motion can swap it) */
:host([active]) .R{animation:var(--_an,ani-spin) calc(2s / var(--_speed)) linear infinite}
@keyframes ani-spin{to{transform:rotate(1turn)}}
${reduced((h) => `${h} .R{transition:none}`)}
`;
}

define('ani-settings', AniSettings);
