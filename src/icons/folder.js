/**
 * <ani-folder> — folder that opens, for tree views and file browsers. Opening:
 * the front panel tips forward and fills. Closing: it stands back up, empty.
 *
 * Default trigger="click": renders <button aria-expanded>, label "Folder" (name
 * the folder: label="src").
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniFolder extends AnimatedIcon {
  static defaultLabel = 'Folder';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  static svg =
    '<path part="shape" d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18Z"/>' +
    '<path class="fr" part="detail" d="M3 10.5h18V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18Z"/>';

  static styles = `
/* transparent, not the base fill:none: none → color can't interpolate, so the fill would snap */
.fr{fill:transparent;transform-origin:12px 19.5px;
  transition:calc(.3s / var(--_speed)) cubic-bezier(.3,1.3,.5,1);transition-property:transform,fill}
/* Open: the front tips forward from its bottom edge (a lean and a squash) and fills */
:host([active]) .fr{fill:currentColor;transform:skewX(-15deg) scale(.92,.85)}
${reduced((h) => `${h} .fr{transition:none}`)}
`;
}

define('ani-folder', AniFolder);
