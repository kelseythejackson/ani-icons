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

  static svg =
    // .R: everything that turns or flips, so a style's filter on the <svg> (Ink's shadow) stays put
    '<g class="R"><path part="shape" d="M6.25 9.25 12 15l5.75-5.75"/></g>';

  static styles = `
.R{transform-origin:12px 12px}
/* Slight overshoot so the flip reads as deliberate */
.R{transition:transform calc(.3s / var(--_speed)) cubic-bezier(.34,1.4,.64,1)}
:host([active]) .R{transform:rotate(180deg)}
:host([direction=right]) .R{transform:rotate(-90deg)}
:host([direction=right][active]) .R{transform:none}
${reduced((h) => `${h} .R{transition:none}`)}
`;
}

define('ani-chevron', AniChevron);
