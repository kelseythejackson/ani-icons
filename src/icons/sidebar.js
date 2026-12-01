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
    '<rect class="pn" part="accent" x="3" y="4" width="7" height="16" rx="2"/>' +
    '<rect part="shape" x="3" y="4" width="18" height="16" rx="2"/>' +
    '<path class="dv" part="detail" d="M10 4v16"/>';

  static styles = `
:host(:dir(rtl)) svg{transform:scaleX(-1)}
.pn{stroke:none;fill:currentColor;opacity:0;transform-origin:3px 12px;transform:scaleX(.6)}
.dv{transform:translateX(-3px)}
.pn,.dv{transition:calc(.3s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
:host([active]) .pn{opacity:.25;transform:none}
:host([active]) .dv{transform:none}
${reduced((h) => `${h} .pn,${h} .dv{transition:none}`)}
`;
}

define('ani-sidebar', AniSidebar);
