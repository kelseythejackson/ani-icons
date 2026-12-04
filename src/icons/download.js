/**
 * <ani-download> — download button. Idle: arrow over a tray (nudges down on
 * hover/focus). `active` (downloading): the arrow repeatedly drops into the
 * tray. `done`: the arrow is replaced by a checkmark.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — start
 * the download there — and leaves `active` alone. Your code sets `active` while
 * downloading and `done` when finished.
 * Attributes: size, color, speed, label, active, done, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniDownload extends AnimatedIcon {
  static defaultLabel = 'Download';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true; // every click means "download"
  static action = true; // …and doesn't change `active`

  static svg =
    '<path class="L" d="M4.2 14.9v2.9a2 2 0 0 0 2 2h11.6a2 2 0 0 0 2-2v-2.9"/><path part="shape" d="M4.2 14.9v2.9a2 2 0 0 0 2 2h11.6a2 2 0 0 0 2-2v-2.9"/>' +
    '<g class="ar"><path part="detail" d="M12 4v8"/><path class="H" part="accent" d="M7.9 9.6 12 13.7l4.1-4.1Z"/></g>' +
    '<path class="ck A D" part="accent" d="M8.5 9.5l2.5 2.5 4.5-5" pathLength="100"/>';

  static styles = `
.ar{transition:calc(.2s / var(--_speed))}
/* Hidden at rest by the base .D dash. Success checks take --ani-success-color, else the accent */
.ck{stroke:var(--ani-success-color,var(--_a));transition:calc(.3s / var(--_speed)) ease-out}
/* Hover (where it exists) and keyboard focus: arrow nudges down */
button:focus-visible .ar{transform:translateY(1.5px)}
@media (hover:hover){button:hover .ar{transform:translateY(1.5px)}}
/* Downloading: arrow drops into the tray, again and again */
/* Name via a variable so reduced motion can swap in a gentle pulse */
:host([active]) .ar{animation:var(--_an,ani-drop) calc(1s / var(--_speed)) ease-in infinite}
@keyframes ani-drop{from{transform:translateY(-6px);opacity:0}30%,70%{opacity:1}to{transform:translateY(3px);opacity:0}}
/* Done: arrow out, check draws in */
:host([done]) .ar{opacity:0;animation:none}
:host([done]) .ck{stroke-dashoffset:0}
${reduced((h) => `${h} .ar,${h} .ck{transition:none}`)}
`;
}

define('ani-download', AniDownload);
