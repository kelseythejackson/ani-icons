// Runs on every page: registers the icons, then wires search, filters, tabs and copy buttons.
import 'ani-icons';
// hover / in-view / loop triggers and play(), used by the homepage and the playground
import 'ani-icons/playback';
// pending / success / error for the action icons, used by the playground
import 'ani-icons/status';

// ---- Search: filters the grid on /icons/, otherwise goes there with ?q= ----
const input = document.querySelector<HTMLInputElement>('[data-search]');
const form = document.querySelector<HTMLFormElement>('[data-search-form]');
const grid = document.querySelector<HTMLElement>('[data-grid]');
let kind = 'all';
const categorySelect = document.querySelector<HTMLSelectElement>('[data-category-filter]');

// Every word must start one of the icon's words, in any order: "loading spinner" finds spinner,
// "load" finds it too, and "x" no longer matches every name with an x in it. Filler words are ignored.
const FILLER = new Set(['icon', 'icons', 'a', 'an', 'the', 'for', 'of', 'button']);
function searchTerms(q: string) {
  return q.split(/[\s,]+/).filter((t) => t && !FILLER.has(t));
}

function applyFilter() {
  if (!grid) return;
  const q = (input?.value ?? '').trim().toLowerCase();
  const terms = searchTerms(q);
  let shown = 0;
  grid.querySelectorAll<HTMLElement>('[data-icon]').forEach((tile) => {
    // Names and keywords from the package's meta.json, so "delete" finds trash and "password" finds eye
    const words = `${tile.dataset.icon} ${tile.dataset.keywords ?? ''}`.split(/[\s-]+/);
    const category = categorySelect?.value ?? '';
    const ok = (kind === 'all' || tile.dataset.kind === kind) && (!category || tile.dataset.category === category) && terms.every((t) => words.some((w) => w.startsWith(t)));
    tile.hidden = !ok;
    if (ok) shown++;
  });
  const empty = document.querySelector<HTMLElement>('[data-empty]');
  if (empty) {
    empty.hidden = shown > 0;
    empty.querySelector('[data-empty-q]')!.textContent = [q, categorySelect?.value].filter(Boolean).join(' in ');
  }
  const count = document.querySelector('[data-result-count]');
  if (count) count.textContent = `${shown} ${shown === 1 ? 'icon' : 'icons'}`;
}

if (grid && input) {
  const q = new URLSearchParams(location.search).get('q');
  if (q) { input.value = q; applyFilter(); document.getElementById('icons')?.scrollIntoView(); }
  // Bring the grid into view once, when a search starts, not on every keystroke
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let scrolled = false;
  input.addEventListener('input', () => {
    applyFilter();
    if (!input.value) { scrolled = false; return; }
    if (scrolled) return;
    scrolled = true;
    document.getElementById('icons')?.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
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

// ---- Category filter (?category= deep links work too) ----
if (categorySelect) {
  const c = new URLSearchParams(location.search).get('category');
  if (c && [...categorySelect.options].some((o) => o.value === c)) { categorySelect.value = c; applyFilter(); }
  categorySelect.addEventListener('change', () => {
    const url = new URL(location.href);
    if (categorySelect.value) url.searchParams.set('category', categorySelect.value); else url.searchParams.delete('category');
    history.replaceState(null, '', url);
    applyFilter();
  });
}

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

// ---- Narrow-screen menu: the menu icon discloses the nav links ----
type Toggleable = HTMLElement & { active: boolean };
const menuBtn = document.querySelector<Toggleable>('[data-menu-btn]');
const menuPanel = document.querySelector<HTMLElement>('[data-menu-panel]');
if (menuBtn && menuPanel) {
  const setOpen = (open: boolean) => { menuBtn.active = open; menuPanel.hidden = !open; };
  menuBtn.addEventListener('ani-toggle', (e) => { menuPanel.hidden = !(e as CustomEvent).detail.active; });
  menuPanel.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menuPanel.hidden) { setOpen(false); menuBtn.focus(); }
  });
  // Close when focus or a click leaves the header
  document.addEventListener('click', (e) => {
    if (!menuPanel.hidden && !(e.target as Element).closest('.nav')) setOpen(false);
  });
}

// ---- Copy buttons on every code block (the playground has its own) ----
document.querySelectorAll<HTMLPreElement>('pre.astro-code').forEach((pre) => {
  if (pre.closest('.copy-code')) return; // CopyCode.astro brings its own button
  const wrap = document.createElement('div');
  wrap.className = 'code-wrap';
  pre.replaceWith(wrap);
  wrap.append(pre);
  const btn = document.createElement('ani-copy') as Toggleable;
  btn.setAttribute('size', '32'); // 18px glyph in a 32px target (padding below)
  btn.setAttribute('label', 'Copy code');
  wrap.append(btn);
  btn.addEventListener('ani-toggle', async (e) => {
    e.preventDefault(); // show the check only once the text is on the clipboard
    try {
      await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, ''));
      btn.active = true;
    } catch { /* clipboard blocked: the code stays selectable */ }
  });
});
