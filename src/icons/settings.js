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
    '<path part="shape" d="M10.2 5.2l.5-2.6h2.6l.5 2.6 1.7.7 2.2-1.5 1.9 1.9-1.5 2.2.7 1.7 2.6.5v2.6l-2.6.5-.7 1.7 1.5 2.2-1.9 1.9-2.2-1.5-1.7.7-.5 2.6h-2.6l-.5-2.6-1.7-.7-2.2 1.5-1.9-1.9 1.5-2.2-.7-1.7-2.6-.5v-2.6l2.6-.5.7-1.7-1.5-2.2 1.9-1.9 2.2 1.5Z"/>' +
    '<circle part="detail" cx="12" cy="12" r="3"/>';

  static styles = `
svg{transition:transform calc(.5s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
/* One tooth (45°) on keyboard focus, and on hover where it exists */
button:focus-visible svg{transform:rotate(45deg)}
@media (hover:hover){button:hover svg{transform:rotate(45deg)}}
button:active svg{transform:rotate(90deg);transition-duration:calc(.2s / var(--_speed))}
/* Working: a slow spin (name via a variable so reduced motion can swap it) */
:host([active]) svg{animation:var(--_an,ani-spin) calc(2s / var(--_speed)) linear infinite}
@keyframes ani-spin{to{transform:rotate(1turn)}}
${reduced((h) => `
  ${h} svg{transition:none}
  ${h}{--_an:ani-fade}
`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-settings', AniSettings);
