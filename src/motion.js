/**
 * Internal, shared by ani-icons/playback and ani-icons/export: what "the motion" is
 * for each icon, and how long a motion that just started will take.
 */

// The state that shows the motion, for icons where that isn't `active`. Icons whose styles
// read --ani-nudge (back, undo, edit, external, logout: hover motions with an outside switch)
// are found by that, so they needn't be listed.
/** @public demo/review.html imports it */
export const ON = { 'ANI-DOWNLOAD': 'done', 'ANI-UPLOAD': 'done', 'ANI-PROGRESS': 'value' };
// Hidden at rest: in-view reveals them, and exported animations start on their shown state
export const REVEAL = ['ANI-CHECK', 'ANI-ALERT'];
// Live state rather than a motion to replay (playback ignores them)
export const LIVE = ['ANI-SPINNER', 'ANI-PROGRESS'];

/** Switch the icon's visual state on or off. */
export function set(el, on) {
  const k = ON[el.tagName] || (el.constructor.styles.includes('--ani-nudge') ? '--ani-nudge' : 'active');
  if (k == 'value') el.setAttribute(k, on ? '100' : '0');
  else if (k[0] == '-') on ? el.style.setProperty(k, '1') : el.style.removeProperty(k);
  else el.toggleAttribute(k, !!on);
}

/** Every animation and transition running on an icon (host and shadow tree). */
export const animations = (el) => [...el.getAnimations(), ...el.shadowRoot.getAnimations()];

/** ms until the motion just started settles: one cycle of anything that repeats. */
export function remaining(el) {
  let ms = 0;
  for (const a of animations(el)) {
    const t = a.effect.getComputedTiming();
    ms = Math.max(ms, t.delay + t.duration * (t.iterations == Infinity ? 1 : t.iterations) - (a.currentTime || 0));
  }
  return ms;
}

/** Make sure every node has a computed "before" style, so a state change starts its transitions. */
export const flush = (el) => el.shadowRoot.querySelectorAll('*').forEach((n) => getComputedStyle(n).opacity);
