// Landing page behavior: the hero reel's conductor, copy buttons, and the live demos.
// Every animation is the library's own; this file only sets state on real components.
type Icon = HTMLElement & { active: boolean; track?: (work: Promise<unknown>, opts?: object) => Promise<unknown> };

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ---- Copy buttons (controlled: the check shows only once the text is on the clipboard) ----
document.querySelectorAll<Icon>('[data-copy-code]').forEach((btn) => {
  btn.addEventListener('ani-toggle', async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(btn.dataset.copyCode ?? '');
      btn.active = true; // check + "copied" announcement; reverts by itself
    } catch {
      /* clipboard blocked: the code stays selectable */
    }
  });
});

// ---- Hero reel: switches one tile on at a time; Pause stops it, clicking a tile takes over ----
const reel = document.querySelector<HTMLElement>('[data-reel]');
if (reel) {
  const tiles = [...reel.querySelectorAll<HTMLElement>('[data-reel-tile]')];
  const icons = tiles.map((t) => t.firstElementChild as Icon);
  const toggle = reel.querySelector<HTMLButtonElement>('[data-reel-toggle]')!;
  const toggleText = reel.querySelector<HTMLElement>('[data-reel-toggle-text]')!;
  const toggleIcon = reel.querySelector<Icon>('[data-reel-icon]')!;
  const caption = reel.querySelector<HTMLElement>('[data-reel-caption]')!;
  const readout = reel.querySelector<HTMLElement>('[data-reel-readout]');
  // What a screen reader announces for an icon, read from its real button (name, role, state)
  const say = (icon: Icon) => {
    const b = icon.shadowRoot?.querySelector('button');
    if (!b || !readout) return;
    const pressed = b.getAttribute('aria-pressed'), expanded = b.getAttribute('aria-expanded');
    const state = pressed != null ? (pressed === 'true' ? 'pressed' : 'not pressed') : expanded != null ? (expanded === 'true' ? 'expanded' : 'collapsed') : '';
    readout.textContent = [b.getAttribute('aria-label'), pressed != null ? 'toggle button' : 'button', state].filter(Boolean).join(', ');
  };
  const STEP = 1500;
  let i = -1;
  let timer = 0;
  let wanted = !reduceMotion.matches; // the visitor's choice (or the OS default)
  let onScreen = true;
  let takenOver = false;

  const show = (playing: boolean) => {
    toggleText.textContent = playing ? 'Pause' : 'Play';
    toggleIcon.active = playing; // the play icon shows pause bars while running
    toggle.setAttribute('aria-label', playing ? 'Pause the icon reel' : 'Play the icon reel');
  };
  const step = () => {
    if (i >= 0) { icons[i]!.active = false; tiles[i]!.classList.remove('is-on'); }
    i = (i + 1) % tiles.length;
    icons[i]!.active = true;
    tiles[i]!.classList.add('is-on');
    requestAnimationFrame(() => say(icons[i]!));
  };
  const sync = () => {
    const run = wanted && onScreen && !document.hidden;
    if (run && !timer) { step(); timer = window.setInterval(step, STEP); }
    if (!run && timer) { clearInterval(timer); timer = 0; }
    show(wanted);
  };

  toggle.addEventListener('click', () => {
    wanted = !wanted;
    if (wanted && takenOver) {
      // Hand the board back to the conductor from a clean slate
      takenOver = false;
      icons.forEach((ic) => (ic.active = false));
      tiles.forEach((t) => t.classList.remove('is-on'));
      i = -1;
      caption.textContent = 'Nine real icon buttons, switching on in turn. Click one to try it.';
    }
    sync();
  });
  // Clicking any icon hands the board to the visitor: the conductor stops where it is
  reel.addEventListener('ani-toggle', (e) => {
    if ((e.target as Element).closest('[data-reel-toggle]')) return;
    if (wanted) { wanted = false; sync(); }
    takenOver = true;
    tiles.forEach((t) => t.classList.remove('is-on'));
    caption.textContent = 'It’s your board now. Press Play to hand it back.';
    const icon = (e.target as Element).closest('[data-reel-tile]')?.firstElementChild as Icon | null;
    if (icon) requestAnimationFrame(() => say(icon));
  });
  new IntersectionObserver(([entry]) => { onScreen = entry!.isIntersecting; sync(); }).observe(reel);
  document.addEventListener('visibilitychange', sync);
  reduceMotion.addEventListener('change', () => { if (reduceMotion.matches) { wanted = false; sync(); } });
  customElements.whenDefined('ani-heart').then(sync);
}

// ---- Capabilities ----
// Async work: a fake request that succeeds or fails after a moment
const asyncIcon = document.querySelector<Icon>('[data-async-icon]');
document.querySelectorAll<HTMLButtonElement>('[data-async]').forEach((b) => {
  b.addEventListener('click', () => {
    const ok = b.dataset.async === 'success';
    asyncIcon?.track?.(wait(1400).then(() => { if (!ok) throw new Error('demo failure'); }), { success: 'Sent', error: 'Couldn’t send' }).catch(() => {});
  });
});
asyncIcon?.addEventListener('ani-toggle', () => {
  asyncIcon.track?.(wait(1400)).catch(() => {});
});

// Themes: the same three icons in the default look or the Ink theme
const themeDemo = document.querySelector<HTMLElement>('[data-theme-demo]');
themeDemo?.querySelectorAll<HTMLButtonElement>('[data-theme-pick]').forEach((b) => {
  b.addEventListener('click', () => {
    themeDemo.classList.toggle('ani-ink', b.dataset.themePick === 'ink');
    themeDemo.querySelectorAll('[data-theme-pick]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  });
});

// Reduced motion: ring the full and the reduced bell together
const reduceToggle = document.querySelector<HTMLButtonElement>('[data-reduce-toggle]');
reduceToggle?.addEventListener('click', () => {
  const on = reduceToggle.getAttribute('aria-pressed') !== 'true';
  reduceToggle.setAttribute('aria-pressed', String(on));
  reduceToggle.textContent = on ? 'Silence both' : 'Ring both';
  document.querySelectorAll<Icon>('[data-reduce-pair]').forEach((b) => (b.active = on));
});

// Loops: pause and resume (switching the trigger stops the loop at rest)
const loopToggle = document.querySelector<HTMLButtonElement>('[data-loop-toggle]');
loopToggle?.addEventListener('click', () => {
  const paused = loopToggle.getAttribute('aria-pressed') !== 'true';
  loopToggle.setAttribute('aria-pressed', String(paused));
  loopToggle.textContent = paused ? 'Resume loops' : 'Pause loops';
  document.querySelectorAll<Icon>('[data-loop-icon]').forEach((ic) => ic.setAttribute('trigger', paused ? 'manual' : 'loop'));
});

// ---- Examples ----
// Like count follows the heart
const like = document.querySelector<Icon>('[data-like]');
const likeCount = document.querySelector<HTMLElement>('[data-like-count]');
like?.addEventListener('ani-toggle', (e) => {
  if (likeCount) likeCount.textContent = String(128 + ((e as CustomEvent).detail.active ? 1 : 0));
});

// Settings rows: each chevron discloses its detail line
document.querySelectorAll<Icon>('[data-disclose]').forEach((c) => {
  c.addEventListener('ani-toggle', (e) => {
    const detail = document.getElementById(c.dataset.disclose!);
    if (detail) detail.hidden = !(e as CustomEvent).detail.active;
  });
});

// Password field: the eye shows and hides the value
const password = document.querySelector<HTMLInputElement>('[data-password]');
document.querySelector<Icon>('[data-password-eye]')?.addEventListener('ani-toggle', (e) => {
  if (password) password.type = (e as CustomEvent).detail.active ? 'text' : 'password';
});

// Upload: the ring fills while the upload icon is busy, then the upload icon confirms
const upload = document.querySelector<Icon>('[data-upload]');
const ring = document.querySelector<HTMLElement>('[data-upload-progress]');
const uploadMeta = document.querySelector<HTMLElement>('[data-upload-meta]');
let uploading = false;
upload?.addEventListener('ani-toggle', () => {
  if (uploading || !ring) return;
  uploading = true;
  const work = (async () => {
    for (let v = 0; v <= 100; v += 10) {
      ring.setAttribute('value', String(v));
      if (uploadMeta) uploadMeta.textContent = `1.4 MB · ${v}%`;
      await wait(160);
    }
  })();
  upload.track?.(work, { pending: 'Uploading quarterly-report.pdf', success: 'quarterly-report.pdf uploaded', reset: 2500 })
    .then(() => { if (uploadMeta) uploadMeta.textContent = '1.4 MB · uploaded just now'; })
    .catch(() => {})
    .finally(() => {
      setTimeout(() => {
        ring.setAttribute('value', '0');
        if (uploadMeta) uploadMeta.textContent = '1.4 MB · ready to upload';
        uploading = false;
      }, 2600);
    });
});

// Sync: the spinner runs while the refresh is busy
const sync = document.querySelector<Icon>('[data-sync]');
const spinner = document.querySelector<HTMLElement>('[data-sync-spinner]');
const syncMeta = document.querySelector<HTMLElement>('[data-sync-meta]');
sync?.addEventListener('ani-toggle', () => {
  spinner?.removeAttribute('paused');
  spinner?.setAttribute('label', 'Syncing');
  sync.track?.(wait(1800), { pending: 'Syncing team calendar', success: 'Team calendar synced' })
    .then(() => { if (syncMeta) syncMeta.textContent = 'Last synced just now'; })
    .catch(() => {})
    .finally(() => { spinner?.setAttribute('paused', ''); spinner?.setAttribute('label', 'Sync idle'); });
});

// Copy link: the link icon confirms with the shared check from ani-icons/status
const copyLink = document.querySelector<Icon>('[data-copy-link]');
copyLink?.addEventListener('ani-toggle', () => {
  copyLink.track?.(navigator.clipboard.writeText(location.href), { success: 'Link copied' }).catch(() => {});
});
