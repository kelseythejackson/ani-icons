/**
 * <ani-thumbs> — thumbs-up toggle, for feedback ("Was this helpful?") and
 * reactions. Turning on: the hand tilts up with a bounce and fills. Turning off:
 * the fill fades out.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Helpful".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniThumbs extends AnimatedIcon {
  static defaultLabel = 'Helpful';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    // Bold accent: the cuff, solid under its outline
    '<g class="t"><path class="h L" d="M7.14 10.06l3.89-6.8a1.94 1.94 0 0 1 2.92 1.94l-.97 3.89h5.83a1.94 1.94 0 0 1 1.94 2.24l-1.17 6.8a1.94 1.94 0 0 1-1.94 1.65H7.14Z"/><path class="F" part="accent" d="M7.14 10.06H4.22a.97.97 0 0 0-.97.97v7.78a.97.97 0 0 0 .97.97h2.92Z"/>' +
    '<path class="h" part="shape" d="M7.14 10.06l3.89-6.8a1.94 1.94 0 0 1 2.92 1.94l-.97 3.89h5.83a1.94 1.94 0 0 1 1.94 2.24l-1.17 6.8a1.94 1.94 0 0 1-1.94 1.65H7.14Z"/>' +
    '<path part="detail" d="M7.14 10.06H4.22a.97.97 0 0 0-.97.97v7.78a.97.97 0 0 0 .97.97h2.92Z"/></g>';

  static styles = `
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.h{fill:transparent;transition:fill calc(.2s / var(--_speed))}
/* Pivot at the wrist */
.t{transform-origin:5px 20px}
:host([active]) .h{fill:currentColor}
:host([active]) .t{animation:ani-up calc(.45s / var(--_speed)) cubic-bezier(.3,1.4,.5,1)}
@keyframes ani-up{40%{transform:rotate(-14deg) translateY(-1px)}}
button:active .t{transform:scale(.9)}
${reduced((h) => `${h} .h,${h} .t{transition:none;animation:none}`)}
`;
}

define('ani-thumbs', AniThumbs);
