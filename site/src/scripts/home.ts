// Home page behavior. Every animation is the library's own; this file only sets state on real
// components. Nothing here loops, so there's nothing to pause.
type Icon = HTMLElement & {
  active: boolean;
  status?: string | null;
  track?: (work: Promise<unknown>, opts?: object) => Promise<unknown>;
};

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

// ---- Hero mosaic: four real buttons. Each chip says what its icon is doing. ----
const tiles = [...document.querySelectorAll<HTMLElement>('[data-mosaic-tile]')];
const iconOf = (t: HTMLElement) => t.firstElementChild as Icon;
const chip = (t: HTMLElement) => {
  const icon = iconOf(t);
  const s = icon.status;
  const state =
    s === 'pending' ? 'sending' : s === 'success' ? t.dataset.on : s ? null : icon.active ? t.dataset.on : null;
  t.querySelector('[data-chip]')!.textContent = state ? `${t.dataset.name}, ${state}` : t.dataset.name!;
};
for (const t of tiles) {
  const icon = iconOf(t);
  new MutationObserver(() => chip(t)).observe(icon, { attributes: true, attributeFilter: ['active', 'status'] });
  // send is an action: pressing it runs a pretend request so the pending and sent states show
  if (t.dataset.name === 'send')
    icon.addEventListener('ani-toggle', () => icon.track?.(wait(900), { success: 'Sent' }).catch(() => {}));
}
// Once on load, switch them on one after another (all at once with reduced motion)
(async () => {
  if (!tiles.length) return;
  await wait(reduceMotion.matches ? 0 : 500);
  for (const t of tiles) {
    const icon = iconOf(t);
    if (t.dataset.name === 'send') icon.track?.(wait(900), { success: 'Sent' }).catch(() => {});
    else icon.active = true;
    if (!reduceMotion.matches) await wait(450);
  }
})();

// ---- Icon browser: category pills filter the home grid in place ----
const cats = document.querySelector<HTMLElement>('[data-cats]');
const grid = document.querySelector<HTMLElement>('[data-cat-grid]');
const catStatus = document.querySelector('[data-cat-status]');
cats?.addEventListener('click', (e) => {
  const btn = (e.target as Element).closest<HTMLButtonElement>('button[data-cat]');
  if (!btn || !grid) return;
  const cat = btn.dataset.cat ?? '';
  cats.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  grid.toggleAttribute('data-all', !cat);
  let shown = 0;
  grid.querySelectorAll<HTMLElement>('li').forEach((li) => {
    li.hidden = !!cat && li.dataset.category !== cat;
    if (!li.hidden) shown++;
  });
  if (catStatus) catStatus.textContent = cat ? `${shown} ${cat} icons` : 'Showing a selection of all icons';
});

// ---- Features ----
const heart = document.querySelector<Icon>('[data-aria-heart]');
const ariaOut = document.querySelector('[data-aria-out]');
if (heart && ariaOut) {
  new MutationObserver(() => {
    ariaOut.textContent = String(heart.active);
  }).observe(heart, { attributes: true, attributeFilter: ['active'] });
}
const calm = document.querySelector<HTMLElement>('[data-calm]');
if (calm) {
  const own = calm.querySelector('[data-calm-own]');
  const label = () => {
    if (own) own.textContent = reduceMotion.matches ? 'Your setting' : 'Full motion';
  };
  label();
  reduceMotion.addEventListener('change', label);
  calm.querySelector('[data-calm-ring]')?.addEventListener('click', () => {
    const bells = [...calm.querySelectorAll<Icon>('ani-bell')];
    const on = !bells.every((b) => b.active);
    bells.forEach((b) => (b.active = on));
  });
}
