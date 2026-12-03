/**
 * <ani-check> — success checkmark. A circle draws itself, the tick strokes in,
 * then the mark gives a small pop.
 *
 * Default trigger="manual": set `active` when the action succeeds. It's a polite
 * live region whose text ("Success") is added only when `active` turns on, so
 * screen readers announce the success at that moment.
 * With trigger="click" it becomes a "mark complete" toggle (<button aria-pressed>)
 * and the circle stays faintly visible while off.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniCheck extends AnimatedIcon {
  static defaultLabel = 'Success';
  static role = 'status';
  static announceWhenActive = true;

  static svg =
    // Rotated so the circle starts drawing from 12 o'clock
    '<circle class="c D" part="shape" cx="12" cy="12" r="8.75" pathLength="100" transform="rotate(-90 12 12)"/>' +
    '<path class="t A D" part="accent" d="M8.25 12.5l2.6 2.6 4.9-5.2" pathLength="100"/>';

  static styles = `
/* Hidden at rest: each stroke is one dash, offset fully out of view (base .D) */
:host([active]) .c,:host([active]) .t{stroke-dashoffset:0}
:host([active]) .c{animation:ani-draw calc(.4s / var(--_speed)) ease-out both}
:host([active]) .t{animation:ani-draw calc(.3s / var(--_speed)) calc(.3s / var(--_speed)) ease-out both}
:host([active]) svg{animation:ani-pop calc(.3s / var(--_speed)) calc(.55s / var(--_speed)) ease-out}
/* As a toggle, show a faint circle while off so there's something to press */
:host([trigger=click]:not([active])) .c{stroke-dashoffset:0;opacity:.35}
@keyframes ani-draw{from{stroke-dashoffset:101}}
@keyframes ani-pop{50%{transform:scale(1.12)}}
${reduced((h) => `${h} .c,${h} .t,${h} svg{animation:none}`)}
`;
}

define('ani-check', AniCheck);
