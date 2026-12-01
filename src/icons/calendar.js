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
    '<rect part="shape" x="3" y="5" width="18" height="16" rx="2"/>' +
    '<path part="detail" d="M3 10h18"/><path class="rg" part="detail" d="M8 3v4M16 3v4"/>' +
    '<rect class="d" part="accent" x="7" y="13.5" width="3.5" height="3.5" rx=".5"/>';

  static styles = `
.d{fill:currentColor;opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.3);
  transition:calc(.3s / var(--_speed)) cubic-bezier(.3,1.6,.5,1)}
:host([active]) .d{opacity:1;transform:none}
:host([active]) .rg{animation:ani-hop calc(.35s / var(--_speed)) ease-out}
@keyframes ani-hop{40%{transform:translateY(-1.5px)}}
${reduced((h) => `${h} .d{transform:none;transition:opacity calc(.15s / var(--_speed))}${h} .rg{animation:none}`)}
`;
}

define('ani-calendar', AniCalendar);
