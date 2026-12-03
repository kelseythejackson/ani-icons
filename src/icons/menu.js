/**
 * <ani-menu> — hamburger that morphs into a close (×) icon.
 *
 * Default trigger="click": renders <button aria-expanded>. Point it at the
 * panel it opens with aria-controls on your side, or listen for `ani-toggle`.
 * The label stays constant ("Menu"); aria-expanded conveys open/closed, which
 * is the recommended pattern over swapping "Open menu"/"Close menu".
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniMenu extends AnimatedIcon {
  static defaultLabel = 'Menu';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-expanded';

  static svg =
    '<path class="l t" part="shape" d="M4.25 6h15.5"/>' +
    '<path class="l m A" part="accent" d="M4.25 12h15.5"/>' +
    '<path class="l b" part="shape" d="M4.25 18h15.5"/>';

  // Two-step morph. Animating `transform: translateY() rotate()` moves both at
  // once, so halfway the bars form a ">". The separate translate/rotate
  // properties are timed independently instead: each phase takes half of 350ms.
  // Opening: slide together (middle bar fades), then rotate into ×.
  // Closing: the reverse — un-rotate, then slide apart (middle bar returns).
  // The transition list on each state describes the trip INTO that state.
  static styles = `
.l{transform-box:fill-box;transform-origin:center;--_d:calc(.175s / var(--_speed));
  transition:rotate var(--_d) ease-in-out,translate var(--_d) var(--_d) ease-in-out,opacity var(--_d) var(--_d),scale var(--_d) var(--_d)}
:host([active]) .l{transition:translate var(--_d) ease-in-out,rotate var(--_d) var(--_d) ease-in-out,opacity var(--_d),scale var(--_d)}
/* Lines are 6 units apart */
:host([active]) .t{translate:0 6px;rotate:45deg}
:host([active]) .b{translate:0 -6px;rotate:-45deg}
:host([active]) .m{opacity:0;scale:.2 1}
${reduced((h) => `${h} .l{transition:none}`)}
`;
}

define('ani-menu', AniMenu);
