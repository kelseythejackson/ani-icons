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

  // The solid flap sits under the rect and the fold line; it lifts away when open
  static svg =
    '<rect class="L" x="3.25" y="5.5" width="17.5" height="13" rx="2.75"/><path class="fl F" part="accent" d="M5.5 7.25h13L12 12.25Z"/>' +
    '<rect part="shape" x="3.25" y="5.5" width="17.5" height="13" rx="2.75"/>' +
    '<path part="detail" d="M4.25 7 12 12.75 19.75 7"/>';

  static styles = `
/* Hover and focus set the same switch --ani-nudge sets from outside */
button:focus-visible{--ani-nudge:1}
@media (hover:hover){button:hover{--ani-nudge:1}}
/* Open: the solid flap (under the fold line) flips up over the top edge, passing through flat */
.fl{transform-origin:12px 7.25px;transform:scaleY(calc(1 - var(--ani-nudge,0) * 1.6));
  transition:transform calc(.35s / var(--_speed)) ease-in-out}
${reduced((h) => `${h} .fl{transition:none}`)}
`;
}

define('ani-mail', AniMail);
