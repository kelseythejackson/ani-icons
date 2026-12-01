/**
 * <ani-chevron> — disclosure chevron for accordions, dropdowns and "show more".
 *
 * Default trigger="click": renders <button aria-expanded>. `active` = expanded.
 * direction="down" (default) points down and flips 180° to point up when
 * expanded; direction="right" points right and turns 90° to point down
 * (accordion / tree-row style). Inside a button that already has text, use
 * trigger="manual" label="" and set `active` from your code.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion, direction.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniChevron extends AnimatedIcon {
  static defaultLabel = 'Details';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  static svg = '<path part="shape" d="M6 9l6 6 6-6"/>';

  static styles = `
/* Slight overshoot so the flip reads as deliberate */
svg{transition:transform calc(.3s / var(--_speed)) cubic-bezier(.34,1.4,.64,1)}
:host([active]) svg{transform:rotate(180deg)}
:host([direction=right]) svg{transform:rotate(-90deg)}
:host([direction=right][active]) svg{transform:none}
${reduced((h) => `${h} svg{transition:none}`)}
`;
}

define('ani-chevron', AniChevron);
