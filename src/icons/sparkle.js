/**
 * <ani-sparkle> — AI / generate button. Hover or keyboard focus: the big sparkle
 * turns and grows a little. `active` (generating): it twinkles while the small
 * sparkle blinks, on a loop.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — start
 * generating there — and leaves `active` alone. With ani-icons/status, `track()`
 * shows generating → done (a check) or failed.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniSparkle extends AnimatedIcon {
  static defaultLabel = 'Generate';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    // Bold accent: the big sparkle, solid
    '<path class="s H" part="accent" d="M10.06 5.68c.58 4.08 2.33 6.22 6.32 6.8-3.99.58-5.73 2.72-6.32 6.8-.58-4.08-2.33-6.22-6.32-6.8 3.99-.58 5.73-2.72 6.32-6.8Z"/>' +
    '<path class="m" part="detail" d="M17.83 3.98v4.13M15.79 6.07h4.08"/>';

  static styles = `
.s{transform-origin:10.06px 12.48px;transition:transform calc(.3s / var(--_speed)) cubic-bezier(.3,1.5,.5,1)}
button:focus-visible .s{transform:rotate(15deg) scale(1.08)}
@media (hover:hover){button:hover .s{transform:rotate(15deg) scale(1.08)}}
/* Generating (names via a variable so reduced motion can swap in a gentle pulse) */
:host([active]) .s{animation:var(--_an,ani-tw) calc(1.2s / var(--_speed)) infinite}
:host([active]) .m{animation:var(--_an,ani-blink) calc(1.2s / var(--_speed)) infinite}
@keyframes ani-tw{50%{transform:rotate(45deg) scale(.8)}}
@keyframes ani-blink{50%{opacity:.15}}
${reduced((h) => `${h} .s{transition:none}`)}
`;
}

define('ani-sparkle', AniSparkle);
