/**
 * <ani-link> — copy link / share link button. Hover or keyboard focus: the two
 * halves of the chain pull apart a little. `active` (copying): they pull apart
 * and snap back together, on a loop.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — copy the
 * link there — and leaves `active` alone. With ani-icons/status, `track()` shows
 * copying → copied (a check) or failed.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniLink extends AnimatedIcon {
  static defaultLabel = 'Copy link';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<path class="a" part="shape" d="M10 13.5a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.6l-1.7 1.7"/>' +
    '<path class="z" part="shape" d="M14 10.5a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.6l1.7-1.7"/>';

  static styles = `
.a,.z{transition:transform calc(.25s / var(--_speed)) cubic-bezier(.3,1.5,.5,1)}
/* Hint: the halves pull apart on keyboard focus, and on hover where it exists */
button:focus-visible .a{transform:translate(1px,-1px)}
button:focus-visible .z{transform:translate(-1px,1px)}
@media (hover:hover){button:hover .a{transform:translate(1px,-1px)}button:hover .z{transform:translate(-1px,1px)}}
/* Copying: apart, then snap together (names via variables so reduced motion can swap in a pulse) */
:host([active]) .a{animation:var(--_an,ani-pa) calc(.9s / var(--_speed)) infinite}
:host([active]) .z{animation:var(--_an,ani-pz) calc(.9s / var(--_speed)) infinite}
@keyframes ani-pa{40%{transform:translate(2px,-2px)}60%,to{transform:none}}
@keyframes ani-pz{40%{transform:translate(-2px,2px)}60%,to{transform:none}}
${reduced((h) => `
  ${h} .a,${h} .z{transition:none}
  ${h}{--_an:ani-fade}
`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-link', AniLink);
