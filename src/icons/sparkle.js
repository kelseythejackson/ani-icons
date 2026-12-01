/**
 * <ani-sparkle> — AI / generate button. Hover or keyboard focus: the big sparkle
 * turns and grows a little. `active` (generating): it twinkles while the small
 * sparkles blink, on a loop.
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
    '<path class="s" part="shape" d="M10 5.5c.6 4.2 2.4 6.4 6.5 7-4.1.6-5.9 2.8-6.5 7-.6-4.2-2.4-6.4-6.5-7 4.1-.6 5.9-2.8 6.5-7Z"/>' +
    '<path class="m" part="detail" d="M18 4.5v4M16 6.5h4"/><path class="m" part="detail" d="M19 17.5v2M18 18.5h2"/>';

  static styles = `
.s{transform-origin:10px 12.5px;transition:transform calc(.3s / var(--_speed)) cubic-bezier(.3,1.5,.5,1)}
button:focus-visible .s{transform:rotate(15deg) scale(1.08)}
@media (hover:hover){button:hover .s{transform:rotate(15deg) scale(1.08)}}
/* Generating (names via a variable so reduced motion can swap in a gentle pulse) */
:host([active]) .s{animation:var(--_an,ani-tw) calc(1.2s / var(--_speed)) infinite}
:host([active]) .m{animation:var(--_an,ani-blink) calc(1.2s / var(--_speed)) infinite}
:host([active]) .m+.m{animation-delay:calc(.6s / var(--_speed))}
@keyframes ani-tw{50%{transform:rotate(45deg) scale(.8)}}
@keyframes ani-blink{50%{opacity:.15}}
${reduced((h) => `
  ${h} .s{transition:none}
  ${h}{--_an:ani-fade}
`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-sparkle', AniSparkle);
