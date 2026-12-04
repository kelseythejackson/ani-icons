/**
 * AnimatedIcon — shared base class for every <ani-*> icon.
 *
 * Responsibilities (so individual icons only describe SVG + motion):
 *  - Shadow DOM with one shared constructable stylesheet per icon class
 *  - Customization: size / color / speed attributes → CSS custom properties
 *  - Trigger model: trigger="click" renders a real <button> (keyboard + focus
 *    for free); trigger="manual" renders a presentational wrapper and the app
 *    drives the `active` attribute. "hover", "in-view" and "loop" are also
 *    presentational, driven by the optional ani-icons/playback module through
 *    the AnimatedIcon.h hook (called on connect, disconnect and trigger change)
 *  - Accessibility: labels, aria-pressed / aria-expanded, decorative mode,
 *    prefers-reduced-motion (+ a per-instance `motion` override)
 */

/** Styles shared by all icons. Icons append their own via `static styles`. */
const BASE_CSS = `
:host{
  display:inline-flex;vertical-align:middle;flex:none;
  width:var(--ani-size,24px);height:var(--ani-size,24px);
  color:var(--ani-color,var(--_face-color,currentColor));
  --_speed:var(--ani-speed,1);
}
:host([hidden]){display:none}
/* Wrapper: a <span>, or the <button> in click mode (all:unset strips native button styles) */
.w{all:unset;display:block;width:100%;height:100%;position:relative}
/* button.w, not button: it must outrank .w's all:unset */
button.w{cursor:pointer;border-radius:var(--ani-focus-radius,4px);-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:2px solid var(--ani-focus-color,Highlight);outline-offset:2px}
button:disabled{cursor:not-allowed;opacity:.4}
svg{display:block;width:100%;height:100%;overflow:visible;fill:none;stroke:currentColor;
  --_sw:var(--ani-stroke,var(--_face-stroke,2.5));stroke-width:var(--_sw);stroke-linecap:round;stroke-linejoin:round;
  --_a:var(--ani-accent-color,currentColor)}
/* --_sw: the resolved stroke width, for strokes drawn thinner than the line (heart's burst ring) and the
   status add-on's check */
/* Bold accent: each icon's one accent element (.A line, .F solid, .H solid arrowhead).
   Matches the line unless --ani-accent-color is set */
.A,.H{stroke:var(--_a)}
.F,.H{fill:var(--_a)}
.F{stroke:none}
/* .D: a pathLength="100" stroke hidden as one dash offset out of view (the 102 gap means no
   zero-length dash touches the path, so no round-cap dot); icons draw it in with offset 0 */
.D{stroke-dasharray:100 102;stroke-dashoffset:101}
/* .L: the fill layer, a copy of the main outline under everything else in its group (it shares the
   outline's classes, so it moves and hides with it). Empty unless a style fills it (paper in Ink).
   !important: it beats the icon's own fill rules on those classes */
.L{fill:var(--_face-fill,none)!important;fill-opacity:1!important;stroke:none!important}
/* Reduced motion: looping icons name their animation via var(--_an, …), so this swaps in a
   gentle pulse for all of them (spinner defines its own ani-fade) */
@keyframes ani-fade{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){:host(:not([motion=full])){--_an:ani-fade}}
:host([motion=reduce]){--_an:ani-fade}
/* Every icon's "on" state takes --ani-active-color, accent included (so an accent set with
   --ani-accent-color doesn't stay behind in the old color). Set on the svg (not :host) so an outer
   color on the element can't override it; inherit = no change when the variable is unset */
:host([active]) svg{color:var(--ani-active-color,inherit);--_a:var(--ani-active-color,var(--ani-accent-color,currentColor))}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (forced-colors:active){svg,:host([active]) svg{color:CanvasText;--_a:currentColor}.L{visibility:hidden}}
`;

/**
 * Builds reduced-motion CSS that applies when EITHER the OS asks for it
 * (unless the instance opts out with motion="full") OR the instance forces
 * it with motion="reduce".
 * @param {(host: string) => string} rules  receives the :host selector prefix
 */
export const reduced = (rules) =>
  `@media (prefers-reduced-motion:reduce){${rules(':host(:not([motion=full]))')}}` + rules(':host([motion=reduce])');

const sheets = new WeakMap(); // one CSSStyleSheet per icon class, shared by all instances

export class AnimatedIcon extends HTMLElement {
  /** Inner SVG markup (viewBox 0 0 24 24). Override in subclasses. */
  static svg = '';
  /** Icon-specific CSS. Override in subclasses. */
  static styles = '';
  /** Accessible name used when no `label` attribute is given. */
  static defaultLabel = '';
  /** Default trigger: "click" (toggle button) or "manual" (app-controlled). */
  static defaultTrigger = 'manual';
  /**
   * ARIA state reflected from `active` when interactive; null = action button, no state.
   * @type {string | null}
   */
  static stateAttr = 'aria-pressed';
  /** Role used when non-interactive and labelled: "img", or a live region ("status", "alert"). */
  static role = 'img';
  // Optional `static announceWhenActive = true` (live-region roles only): keep the live
  // region empty until `active`, so the label is announced at that moment.
  // Left undeclared here (undefined = false) to save bytes in every icon.

  static observedAttributes = ['size', 'color', 'speed', 'active', 'label', 'trigger', 'disabled'];

  constructor() {
    super();
    const C = /** @type {typeof AnimatedIcon} */ (this.constructor);
    let sheet = sheets.get(C);
    if (!sheet) {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(BASE_CSS + C.styles);
      sheets.set(C, sheet);
    }
    // delegatesFocus: focusing the host (e.g. el.focus()) focuses the inner button.
    // A server-rendered (declarative) shadow root already exists: keep it, and its DOM.
    (this.shadowRoot || this.attachShadow({ mode: 'open', delegatesFocus: true })).adoptedStyleSheets = [sheet];
    // On the host: clicks inside are retargeted to it; #onClick checks they came from the wrapper
    this.addEventListener('click', (e) => this.#onClick(e));
  }

  connectedCallback() {
    // Hydrate server-rendered markup (ani-icons/ssr) in place, so animations already
    // running don't restart; otherwise render.
    // eslint-disable-next-line no-cond-assign -- caches the wrapper and branches in one expression (bytes count here)
    (this._w ||= this.shadowRoot.querySelector('.w')) ? this.#sync() : this.#render();
    AnimatedIcon.h?.(this);
  }

  disconnectedCallback() {
    AnimatedIcon.h?.(this);
  }

  attributeChangedCallback(name, oldVal, val) {
    if (!this._w || oldVal == val) return;
    // A removed size / color / speed takes its variable with it (a no-op for other attributes)
    val || this.style.removeProperty('--ani-' + name);
    if (name == 'trigger')
      (this.#render(), AnimatedIcon.h?.(this)); // switches button <-> span
    else this.#sync();
  }

  // ---- Reflected properties (attribute is the source of truth) ----
  // active, disabled, size, color, speed are generated below the class.
  get trigger() {
    return this.getAttribute('trigger') || this.constructor.defaultTrigger;
  }
  set trigger(v) {
    this.setAttribute('trigger', v);
  }
  /** `null` → default label; `""` → decorative (hidden from assistive tech). */
  get label() {
    return this.getAttribute('label') ?? this.constructor.defaultLabel;
  }
  set label(v) {
    v == null ? this.removeAttribute('label') : this.setAttribute('label', v);
  }

  /** Toggle `active` (respecting `disabled`). Returns the new state. */
  toggle(force) {
    if (!this.disabled) this.active = force ?? !this.active;
    return this.active;
  }

  #render() {
    const interactive = this.trigger == 'click';
    const tag = interactive ? 'button' : 'span';
    this.shadowRoot.innerHTML =
      `<${tag} class="w" part="wrapper"${interactive ? ' type="button"' : ''}>` +
      `<svg viewBox="0 0 24 24" part="svg" aria-hidden="true">${this.constructor.svg}</svg>` +
      `<span class="sr"></span></${tag}>`;
    this._w = /** @type {HTMLButtonElement} */ (this.shadowRoot.firstElementChild);
    this.#sync();
  }

  /** Push attribute state into CSS variables and ARIA. Cheap; runs on every change. */
  #sync() {
    const C = this.constructor;
    const w = this._w;
    const s = this.style;
    // Attributes win over inherited CSS variables; removing one restores the stylesheet value.
    // A bare number for size means px; any CSS length ("2rem", "1em") passes through.
    // Only set here: removal happens in attributeChangedCallback, so a variable set by hand
    // (style="--ani-size: 40px") isn't wiped on every sync.
    for (const p of ['size', 'color', 'speed']) {
      const v = this.getAttribute(p);
      v && s.setProperty('--ani-' + p, p == 'size' && +v ? v + 'px' : v);
    }

    const label = this.label;
    const sr = w.lastElementChild;
    let text = ''; // live-region text (role "status" only)
    for (const a of ['role', 'aria-label', 'aria-hidden', 'aria-pressed', 'aria-expanded']) w.removeAttribute(a);

    if (w.tagName == 'BUTTON') {
      // A control always needs a name; fall back to the default label.
      w.setAttribute('aria-label', label || C.defaultLabel);
      // stateAttr = null: an action button (copy, delete…) with no pressed/expanded state
      C.stateAttr && w.setAttribute(C.stateAttr, this.active + '');
      w.disabled = this.disabled;
    } else if (!label) {
      w.setAttribute('aria-hidden', 'true'); // label="" → purely decorative
    } else if (C.role != 'img' && this.trigger == 'manual') {
      // Live region ("status" / "alert"): text content is announced. Only when the app drives
      // the state (manual): a hover/in-view/loop icon is an image, or a loop would keep announcing.
      w.setAttribute('role', C.role);
      if (!C.announceWhenActive || this.active) text = label;
    } else {
      w.setAttribute('role', 'img');
      w.setAttribute('aria-label', label);
    }

    // Only write the live text when it changes, so unrelated updates
    // (size, color…) don't make screen readers announce it again.
    if (sr.textContent != text) sr.textContent = text;
  }

  #onClick(e) {
    if (this.trigger != 'click' || this.disabled || !e.composedPath().includes(this._w)) return;
    // Optional `static momentary = true`: every click means "on" (an action like
    // copy), instead of flipping. Undeclared here (undefined = false) to save bytes.
    const active = this.constructor.momentary || !this.active;
    // Cancelable so apps can run in "controlled" mode: preventDefault() and set `active` yourself.
    const ev = new CustomEvent('ani-toggle', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: { active },
    });
    // Optional `static action = true`: clicks fire the event but leave `active`
    // alone (the app owns it). Also undeclared here to save bytes.
    if (this.dispatchEvent(ev) && !this.constructor.action) this.active = active;
  }
}

// Generated reflected properties: booleans (active, disabled) and strings (size, color, speed, motion, target).
const proto = AnimatedIcon.prototype;
for (const p of ['active', 'disabled']) {
  Object.defineProperty(proto, p, {
    get() {
      return this.hasAttribute(p);
    },
    set(v) {
      this.toggleAttribute(p, !!v);
    },
  });
}
for (const p of ['size', 'color', 'speed', 'motion', 'target']) {
  Object.defineProperty(proto, p, {
    get() {
      return this.getAttribute(p);
    },
    set(v) {
      v == null ? this.removeAttribute(p) : this.setAttribute(p, v);
    },
  });
}

/** Register a tag once (safe if the module is loaded twice). */
export const define = (tag, ctor) => {
  if (!customElements.get(tag)) customElements.define(tag, ctor);
};
