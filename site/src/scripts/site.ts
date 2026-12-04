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
    const ok =
      (kind === 'all' || tile.dataset.kind === kind) &&
      (!category || tile.dataset.category === category) &&
      terms.every((t) => words.some((w) => w.startsWith(t)));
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
  if (q) {
    input.value = q;
    applyFilter();
    document.getElementById('icons')?.scrollIntoView();
  }
  // Bring the grid into view once, when a search starts, not on every keystroke
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let scrolled = false;
  input.addEventListener('input', () => {
    applyFilter();
    if (!input.value) {
      scrolled = false;
      return;
    }
    if (scrolled) return;
    scrolled = true;
    document
      .getElementById('icons')
      ?.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });
  form?.addEventListener('submit', (e) => e.preventDefault());
}

document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (
    e.key === '/' &&
    !e.metaKey &&
    !e.ctrlKey &&
    !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) &&
    !t.isContentEditable
  ) {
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
  if (c && [...categorySelect.options].some((o) => o.value === c)) {
    categorySelect.value = c;
    applyFilter();
  }
  categorySelect.addEventListener('change', () => {
    const url = new URL(location.href);
    if (categorySelect.value) url.searchParams.set('category', categorySelect.value);
    else url.searchParams.delete('category');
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
  const targets = tocLinks
    .map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
    .filter(Boolean) as HTMLElement[];
  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((en) => en.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!visible) return;
      tocLinks.forEach((a) =>
        a.hash.slice(1) === visible.target.id
          ? a.setAttribute('aria-current', 'true')
          : a.removeAttribute('aria-current'),
      );
    },
    { rootMargin: '-80px 0px -70% 0px' },
  );
  targets.forEach((t) => io.observe(t));
}

// ---- Narrow-screen menu: the menu icon discloses the nav links ----
type Toggleable = HTMLElement & { active: boolean };
const menuBtn = document.querySelector<Toggleable>('[data-menu-btn]');
const menuPanel = document.querySelector<HTMLElement>('[data-menu-panel]');
if (menuBtn && menuPanel) {
  const setOpen = (open: boolean) => {
    menuBtn.active = open;
    menuPanel.hidden = !open;
  };
  menuBtn.addEventListener('ani-toggle', (e) => {
    menuPanel.hidden = !(e as CustomEvent).detail.active;
  });
  menuPanel.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menuPanel.hidden) {
      setOpen(false);
      menuBtn.focus();
    }
  });
  // Close when focus or a click leaves the header
  document.addEventListener('click', (e) => {
    if (!menuPanel.hidden && !(e.target as Element).closest('.nav')) setOpen(false);
  });
}

// ---- Copy buttons on every code block (the playground has its own) ----
document.querySelectorAll<HTMLPreElement>('pre.astro-code').forEach((pre) => {
  if (pre.closest('.cfw')) return; // CodeTabs.astro brings its own button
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
    } catch {
      /* clipboard blocked: the code stays selectable */
    }
  });
});

// ---- Play buttons on the docs' live examples (components/examples/) ----
// Each [data-play] button replays every icon in its [data-play-group]. Icons shown in their on
// state (active, or download's done) are switched off and on again, so they end as they started;
// the rest use play() from ani-icons/playback, which plays on, hold, back to rest.
type Playable = HTMLElement & { play?: () => Promise<void> };
const replay = (el: Playable) => {
  if (el.tagName === 'ANI-PROGRESS') {
    const v = el.getAttribute('value') ?? '0';
    el.setAttribute('value', '0'); // empty the ring, then let it ease back to its value
    setTimeout(() => el.setAttribute('value', v), 450);
    return;
  }
  const on = ['active', 'done'].find((a) => el.hasAttribute(a));
  if (!on) {
    el.play?.();
    return;
  }
  el.removeAttribute(on);
  setTimeout(() => el.setAttribute(on, ''), 350); // long enough for the off transition to read
};
document.addEventListener('click', (e) => {
  const btn = (e.target as Element).closest('[data-play]');
  const group = btn?.closest('[data-play-group]');
  if (!group) return;
  // States the icon can't play by itself (a link's hover, a focus ring): the example toggles a
  // class for a moment instead. data-play-class="x" adds x; data-play-for sets how long (ms).
  group.querySelectorAll<HTMLElement>('[data-play-class]').forEach((el) => {
    const c = el.dataset.playClass!;
    el.classList.add(c);
    setTimeout(() => el.classList.remove(c), Number(el.dataset.playFor ?? 1200));
  });
  [...group.querySelectorAll<Playable>('*')]
    .filter((el) => el.tagName.startsWith('ANI-') && !el.closest('[data-no-play]'))
    .forEach(replay);
});

// ---- Framework tabs (CodeTabs.astro) ----
// One choice for the whole site: picking a tab switches every block and is remembered. The panel
// visibility is pure CSS (global.css, keyed on <html data-fw>); this keeps the tabs' ARIA in step.
const FW_KEY = 'ani-framework';
const currentFw = () => document.documentElement.dataset.fw ?? 'html';
const syncFwTabs = () => {
  const fw = currentFw();
  document.querySelectorAll<HTMLButtonElement>('[data-cfw] [role=tab]').forEach((t) => {
    const on = t.dataset.fw === fw;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    // Bring the selected tab into view in its own strip only (scrollIntoView would also scroll the page)
    const strip = t.parentElement!;
    if (on) {
      const sr = strip.getBoundingClientRect(),
        tr = t.getBoundingClientRect();
      // 32px: the strip's fade on the right edge
      if (tr.left < sr.left || tr.right > sr.right - 32) strip.scrollLeft += tr.left - sr.left - 8;
    }
  });
};
const setFw = (fw: string, from?: HTMLElement) => {
  // Keep the block you clicked where it is, even if blocks above it change height
  const before = from?.getBoundingClientRect().top;
  document.documentElement.dataset.fw = fw;
  try {
    localStorage.setItem(FW_KEY, fw);
  } catch {
    /* private mode: the choice lasts for this page */
  }
  syncFwTabs();
  document.dispatchEvent(new CustomEvent('framework-change', { detail: fw }));
  if (from && before != null) window.scrollBy(0, from.getBoundingClientRect().top - before);
};
if (document.querySelector('[data-cfw]')) syncFwTabs();
document.addEventListener('click', (e) => {
  const tab = (e.target as Element).closest<HTMLButtonElement>('[data-cfw] [role=tab]');
  if (tab) setFw(tab.dataset.fw!, tab);
});
document.addEventListener('keydown', (e) => {
  const tab = (e.target as Element).closest<HTMLButtonElement>('[data-cfw] [role=tab]');
  if (!tab) return;
  const tabs = [...tab.parentElement!.querySelectorAll<HTMLButtonElement>('[role=tab]')];
  const i = tabs.indexOf(tab);
  const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  const to = tabs[(next + tabs.length) % tabs.length]!;
  setFw(to.dataset.fw!, to);
  to.focus();
});
// Copy: the visible panel's code only, confirmed by the ani-copy check and a polite announcement
document.addEventListener('click', async (e) => {
  const btn = (e.target as Element).closest<HTMLButtonElement>('[data-cfw-copy]');
  if (!btn) return;
  const block = btn.closest('[data-cfw]')!;
  const panel = block.querySelector<HTMLElement>(`.cfw__panel[data-fw="${currentFw()}"] pre`);
  if (!panel) return;
  try {
    await navigator.clipboard.writeText(panel.innerText.replace(/\n$/, ''));
  } catch {
    return; /* clipboard blocked: the code stays selectable */
  }
  const icon = btn.querySelector<Toggleable>('ani-copy');
  const text = btn.querySelector('[data-cfw-copy-text]');
  const status = block.querySelector('[data-cfw-status]');
  if (icon) icon.active = true;
  if (text) text.textContent = 'Copied';
  btn.setAttribute('data-copied', '');
  if (status)
    status.textContent = `${block.querySelector('[role=tab][aria-selected=true]')?.textContent ?? ''} code copied`;
  setTimeout(() => {
    if (icon) icon.active = false;
    if (text) text.textContent = 'Copy';
    btn.removeAttribute('data-copied');
    if (status) status.textContent = '';
  }, 1600);
});

// ---- Wide tables: a scrolling wrapper that keyboards can reach ----
// On narrow screens a table can be wider than the page. It scrolls inside a wrapper (so the table
// keeps its own semantics), and while it actually scrolls, the wrapper is a labeled, focusable
// region, so keyboard users can scroll it with the arrow keys (WCAG 2.1.1).
const scrollers = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    const el = target as HTMLElement;
    if (el.scrollWidth > el.clientWidth + 1) {
      el.tabIndex = 0;
      el.setAttribute('role', 'region');
      el.setAttribute('aria-label', el.dataset.label!);
    } else {
      el.removeAttribute('tabindex');
      el.removeAttribute('role');
      el.removeAttribute('aria-label');
    }
  }
});
document.querySelectorAll<HTMLTableElement>('.prose table').forEach((table, i) => {
  const wrap = document.createElement('div');
  wrap.className = 'table-scroll';
  // Named after the section it's in, e.g. "Table: Customizing"
  let h: Element | null = table.previousElementSibling;
  while (h && !/^H[2-4]$/.test(h.tagName)) h = h.previousElementSibling;
  wrap.dataset.label = `Table${h ? `: ${h.textContent!.trim()}` : ` ${i + 1}`}`;
  table.replaceWith(wrap);
  wrap.append(table);
  scrollers.observe(wrap);
});
