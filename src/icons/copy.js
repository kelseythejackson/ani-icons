/**
 * <ani-copy> — copy-to-clipboard button. The two sheets shrink away and a
 * checkmark draws in, then it reverts on its own after `duration` ms.
 *
 * It's an action, not a toggle: every click fires `ani-toggle` with
 * { active: true } (the app does the actual copy). `active` = "showing copied".
 * The button keeps a constant label ("Copy"); a separate live region outside
 * the button announces `active-label` ("Copied") each time it turns on.
 * Attributes: size, color, speed, label, active-label, duration, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniCopy extends AnimatedIcon {
  static defaultLabel = 'Copy';
  static defaultTrigger = 'click';
  static momentary = true;
  static stateAttr = null; // an action, not a toggle

  static svg =
    '<g class="s"><path class="L" d="M5.25 15.25a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2"/><rect class="L" x="8.5" y="8.5" width="12.25" height="12.25" rx="2.5"/><path part="shape" d="M5.25 15.25a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2"/>' +
    '<rect part="shape" x="8.5" y="8.5" width="12.25" height="12.25" rx="2.5"/>' +
    '<rect class="F" part="accent" x="11.5" y="11.5" width="6.25" height="6.25" rx="1"/></g>' +
    '<path class="k A D" part="accent" d="M6 12.5l4 4 8-9" pathLength="100"/>';

  // The check is a success check: it takes --ani-success-color, else the accent (like ani-icons/status's)
  static styles = `
/* Going back to "copy": check undraws at once, sheets return after a beat */
.s{transform-origin:center;transform-box:fill-box;transition:calc(.2s / var(--_speed)) calc(.1s / var(--_speed))}
/* Hidden at rest by the base .D dash */
.k{stroke:var(--ani-success-color,var(--_a));transition:stroke-dashoffset calc(.2s / var(--_speed))}
/* Copied: sheets shrink away, then the check draws in */
:host([active]) .s{opacity:0;transform:scale(.6);transition-delay:0s}
:host([active]) .k{stroke-dashoffset:0;transition:stroke-dashoffset calc(.25s / var(--_speed)) calc(.12s / var(--_speed))}
${reduced((h) => `${h} .s,${h} .k{transition:none}`)}
`;

  connectedCallback() {
    super.connectedCallback();
    this.#update();
  }

  attributeChangedCallback(name, oldVal, val) {
    super.attributeChangedCallback(name, oldVal, val);
    this.#update();
    if (name == 'active' && val != null) this.#arm();
  }

  // A repeat copy while the check is showing changes no attribute, so it's
  // handled here: restart the timer, and clear then restore the live text so
  // screen readers announce it again.
  // (`active` is generated on the base prototype in base.js, so `super` reaches it; the checker can't see that)
  get active() {
    // @ts-expect-error -- see above
    return super.active;
  }
  set active(v) {
    // @ts-expect-error -- see above
    if (!v || !super.active) super.active = v;
    else if (this._l?.textContent) {
      this.#arm();
      this._l.textContent = '';
      setTimeout(() => this.#update(), 100);
    } else this.#arm();
  }

  /** Revert after `duration` ms (restarting any running timer). */
  #arm() {
    clearTimeout(this._t);
    this._t = setTimeout(() => (this.active = false), +this.getAttribute('duration') || 1500);
  }

  #update() {
    const w = this._w;
    if (!w) return;
    // Live region as a sibling of the button (content inside a button is
    // presentational, so a region there wouldn't be announced). Created before
    // it has text, and re-attached if a trigger change re-rendered the shadow root.
    const live = (this._l ||= Object.assign(document.createElement('span'), { className: 'sr', role: 'status' }));
    if (!live.isConnected) this.shadowRoot.append(live);
    const text = this.active && this.label ? this.getAttribute('active-label') || 'Copied' : '';
    if (live.textContent != text) live.textContent = text;
  }
}

define('ani-copy', AniCopy);
