/**
 * <ani-sidebar> — show / hide sidebar toggle. Opening: the divider slides out
 * and the panel tints. Closing: it slides back in. Mirrors in right-to-left
 * contexts (the sidebar is on the right there).
 *
 * Default trigger="click": renders <button aria-expanded>, label "Sidebar".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniSidebar extends AnimatedIcon {
  static defaultLabel = 'Sidebar';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  static svg =
    // Bold accent: the panel, solid while open. .R: flips in RTL, so a style's filter on the <svg> (Ink's shadow) stays put
    '<g class="R"><rect class="L" x="3.25" y="4.25" width="17.5" height="15.5" rx="2.5"/><path class="pn F" part="accent" d="M5.75 4.25H10v15.5H5.75a2.5 2.5 0 0 1-2.5-2.5V6.75a2.5 2.5 0 0 1 2.5-2.5Z"/>' +
    '<rect part="shape" x="3.25" y="4.25" width="17.5" height="15.5" rx="2.5"/>' +
    '<path class="dv" part="detail" d="M10 4.25v15.5"/></g>';

  static styles = `
.R{transform-origin:12px 12px}
:host(:dir(rtl)) .R{transform:scaleX(-1)}
.pn{opacity:0;transform-origin:3.25px 12px;transform:scaleX(.6)}
.dv{transform:translateX(-3px)}
.pn,.dv{transition:calc(.3s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
:host([active]) .pn{opacity:1;transform:none}
:host([active]) .dv{transform:none}
${reduced((h) => `${h} .pn,${h} .dv{transition:none}`)}
`;
}

define('ani-sidebar', AniSidebar);
