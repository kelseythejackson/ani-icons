/**
 * <ani-progress> — determinate progress ring. The arc fills clockwise from
 * 12 o'clock to `value` / `max`, easing between updates.
 *
 * Exposed as role="progressbar" with aria-valuemin/max/now and a label, so
 * screen readers read the percentage. For work of unknown length, use
 * <ani-spinner> instead.
 * Attributes: size, color, speed, label, value, max, motion.
 * Property: value (number).
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniProgress extends AnimatedIcon {
  static defaultLabel = 'Progress';
  static observedAttributes = [...AnimatedIcon.observedAttributes, 'value', 'max'];

  static svg =
    '<circle class="t" part="detail" cx="12" cy="12" r="9"/>' +
    // Rotated so the arc starts at 12 o'clock
    '<circle class="a" part="shape" cx="12" cy="12" r="9" pathLength="100" transform="rotate(-90 12 12)"/>';

  static styles = `
/* .t = track, .a = arc */
.t{opacity:var(--ani-track-opacity,.2)}
/* Only stroke-dashoffset ever changes on the arc, so "all" transitions are fine */
/* Hidden = offset 101 with a 102 gap: no zero-length dash touches the path, so no round-cap dot */
.a{stroke-dasharray:100 102;stroke-dashoffset:101;transition:calc(.4s / var(--_speed)) ease-out}
${reduced((h) => `${h} .a{transition:none}`)}
`;

  get value() { return +this.getAttribute('value') || 0; }
  set value(v) { this.setAttribute('value', v); }

  connectedCallback() {
    super.connectedCallback();
    this.#update();
  }

  attributeChangedCallback(name, oldVal, val) {
    super.attributeChangedCallback(name, oldVal, val);
    this.#update();
  }

  /** After the base sync: draw the arc and expose progressbar semantics. */
  #update() {
    const w = this._w;
    if (!w) return;
    // Percentage, clamped to 0–100
    const pct = Math.min(100, Math.max(0, (this.value / (+this.getAttribute('max') || 100)) * 100));
    w.firstChild.lastChild.style.strokeDashoffset = pct ? 100 - pct : 101; // svg > .a (arc); 101 = fully hidden, no cap dot
    if (w.hasAttribute('aria-hidden')) return; // label="" → decorative
    // Reported as a percentage: aria-valuemin/max default to 0/100 for progressbar,
    // and screen readers announce progress as a percentage anyway.
    w.setAttribute('role', 'progressbar');
    w.setAttribute('aria-valuenow', pct); // decimals are valid; screen readers round
  }
}

define('ani-progress', AniProgress);
