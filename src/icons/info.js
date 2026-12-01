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
    '<circle class="o" part="shape" cx="12" cy="12" r="9"/>' +
    // A filled dot (a stroke wider than the circle leaves a hole when drawn as an image: exports)
    '<g class="i"><path part="detail" d="M12 11v5.5"/><circle part="detail" cx="12" cy="7.5" r="1.25"/></g>';

  static styles = `
.i circle{fill:currentColor;stroke:none}
.o{fill:currentColor;fill-opacity:0;transition:fill-opacity calc(.2s / var(--_speed))}
:host([active]) .o{fill-opacity:.15}
:host([active]) .i{animation:ani-hop calc(.4s / var(--_speed)) cubic-bezier(.3,1.4,.5,1)}
@keyframes ani-hop{40%{transform:translateY(-2px)}}
${reduced((h) => `${h} .o,${h} .i{transition:none;animation:none}`)}
`;
}

define('ani-info', AniInfo);
