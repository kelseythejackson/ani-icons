/**
 * <ani-mail> — email button or link. Hover or keyboard focus: the envelope's
 * flap flips open.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — compose
 * there — and leaves `active` alone. Inside a mailto: link (decorative), drive
 * the flap from outside with `--ani-nudge: 1`, e.g. `a:hover ani-mail { --ani-nudge: 1 }`.
 * Attributes: size, color, speed, label, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniMail extends AnimatedIcon {
  static defaultLabel = 'Email';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true;
  static action = true;

  static svg =
    '<rect part="shape" x="3" y="5.5" width="18" height="13" rx="2"/>' +
    // The fold inside, and the flap on top of it: identical at rest, the flap lifts away when open
    '<path part="detail" d="M3.5 6.5 12 13l8.5-6.5"/><path class="fl" part="detail" d="M3.5 6.5 12 13l8.5-6.5"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
/* Open: the flap flips up over the top edge (passing through flat), uncovering the fold */
.fl{transform-origin:12px 6.5px;transform:scaleY(calc(1 - var(--ani-nudge,0) * 1.6));
  transition:transform calc(.35s / var(--_speed)) ease-in-out}
${reduced((h) => `${h} .fl{transition:none}`)}
`;
}

define('ani-mail', AniMail);
