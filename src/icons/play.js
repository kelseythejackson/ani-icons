/**
 * <ani-play> — play button that morphs into pause. `active` = playing.
 *
 * The play triangle is drawn as two halves (left trapezoid, right tip); each
 * half's clip-path polygon reshapes into one pause bar. Matching vertex counts
 * let the browser interpolate the shapes smoothly.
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

  // Halves of a triangle spanning x 6–20, y 4–20 (tip at 20,12), split at x=12.
  static svg = '<rect class="p l" part="shape" x="6" y="4" width="6" height="16"/><rect class="p r" part="shape" x="12" y="4" width="8" height="16"/>';

  static styles = `
.p{fill:currentColor;stroke:none;transition:clip-path calc(.3s / var(--_speed)) cubic-bezier(.65,0,.35,1)}
/* Play: polygons as % of each rect's own box (exact split point is 21.4% / 78.6%) */
.l{clip-path:polygon(0 0,100% 21%,100% 79%,0 100%)}
.r{clip-path:polygon(0 21%,100% 50%,100% 50%,0 79%)}
/* Pause: two 4-unit bars (x 6–10 and 14–18) */
:host([active]) .l{clip-path:polygon(0 0,67% 0,67% 100%,0 100%)}
:host([active]) .r{clip-path:polygon(25% 0,75% 0,75% 100%,25% 100%)}
${reduced((h) => `${h} .p{transition:none}`)}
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
