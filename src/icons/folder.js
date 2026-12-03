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
    '<path class="L" d="M3.25 6.65A1.46 1.46 0 0 1 4.71 5.2h4.37l1.94 2.43h8.26a1.46 1.46 0 0 1 1.47 1.45v8.75a1.46 1.46 0 0 1-1.46 1.46H4.71a1.46 1.46 0 0 1-1.46-1.46Z"/><path part="shape" d="M3.25 6.65A1.46 1.46 0 0 1 4.71 5.2h4.37l1.94 2.43h8.26a1.46 1.46 0 0 1 1.47 1.45v8.75a1.46 1.46 0 0 1-1.46 1.46H4.71a1.46 1.46 0 0 1-1.46-1.46Z"/>' +
    '<path class="fr F" part="accent" d="M3.25 10.54h17.5v7.29a1.46 1.46 0 0 1-1.46 1.46H4.71a1.46 1.46 0 0 1-1.46-1.46Z"/>';

  static styles = `
/* Outlined in the line color over its accent fill, so it reads as the front when it tips */
.fr{stroke:currentColor;transform-origin:12px 19.29px;
  transition:transform calc(.3s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
/* Open: the front tips forward from its bottom edge (a lean and a squash) */
:host([active]) .fr{transform:skewX(-15deg) scale(.92,.85)}
${reduced((h) => `${h} .fr{transition:none}`)}
`;
}

define('ani-folder', AniFolder);
