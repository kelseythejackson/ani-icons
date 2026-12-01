// Runs on every page: registers the icons, then wires search, filters, tabs and copy buttons.
import 'ani-icons';
// hover / in-view / loop triggers and play(), used by the homepage and the playground
import 'ani-icons/playback';
// pending / success / error for the action icons, used by the playground
import 'ani-icons/status';

// ---- Search: filters the grid on the homepage, otherwise goes there with ?q= ----
const input = document.querySelector<HTMLInputElement>('[data-search]');
const form = document.querySelector<HTMLFormElement>('[data-search-form]');
const grid = document.querySelector<HTMLElement>('[data-grid]');
let kind = 'all';

function applyFilter() {
  if (!grid) return;
  const q = (input?.value ?? '').trim().toLowerCase();
  let shown = 0;
  grid.querySelectorAll<HTMLElement>('[data-icon]').forEach((tile) => {
    // Names and keywords from the package's meta.json, so "delete" finds trash and "password" finds eye
    const haystack = `${tile.dataset.icon} ${tile.dataset.keywords ?? ''}`;
    const ok = (kind === 'all' || tile.dataset.kind === kind) && (!q || haystack.includes(q));
    tile.hidden = !ok;
    if (ok) shown++;
  });
  const empty = document.querySelector<HTMLElement>('[data-empty]');
  if (empty) {
    empty.hidden = shown > 0;
    empty.querySelector('[data-empty-q]')!.textContent = q;
  }
  const count = document.querySelector('[data-result-count]');
  if (count) count.textContent = `${shown} ${shown === 1 ? 'icon' : 'icons'}`;
}

if (grid && input) {
  const q = new URLSearchParams(location.search).get('q');
  if (q) { input.value = q; applyFilter(); document.getElementById('icons')?.scrollIntoView(); }
  input.addEventListener('input', () => {
    applyFilter();
    if (input.value) document.getElementById('icons')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
  form?.addEventListener('submit', (e) => e.preventDefault());
}

document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (e.key === '/' && !e.metaKey && !e.ctrlKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable) {
    e.preventDefault();
    input?.focus();
  }
  if (e.key === 'Escape' && document.activeElement === input && input) {
    input.value = '';
    applyFilter();
  }
});

// ---- Kind filters ----
const filters = document.querySelector<HTMLElement>('[data-filters]');
filters?.addEventListener('click', (e) => {
  const btn = (e.target as Element).closest<HTMLButtonElement>('button[data-kind]');
  if (!btn) return;
  kind = btn.dataset.kind!;
  filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  applyFilter();
});

// ---- Tabs (WAI-ARIA tabs pattern, arrow keys move between tabs) ----
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((box) => {
  const tabs = [...box.querySelectorAll<HTMLButtonElement>('[role=tab]')];
  const select = (tab: HTMLButtonElement) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on;
    }
  };
  box.addEventListener('click', (e) => {
    const tab = (e.target as Element).closest<HTMLButtonElement>('[role=tab]');
    if (tab) select(tab);
  });
  box.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const tab = tabs[(next + tabs.length) % tabs.length]!;
    tab.focus();
    select(tab);
  });
});

// ---- Install command copy ----
document.querySelector('[data-copy-install]')?.addEventListener('ani-toggle', (e) => {
  if (!(e as CustomEvent).detail.active) return;
  const text = document.querySelector('[data-install]')?.textContent ?? '';
  navigator.clipboard?.writeText(text).catch(() => {});
});

// ---- Highlight the current section in the icon page's table of contents ----
const tocLinks = [...document.querySelectorAll<HTMLAnchorElement>('.toc li a')];
if (tocLinks.length && 'IntersectionObserver' in window) {
  const targets = tocLinks.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean) as HTMLElement[];
  const io = new IntersectionObserver((entries) => {
    const visible = entries.filter((en) => en.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (!visible) return;
    tocLinks.forEach((a) => (a.hash.slice(1) === visible.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }, { rootMargin: '-80px 0px -70% 0px' });
  targets.forEach((t) => io.observe(t));
}
