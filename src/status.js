/**
 * ani-icons/status — async states for the action icons (cart, comment, copy, download,
 * link, location, refresh, rocket, send, share, sparkle, trash, upload): pending → success or error, shown, announced, then back to rest.
 * Import it once: `import 'ani-icons/status'`.
 *
 *   await sendIcon.track(fetch('/api/send', …));        // drives the states from a promise
 *   <ani-send status="pending">                          // or set the state yourself
 *
 *   pending  the icon's own busy motion (download drops, upload rises, refresh spins,
 *            send flies, share draws its links, trash holds its lid open, an item drops
 *            into the cart, comment's dots type, link's halves snap together,
 *            location's pin bounces, the sparkle twinkles,
 *            the rocket shakes); aria-busy; repeat clicks are ignored
 *   success  a check: download's, upload's and copy's own, or a shared one that draws in
 *            while the glyph shrinks away (cart, comment, link, location, refresh, rocket, send, share, sparkle,
 *            trash)
 *   error    a short shake in --ani-error-color
 *
 * Each state is announced ("Sending…", "Sent", "Couldn't send"; errors assertively).
 * Override the text per call (track(p, { success: 'Message sent' })) or with the
 * pending-label / success-label / error-label attributes.
 */
import { AnimatedIcon, reduced } from './base.js';

// Per icon: what pending and success look like natively, and the default announcements
const ICONS = {
  'ANI-CART': { pending: 'active', texts: ['Adding to cart…', 'Added to cart', "Couldn't add to cart"] },
  'ANI-COMMENT': { pending: 'active', texts: ['Posting…', 'Posted', "Couldn't post"] },
  'ANI-LOCATION': { pending: 'active', texts: ['Locating…', 'Location found', "Couldn't get your location"] },
  'ANI-SPARKLE': { pending: 'active', texts: ['Generating…', 'Done', "Couldn't generate"] },
  'ANI-ROCKET': { pending: 'active', texts: ['Deploying…', 'Deployed', "Couldn't deploy"] },
  'ANI-LINK': { pending: 'active', texts: ['Copying link…', 'Link copied', "Couldn't copy link"] },
  'ANI-COPY': { success: 'active', texts: ['', '', "Couldn't copy"] }, // copy announces "Copied" itself
  'ANI-DOWNLOAD': { pending: 'active', success: 'done', texts: ['Downloading…', 'Downloaded', 'Download failed'] },
  'ANI-REFRESH': { pending: 'active', texts: ['Refreshing…', 'Up to date', "Couldn't refresh"] },
  'ANI-SEND': { pending: 'active', texts: ['Sending…', 'Sent', "Couldn't send"] },
  'ANI-SHARE': { pending: 'active', texts: ['Sharing…', 'Shared', "Couldn't share"] },
  'ANI-TRASH': { pending: 'active', texts: ['Deleting…', 'Deleted', "Couldn't delete"] },
  'ANI-UPLOAD': { pending: 'active', success: 'done', texts: ['Uploading…', 'Uploaded', 'Upload failed'] },
};
const STATES = ['pending', 'success', 'error'];

// Shared visuals, added to an icon's shadow root the first time it gets a status
const STATUS_CSS = `
.ani-ok{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;pointer-events:none;
  stroke:var(--ani-success-color,var(--_a));stroke-width:var(--_sw);stroke-linecap:round;stroke-linejoin:round}
.ani-ok path{stroke-dasharray:100 102;stroke-dashoffset:101;transition:stroke-dashoffset calc(.3s / var(--_speed)) calc(.12s / var(--_speed)) ease-out}
.w[data-s=success] .ani-ok path{stroke-dashoffset:0}
.w[data-s=success]:has(>.ani-ok)>svg:not(.ani-ok){animation:ani-out calc(.2s / var(--_speed)) ease-in forwards}
.w.ani-back>svg:not(.ani-ok){animation:ani-in calc(.25s / var(--_speed)) ease-out}
.w[data-s=error]>svg:not(.ani-ok){color:var(--ani-error-color,#d92d20);animation:ani-err calc(.4s / var(--_speed)) ease-in-out}
@keyframes ani-out{to{opacity:0;scale:.5}}
@keyframes ani-in{from{opacity:0;scale:.5}}
@keyframes ani-err{20%,60%{translate:-1.5px}40%,80%{translate:1.5px}}
/* Windows High Contrast: system colors, like the rest of the icon (the error still shakes) */
@media (forced-colors:active){.ani-ok{stroke:CanvasText}.w[data-s=error]>svg:not(.ani-ok){color:CanvasText}}
${reduced((h) => `${h} .ani-ok path{transition:none}${h} .w[data-s=success]>svg:not(.ani-ok),${h} .w.ani-back>svg:not(.ani-ok){animation-duration:1ms}${h} .w[data-s=error]>svg:not(.ani-ok){animation:none}`)}
`;
let sheet;
const css = () => {
  if (!sheet) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(STATUS_CSS);
  }
  return sheet;
};

const owned = new WeakMap(); // el → attributes this module set (so a reset only undoes its own)
const shown = new WeakMap(); // el → the status last applied (to announce transitions only)
const calls = new WeakMap(); // el → the latest track() call; older ones stop driving the state
const texts = new WeakMap(); // el → per-call announcement overrides
const watched = new WeakSet();
const observer = new MutationObserver((records) => records.forEach((r) => apply(r.target)));

/** The status as an attribute-backed property. */
Object.defineProperty(AnimatedIcon.prototype, 'status', {
  get() {
    return STATES.includes(this.getAttribute('status')) ? this.getAttribute('status') : null;
  },
  set(v) {
    v ? this.setAttribute('status', v) : this.removeAttribute('status');
  },
  configurable: true,
});

/** Reflect the status attribute into the icon: native attributes, overlay, ARIA, announcement. */
function apply(el) {
  const cfg = ICONS[el.tagName];
  const w = el._w;
  if (!cfg || !w) return;
  const root = el.shadowRoot;
  if (!root.adoptedStyleSheets.includes(css())) root.adoptedStyleSheets = [...root.adoptedStyleSheets, css()];
  const status = el.status;
  const mine = owned.get(el) ?? new Set();
  const want = new Set(
    status == 'pending' && cfg.pending ? [cfg.pending] : status == 'success' && cfg.success ? [cfg.success] : [],
  );
  for (const a of mine) if (!want.has(a)) el.removeAttribute(a);
  for (const a of want) el.setAttribute(a, '');
  owned.set(el, want);
  // The shared check, for icons without one of their own (added once per render)
  if (!cfg.success && !w.querySelector('.ani-ok'))
    w.insertAdjacentHTML(
      'beforeend',
      '<svg class="ani-ok" part="status" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="100"/></svg>',
    );
  status == 'pending' ? w.setAttribute('aria-busy', 'true') : w.removeAttribute('aria-busy');
  // Styles key off the wrapper (data-s) rather than :host([status]), so reduced-motion rules can target it
  status ? w.setAttribute('data-s', status) : w.removeAttribute('data-s');
  // Leaving success: let the glyph pop back in
  if (shown.get(el) == 'success' && !status && !cfg.success) {
    w.classList.add('ani-back');
    setTimeout(
      () => w.classList.remove('ani-back'),
      400 / (parseFloat(getComputedStyle(el).getPropertyValue('--_speed')) || 1),
    );
  }
  if (shown.get(el) != status) announce(el, status, cfg);
  shown.set(el, status);
}

/** Announce a state change through a live region beside the button (content inside a button isn't announced). */
function announce(el, status, cfg) {
  if (!status || el._w.hasAttribute('aria-hidden')) return; // decorative icons stay silent
  const i = STATES.indexOf(status);
  const text = texts.get(el)?.[status] ?? el.getAttribute(status + '-label') ?? cfg.texts[i];
  if (!text) return;
  let live = el.shadowRoot.querySelector('.ani-live');
  if (!live) {
    live = Object.assign(document.createElement('span'), { className: 'sr ani-live' });
    live.setAttribute('role', 'status');
    el.shadowRoot.append(live);
  }
  live.setAttribute('aria-live', status == 'error' ? 'assertive' : 'polite');
  // Clear first so the same message twice in a row is announced again
  live.textContent = '';
  setTimeout(() => (live.textContent = text), 50);
}

/** Ignore clicks while pending (a second send/delete/download), before the icon handles them. */
function guard(e) {
  if (this.status == 'pending') {
    e.stopImmediatePropagation();
    e.preventDefault();
  }
}

/**
 * Show a promise's progress: pending now, then success or error, then back to rest.
 * Returns the same promise, so `await el.track(fetch(url))` gives you the response.
 * @param {Promise<any> | (() => any)} work  a promise, or a function to call (sync throws count as errors)
 * @param {{ pending?: string, success?: string, error?: string, reset?: number | false }} [opts]
 *   announcement overrides; reset = ms before returning to rest (default 2000; false = stay)
 */
AnimatedIcon.prototype.track = function (work, { reset = 2000, ...labels } = {}) {
  const call = {};
  calls.set(this, call);
  texts.set(this, labels);
  this.status = 'pending';
  const done = new Promise((resolve) => resolve(typeof work == 'function' ? work() : work));
  const end = (status) => {
    if (calls.get(this) != call) return; // a newer track() call owns the icon now
    this.status = status;
    if (reset !== false)
      setTimeout(() => {
        if (calls.get(this) == call && this.status == status) this.status = null;
      }, reset);
  };
  done.then(
    () => end('success'),
    () => end('error'),
  );
  return done;
};

// Base class hook (connect, disconnect, trigger change): watch the status attribute, guard
// clicks, and re-apply after a re-render.
function hook(el) {
  if (!ICONS[el.tagName] || !el.isConnected) return;
  if (!watched.has(el)) {
    watched.add(el);
    observer.observe(el, { attributes: true, attributeFilter: ['status'] });
    el.addEventListener('click', guard, true);
  }
  owned.delete(el); // a re-render reset the shadow DOM; native attributes are re-derived
  shown.set(el, el.status); // don't re-announce on reconnect
  apply(el);
}
// Chained, so other add-ons (ani-icons/playback) keep theirs
const prev = AnimatedIcon.h;
AnimatedIcon.h = (el) => {
  prev?.(el);
  hook(el);
};

// Icons already on the page before this module loaded (only this module's hook: the others ran already)
for (const el of document.querySelectorAll('*')) if (el instanceof AnimatedIcon) hook(el);
