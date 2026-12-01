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
    '<path part="shape" d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>' +
    '<path class="ar" part="detail" d="M12 14V4M7.5 8.5 12 4l4.5 4.5"/>' +
    '<path class="ck" part="accent" d="M8.5 9.5l2.5 2.5 4.5-5" pathLength="100"/>';

  static styles = `
.ar{transition:calc(.2s / var(--_speed))}
/* Hidden = offset 101 with a 102 gap: no zero-length dash touches the path, so no round-cap dot */
.ck{stroke-dasharray:100 102;stroke-dashoffset:101;transition:calc(.3s / var(--_speed)) ease-out}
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
${reduced((h) => `
  ${h} .ar,${h} .ck{transition:none}
  ${h}{--_an:ani-fade}
`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-upload', AniUpload);
