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
    // Bold accent: the lid
    '<path class="L" d="M6.17 7.14l.97 12.64h9.72l.97-12.64M10.06 11.03v4.86M13.94 11.03v4.86"/><g class="lid"><path class="A" part="accent" d="M4.25 7h15.5M10 3.75h4"/></g>' +
    '<path part="shape" d="M6.17 7.14l.97 12.64h9.72l.97-12.64M10.06 11.03v4.86M13.94 11.03v4.86"/>';

  static styles = `
/* Lid hinges at its right end (19.75,7) */
.lid{transform-box:view-box;transform-origin:19.75px 7px;transition:transform calc(.25s / var(--_speed)) cubic-bezier(.34,1.5,.64,1)}
:host([active]) .lid,button:focus-visible .lid{transform:translateY(-1.5px) rotate(-18deg)}
/* Hover only where hovering exists, so the lid doesn't stick open after a tap */
@media (hover:hover){button:hover .lid{transform:translateY(-1.5px) rotate(-18deg)}}
/* Press: lid drops shut fast */
button:active .lid{transform:none;transition-duration:calc(.08s / var(--_speed))}
${reduced((h) => `${h} .lid{transition:none}`)}
`;
}

define('ani-trash', AniTrash);
