/**
 * <ani-calendar> — date picker button. Opening: the binder rings hop and a
 * picked day pops in. Closing: the day fades away.
 *
 * Default trigger="click": renders <button aria-expanded>, label "Choose date".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniCalendar extends AnimatedIcon {
  static defaultLabel = 'Choose date';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  static svg =
    '<rect class="L" x="3.25" y="5" width="17.5" height="15.75" rx="3.75"/><rect part="shape" x="3.25" y="5" width="17.5" height="15.75" rx="3.75"/>' +
    '<path part="detail" d="M3.25 10.25h17.5"/><path class="rg" part="detail" d="M8 3.25v3.5M16 3.25v3.5"/>' +
    // Bold accent: the picked day; it pops again when the picker opens
    '<rect class="d F" part="accent" x="6.75" y="13.25" width="4" height="4" rx="1"/>';

  static styles = `
.d{transform-box:fill-box;transform-origin:center}
:host([active]) .d{animation:ani-pop calc(.3s / var(--_speed)) cubic-bezier(.3,1.6,.5,1)}
:host([active]) .rg{animation:ani-hop calc(.35s / var(--_speed)) ease-out}
@keyframes ani-hop{40%{transform:translateY(-1.5px)}}
@keyframes ani-pop{from{transform:scale(.3)}}
${reduced((h) => `${h} .d,${h} .rg{animation:none}`)}
`;
}

define('ani-calendar', AniCalendar);
