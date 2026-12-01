/**
 * <ani-eye> — show/hide password toggle. The icon shows the current state:
 * an open eye while the password is visible (`active`), a slashed eye while
 * hidden. Showing: the eye opens from a squint and the slash retracts.
 * Hiding: the slash strokes back through.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Show password".
 * Your code switches the input's type; the icon doesn't touch the field.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniEye extends AnimatedIcon {
  static defaultLabel = 'Show password';
  static defaultTrigger = 'click';

  static svg =
    '<g class="eye"><path part="shape" d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/>' +
    '<circle part="detail" cx="12" cy="12" r="2.5"/></g>' +
    '<path class="sl" part="accent" d="M4 4 20 20" pathLength="100"/>';

  static styles = `
.eye{transform-box:fill-box;transform-origin:center}
/* Hidden = offset 101 with a 102 gap: no zero-length dash touches the path, so no round-cap dot */
.sl{stroke-dasharray:100 102;stroke-dashoffset:0;transition:stroke-dashoffset calc(.25s / var(--_speed)) ease-out}
/* Shown: eye opens from a squint, slash retracts */
:host([active]) .eye{animation:ani-open calc(.3s / var(--_speed)) ease-out}
:host([active]) .sl{stroke-dashoffset:101}
@keyframes ani-open{from{transform:scaleY(.15)}}
${reduced((h) => `${h} .eye,${h} .sl{transition:none;animation:none}`)}
`;
}

define('ani-eye', AniEye);
