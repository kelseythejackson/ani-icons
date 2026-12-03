/**
 * <ani-play> — play button that morphs into pause. `active` = playing.
 *
 * The play triangle shrinks away as the two pause bars grow in (and back).
 * Each glyph is an outline with a solid accent fill under it.
 *
 * Accessibility: media buttons conventionally name the action ("Play" /
 * "Pause") instead of exposing a pressed state, so this icon swaps its label
 * and omits aria-pressed. `label` names the play action, `active-label` the
 * pause action.
 * Attributes: size, color, speed, label, active-label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniPlay extends AnimatedIcon {
  static defaultLabel = 'Play';
  static defaultTrigger = 'click';
  static stateAttr = null; // label swap instead of aria-pressed
  static observedAttributes = [...AnimatedIcon.observedAttributes, 'active-label'];

  // Solid accent under an ink outline. The fill is two rects (x 5–12 and 12–19, y 4.75–19.25)
  // clip-path morphing between the triangle's halves (tip at 19,12, split at x=12) and the
  // pause bars (x 5–10 and 14–19); the play and pause outlines cross-fade over them.
  static svg =
    '<path class="p L" d="M7.25 4.75v14.5L19 12Z"/><path class="p" part="shape" d="M7.25 4.75v14.5L19 12Z"/>' +
    '<g class="z" part="shape"><rect x="5" y="4.75" width="5" height="14.5" rx="1.5"/><rect x="14" y="4.75" width="5" height="14.5" rx="1.5"/></g>';

  static styles = `
/* Bold accent: each glyph's fill, under its own outline. 50% = the view box center */
svg *{fill:var(--_a);transform-origin:50%;transition:calc(.3s / var(--_speed)) cubic-bezier(.65,0,.35,1)}
/* Playing: the triangle shrinks away as the bars grow in */
.z,:host([active]) .p{opacity:0;scale:.5}
:host([active]) .z{opacity:1;scale:1}
${reduced((h) => `${h} svg *{transition:none}`)}
`;

  // `active-label` is attribute-only (no JS property): frameworks set hyphenated
  // names as attributes anyway, and it keeps this icon within its size budget.

  connectedCallback() {
    super.connectedCallback();
    this.#labels();
  }

  attributeChangedCallback(name, oldVal, val) {
    super.attributeChangedCallback(name, oldVal, val);
    this.#labels();
  }

  /** After the base sync: name the current action. */
  #labels() {
    const w = this._w;
    if (!w || w.hasAttribute('aria-hidden')) return; // label="" (decorative) stays hidden
    w.setAttribute('aria-label', this.active ? this.getAttribute('active-label') || 'Pause' : this.label || 'Play');
  }
}

define('ani-play', AniPlay);
