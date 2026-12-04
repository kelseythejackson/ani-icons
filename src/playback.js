/**
 * ani-icons/playback — opt-in trigger modes and a play() method for every icon.
 * Import it once, anywhere: `import 'ani-icons/playback'`.
 *
 *   trigger="hover"    on while the pointer is over the icon, or over the closest ancestor
 *                      matching the `target` attribute (e.g. target=".card"), or while keyboard
 *                      focus is inside that ancestor; back to rest when it leaves
 *   trigger="in-view"  plays once, the first time the icon is at least half visible
 *   trigger="loop"     plays, rests, repeats; pauses while off-screen or in a background tab
 *   el.play()          plays the motion once; resolves when the icon is back at rest
 *
 * These modes are presentational: the icon renders as an image (decorative with label=""),
 * never a button or a live region, and the trigger owns its visual state, so don't set
 * `active` yourself. Reduced motion: loop and in-view don't animate (in-view still reveals
 * icons that are hidden at rest, like the checkmark); hover switches state without motion.
 * Spinner and progress show live state, so they ignore playback.
 */
import { AnimatedIcon } from './base.js';
import { LIVE, REVEAL, flush, remaining, set } from './motion.js';

const HOLD = 700; // ms held at the "on" state before returning to rest (divided by speed)
const GAP = 900; // ms at rest between loop cycles (divided by speed)

const teardown = new WeakMap(); // el → undo its current mode
const gen = new WeakMap(); // el → generation; bumped on every mode change so stale runs stop
const visible = new WeakMap(); // el → on screen (in-view, loop)
const running = new WeakMap(); // el → the play() in progress
let io;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const speed = (el) => parseFloat(getComputedStyle(el).getPropertyValue('--_speed')) || 1;
const reduced = (el) => {
  const m = el.getAttribute('motion');
  return m == 'reduce' || (m != 'full' && matchMedia('(prefers-reduced-motion: reduce)').matches);
};

/** Wait for the motion the last change started (one cycle of anything that repeats). */
const settle = (el) => wait(remaining(el));

function play(el) {
  if (el.trigger == 'click' || LIVE.includes(el.tagName)) return Promise.resolve();
  if (!running.has(el)) {
    const g = gen.get(el);
    const run = (async () => {
      flush(el); // transitions need a computed "before" style, even on an icon created this instant
      set(el, 1);
      await settle(el);
      await wait(HOLD / speed(el));
      if (gen.get(el) == g) set(el, 0); // the mode changed meanwhile: leave the new mode's state
      await settle(el);
    })().finally(() => running.get(el) == run && running.delete(el));
    running.set(el, run);
  }
  return running.get(el);
}

function hover(el) {
  const sel = el.getAttribute('target');
  const host = (sel && el.parentElement?.closest(sel)) || el;
  let over = 0;
  let focus = 0;
  const update = () => set(el, over || focus);
  const on = {
    pointerenter: () => {
      over = 1;
      update();
    },
    pointerleave: () => {
      over = 0;
      update();
    },
    focusin: () => {
      focus = 1;
      update();
    },
    focusout: (e) => {
      focus = host.contains(e.relatedTarget) ? 1 : 0;
      update();
    },
  };
  for (const k in on) host.addEventListener(k, on[k]);
  return () => {
    for (const k in on) host.removeEventListener(k, on[k]);
  };
}

function watch(el, loop) {
  io ||= new IntersectionObserver(
    (entries) => {
      for (const { target: t, isIntersecting } of entries) {
        visible.set(t, isIntersecting);
        if (isIntersecting && /** @type {AnimatedIcon} */ (t).trigger == 'in-view') {
          io.unobserve(t);
          if (REVEAL.includes(t.tagName))
            set(t, 1); // animates in, or appears instantly with reduced motion
          else if (!reduced(t)) play(t);
        }
      }
    },
    { threshold: 0.5 },
  );
  io.observe(el);
  let alive = 1;
  if (loop)
    (async () => {
      while (alive) {
        if (visible.get(el) && !document.hidden && !reduced(el)) await play(el);
        await wait(GAP / speed(el));
      }
    })();
  return () => {
    alive = 0;
    io.unobserve(el);
    visible.delete(el);
  };
}

// Called by the base class on connect, disconnect and every trigger change.
function hook(el) {
  teardown.get(el)?.();
  teardown.delete(el);
  running.delete(el); // a run from the old mode finishes on its own; play() now starts fresh
  gen.set(el, (gen.get(el) || 0) + 1);
  const mode = el.isConnected && !LIVE.includes(el.tagName) && el.trigger;
  if (mode == 'hover' || mode == 'in-view' || mode == 'loop') {
    set(el, 0);
    const undo = mode == 'hover' ? hover(el) : watch(el, mode == 'loop');
    teardown.set(el, () => {
      undo();
      set(el, 0);
    });
  }
}
// Chained, so other add-ons (ani-icons/status) keep theirs
const prev = AnimatedIcon.h;
AnimatedIcon.h = (el) => {
  prev?.(el);
  hook(el);
};

/** Play the motion once. Resolves when the icon is back at rest. No-op on click-mode controls. */
AnimatedIcon.prototype.play = function () {
  return play(this);
};

// Icons already on the page before this module loaded
// Icons already on the page before this module loaded (only this module's hook)
for (const el of document.querySelectorAll('*')) if (el instanceof AnimatedIcon) hook(el);
