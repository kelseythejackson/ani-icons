/**
 * <ani-info> — info button that opens a toggletip or help panel. Opening: the
 * "i" hops and the circle tints. Closing: the tint fades.
 *
 * Default trigger="click": renders <button aria-expanded>, label "More info".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniInfo extends AnimatedIcon {
  static defaultLabel = 'More info';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  static svg =
    '<circle class="o L" cx="12" cy="12" r="8.75"/><circle class="o" part="shape" cx="12" cy="12" r="8.75"/>' +
    '<g class="i"><path class="A" part="accent" d="M12 11.25V16"/><circle class="F" part="accent" cx="12" cy="7.75" r="1.35"/></g>';

  static styles = `
.o{fill:currentColor;fill-opacity:0;transition:fill-opacity calc(.2s / var(--_speed))}
:host([active]) .o{fill-opacity:.15}
:host([active]) .i{animation:ani-hop calc(.4s / var(--_speed)) cubic-bezier(.3,1.4,.5,1)}
@keyframes ani-hop{40%{transform:translateY(-2px)}}
${reduced((h) => `${h} .o,${h} .i{transition:none;animation:none}`)}
`;
}

define('ani-info', AniInfo);
