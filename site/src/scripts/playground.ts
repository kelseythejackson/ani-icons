// Icon page playground: every control writes a real attribute or CSS property on
// the live icon, and the code block shows exactly the markup that reproduces it.
import { toSVG, toPNG, toGIF, toAPNG, toWebP, toLottie } from 'ani-icons/export';
import { snippets, type El } from '../lib/frameworks';
import { highlight } from '../lib/highlight';
type State = { label: string; attrs: Record<string, string | null> };

const root = document.querySelector<HTMLElement>('[data-playground]');
if (root) init(root);

function init(root: HTMLElement) {
  const tag = root.dataset.tag!;
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const host = root.querySelector<HTMLElement>('[data-host]')!;
  const el = host.firstElementChild as HTMLElement;
  // One live panel per framework (CodeTabs live), all kept up to date
  const codePanels = [...root.querySelectorAll<HTMLElement>('.cfw__panel')];
  const statesGroup = root.querySelector<HTMLElement>('[data-states]');
  const states: State[] = statesGroup ? JSON.parse(statesGroup.dataset.states!) : [];

  /** Only attributes the user can change are echoed, in a stable order. */
  const SHOWN = ['trigger', 'size', 'speed', 'motion', 'direction', 'value', 'status', 'active', 'done', 'paused'];
  const DEFAULTS: Record<string, string> = { size: '24', speed: '1', trigger: root.dataset.defaultTrigger ?? '' };
  const PLAYBACK = ['hover', 'in-view', 'loop'];
  const isPlayback = () => PLAYBACK.includes(el.getAttribute('trigger') ?? '');

  function renderCode() {
    const attrs: El['attrs'] = SHOWN.flatMap((name) => {
      const v = el.getAttribute(name);
      if (v === null || DEFAULTS[name] === v) return [];
      // In playback modes, or while a status is set, the add-on owns the visual state: don't echo it
      if ((isPlayback() || el.hasAttribute('status')) && (name === 'active' || name === 'done')) return [];
      return [[name, v === '' ? true : v] as [string, string | true]];
    });
    // The style and accent picked in the controls (LookSwitch), set on the icon itself
    const look = stage.dataset.look;
    if (look === 'ink') attrs.unshift(['class', 'ani-ink']);
    // Icons without an accent have no accent control, and the saved accent wouldn't change them: leave it out
    const accent = root.querySelector('[data-accents]')
      ? stage.style.getPropertyValue('--ani-accent-color').trim()
      : '';
    // the site's palette variables → their values, so the snippet works anywhere
    const real = accent.startsWith('var(')
      ? getComputedStyle(stage).getPropertyValue(accent.slice(4, -1)).trim()
      : accent;
    // The imports this markup needs: the icon, its style, plus the add-on for a playback mode or a status
    const imports = [`ani-icons/${tag.slice(4)}`];
    if (look === 'ink') imports.push('ani-icons/themes/ink.css');
    if (isPlayback()) imports.push('ani-icons/playback');
    if (el.hasAttribute('status')) imports.push('ani-icons/status');
    const code = snippets([{ tag, attrs, style: real ? `--ani-accent-color: ${real}` : undefined }], imports);
    for (const panel of codePanels) {
      const out = panel.querySelector('[data-live-code]');
      if (out) out.innerHTML = highlight(code.find((c) => c.fw === panel.dataset.fw)?.code ?? '');
    }
  }

  function syncStates() {
    if (!statesGroup) return;
    const match = states.findIndex((s) => Object.entries(s.attrs).every(([k, v]) => el.getAttribute(k) === v));
    statesGroup
      .querySelectorAll<HTMLButtonElement>('[data-state]')
      .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.state) === match)));
  }

  const press = (group: Element, btn: Element) =>
    group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

  // State presets
  statesGroup?.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('[data-state]');
    if (!btn) return;
    for (const [k, v] of Object.entries(states[Number(btn.dataset.state)]!.attrs)) {
      if (v === null) el.removeAttribute(k);
      else el.setAttribute(k, v);
    }
  });

  // Other single-choice options (chevron direction)
  root.querySelectorAll<HTMLButtonElement>('[data-option]').forEach((btn) =>
    btn.addEventListener('click', () => {
      el.setAttribute(btn.dataset.option!, btn.dataset.value!);
      press(btn.parentElement!, btn);
    }),
  );

  // Ranges: size, speed, value
  const ranges = [...root.querySelectorAll<HTMLInputElement>('input[type=range][data-attr]')];
  const fmt = (input: HTMLInputElement, v: string) =>
    input.dataset.attr === 'size' ? `${v}px` : input.dataset.attr === 'speed' ? `${v}×` : v;
  ranges.forEach((input) => {
    const out = input.parentElement!.querySelector('output')!;
    input.addEventListener('input', () => {
      el.setAttribute(input.dataset.attr!, input.value);
      out.textContent = fmt(input, input.value);
    });
  });
  /** Keep the sliders in step when a preset (progress's "Jump to") changes the attribute */
  const syncRanges = () =>
    ranges.forEach((input) => {
      const v = el.getAttribute(input.dataset.attr!);
      if (v !== null && v !== input.value) {
        input.value = v;
        input.parentElement!.querySelector('output')!.textContent = fmt(input, v);
      }
    });

  // Motion
  root.querySelectorAll<HTMLButtonElement>('[data-motion]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (btn.dataset.motion) el.setAttribute('motion', btn.dataset.motion);
      else el.removeAttribute('motion');
      press(btn.parentElement!, btn);
    }),
  );

  // Background: light, dark or paper. Until the visitor picks one, it follows the site theme.
  const bgButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-bg]')];
  let pickedBg = false;
  const setBg = (bg: string) => {
    stage.dataset.bg = bg;
    const btn = bgButtons.find((b) => b.dataset.bg === bg);
    if (btn) press(btn.parentElement!, btn);
  };
  bgButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      pickedBg = true;
      setBg(btn.dataset.bg!);
    }),
  );
  const siteTheme = () =>
    document.documentElement.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.addEventListener('ani-look', () => renderCode());
  document.addEventListener('site-theme', () => {
    if (!pickedBg) setBg(siteTheme());
  });
  setBg(siteTheme());

  // Simulate a request with ani-icons/status: pending for 1.2 s, then success or failure, then rest
  root.querySelectorAll<HTMLButtonElement>('[data-simulate]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const buttons = root.querySelectorAll<HTMLButtonElement>('[data-simulate]');
      buttons.forEach((b) => (b.disabled = true));
      const fail = btn.dataset.simulate === 'error';
      const request = new Promise((resolve, reject) =>
        setTimeout(() => (fail ? reject(new Error('simulated')) : resolve('ok')), 1200),
      );
      try {
        await (el as HTMLElement & { track(p: Promise<unknown>): Promise<unknown> }).track(request);
      } catch {
        /* shown by the icon */
      }
      setTimeout(() => buttons.forEach((b) => (b.disabled = false)), 2000);
    }),
  );

  // Trigger: click / manual / hover / in-view / loop (the last three via ani-icons/playback)
  const triggers = root.querySelector<HTMLElement>('[data-triggers]');
  const playBtn = root.querySelector<HTMLButtonElement>('[data-play]');
  const hintEl = root.querySelector<HTMLElement>('[data-hint-text]')!;
  const HINTS: Record<string, string> = {
    click: root.dataset.hint ?? '',
    manual: 'Your code sets the state: try the State buttons, or Play once.',
    hover: 'Hover over the icon. On a page, a target ancestor (e.g. a card) can drive it.',
    'in-view': 'Plays once when scrolled into view. Pick In view again to replay.',
    loop: 'Plays, rests and repeats while on screen.',
  };
  const applyTrigger = () => {
    const t = el.getAttribute('trigger') ?? root.dataset.defaultTrigger ?? 'manual';
    // Without playback (spinner, progress) there's no Play once: keep the page's own hint
    hintEl.textContent = (playBtn ? HINTS[t] : root.dataset.hint) ?? '';
    // The trigger owns the state in playback modes; play() is a no-op on click-mode controls
    statesGroup?.querySelectorAll('button').forEach((b) => (b.disabled = isPlayback()));
    if (playBtn) playBtn.disabled = t === 'click';
  };
  triggers?.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('[data-trigger]');
    if (!btn) return;
    const t = btn.dataset.trigger!;
    if (t === 'in-view' && el.getAttribute('trigger') === 'in-view')
      (el as HTMLElement & { play(): Promise<void> }).play(); // replay
    else el.setAttribute('trigger', t);
    press(triggers, btn);
    applyTrigger();
  });
  playBtn?.addEventListener('click', () => (el as HTMLElement & { play(): Promise<void> }).play());

  // Clicking the icon itself (or copy reverting on its own) changes attributes too.
  new MutationObserver(() => {
    syncStates();
    syncRanges();
    renderCode();
  }).observe(el, { attributes: true, attributeFilter: [...SHOWN, 'style'] });

  // Download the current state as a static file (ani-icons/export)
  const save = (blob: Blob, name: string) => {
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  // WebP encoding exists in Chrome, Edge and Firefox, not Safari
  const canWebP = document.createElement('canvas').toDataURL('image/webp').startsWith('data:image/webp');
  root.querySelectorAll<HTMLButtonElement>('[data-needs-webp]').forEach((b) => (b.hidden = !canWebP));
  root.querySelectorAll<HTMLButtonElement>('[data-export]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const kind = btn.dataset.export!;
      const size = el.getAttribute('size') ?? '24';
      const state = el.hasAttribute('done') ? '-done' : el.hasAttribute('active') ? '-on' : '';
      if (kind === 'svg') return save(new Blob([toSVG(el)], { type: 'image/svg+xml' }), `${tag}${state}-${size}px.svg`);
      if (kind === 'png') return save(await toPNG(el, { scale: 2 }), `${tag}${state}-${size}px@2x.png`);
      // Animated: the motion setting picks full or reduced motion ("System" follows the OS)
      const m = el.getAttribute('motion');
      const reduced = m === 'reduce' || (m !== 'full' && matchMedia('(prefers-reduced-motion: reduce)').matches);
      const name = `${tag}${reduced ? '-reduced' : ''}-${size}px@2x`;
      btn.setAttribute('aria-busy', 'true');
      try {
        if (kind === 'gif') save(await toGIF(el, { scale: 2, reduced }), `${name}.gif`);
        if (kind === 'apng') save(await toAPNG(el, { scale: 2, reduced }), `${name}.apng.png`);
        if (kind === 'webp') save(await toWebP(el, { scale: 2, reduced }), `${name}.webp`);
        if (kind === 'lottie')
          save(
            new Blob([JSON.stringify(await toLottie(el, { reduced }))], { type: 'application/json' }),
            `${tag}${reduced ? '-reduced' : ''}.json`,
          );
      } finally {
        btn.removeAttribute('aria-busy');
      }
    }),
  );

  // Copy is CodeTabs' own button (site.ts), which copies the selected framework

  applyTrigger();
  syncStates();
  renderCode();
}
