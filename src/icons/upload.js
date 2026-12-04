/**
 * <ani-upload> — upload button. Idle: arrow over a tray (nudges up on
 * hover/focus). `active` (uploading): the arrow repeatedly rises out of the
 * tray. `done`: the arrow is replaced by a checkmark.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — open the
 * file picker or start the upload there — and leaves `active` alone. Your code
 * sets `active` while uploading and `done` when finished.
 * Attributes: size, color, speed, label, active, done, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniUpload extends AnimatedIcon {
  static defaultLabel = 'Upload';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true; // every click means "upload"
  static action = true; // …and doesn't change `active`

  static svg =
    '<path class="L" d="M4.25 15v2.75a2 2 0 0 0 2 2h11.5a2 2 0 0 0 2-2V15"/><path part="shape" d="M4.25 15v2.75a2 2 0 0 0 2 2h11.5a2 2 0 0 0 2-2V15"/>' +
    // Bold accent: the solid arrowhead
    '<g class="ar"><path part="detail" d="M12 14V7"/><path class="H" part="accent" d="M7.9 8.35 12 4.25l4.1 4.1Z"/></g>' +
    '<path class="ck A D" part="accent" d="M8.5 9.5l2.5 2.5 4.5-5" pathLength="100"/>';

  static styles = `
.ar{transition:calc(.2s / var(--_speed))}
/* Hidden at rest by the base .D dash. Success checks take --ani-success-color, else the accent */
.ck{stroke:var(--ani-success-color,var(--_a));transition:calc(.3s / var(--_speed)) ease-out}
/* Hover (where it exists) and keyboard focus: arrow nudges up */
button:focus-visible .ar{transform:translateY(-1.5px)}
@media (hover:hover){button:hover .ar{transform:translateY(-1.5px)}}
/* Uploading: arrow rises out of the tray, again and again (name via a variable so
   reduced motion can swap in a gentle pulse) */
:host([active]) .ar{animation:var(--_an,ani-rise) calc(1s / var(--_speed)) ease-out infinite}
@keyframes ani-rise{from{transform:translateY(5px);opacity:0}30%,70%{opacity:1}to{transform:translateY(-4px);opacity:0}}
/* Done: arrow out, check draws in */
:host([done]) .ar{opacity:0;animation:none}
:host([done]) .ck{stroke-dashoffset:0}
${reduced((h) => `${h} .ar,${h} .ck{transition:none}`)}
`;
}

define('ani-upload', AniUpload);
