/**
 * <ani-trash> — delete button. On hover or keyboard focus the lid lifts and
 * tilts open; on press it drops shut.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — delete
 * there — and leaves `active` alone. `active` is app-controlled and holds the
 * lid open (e.g. while a dragged item is over the bin, or a confirm step is up).
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniTrash extends AnimatedIcon {
  static defaultLabel = 'Delete';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true; // every click means "delete"
  static action = true; // …and doesn't change `active`

  static svg =
    '<g class="lid"><path part="detail" d="M4 7h16M10 4h4"/></g>' +
    '<path part="shape" d="M6 7l1 13h10l1-13M10 11v5M14 11v5"/>';

  static styles = `
/* Lid hinges at its right end (19,7) */
.lid{transform-box:view-box;transform-origin:19px 7px;transition:transform calc(.25s / var(--_speed)) cubic-bezier(.34,1.5,.64,1)}
:host([active]) .lid,button:focus-visible .lid{transform:translateY(-1.5px) rotate(-18deg)}
/* Hover only where hovering exists, so the lid doesn't stick open after a tap */
@media (hover:hover){button:hover .lid{transform:translateY(-1.5px) rotate(-18deg)}}
/* Press: lid drops shut fast */
button:active .lid{transform:none;transition-duration:calc(.08s / var(--_speed))}
${reduced((h) => `${h} .lid{transition:none}`)}
`;
}

define('ani-trash', AniTrash);
