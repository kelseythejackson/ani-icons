// Motion strip: five copies of the icon, each triggered the same way and then
// frozen at an evenly spaced time. Timings come from the Web Animations API
// (getAnimations), i.e. from the library's real CSS, so nothing is hard-coded here.

const FRAMES = 5;
const MAX_TRACKS = 8;

const section = document.querySelector<HTMLElement>('[data-motion-strip]');
if (section) void build(section);

type Track = {
  name: string;
  kind: 'animation' | 'transition';
  delay: number;
  duration: number;
  loop: boolean;
  end: number;
};

async function build(section: HTMLElement) {
  const tag = section.dataset.tag!;
  const from: Record<string, string> = JSON.parse(section.dataset.from!);
  const to: Record<string, string | null> = JSON.parse(section.dataset.to!);
  const loop = section.dataset.loop === 'true';
  await customElements.whenDefined(tag);

  // Transitions only start from a rendered "before" style, so the section has to be
  // visible (not display:none) before the frames are created and triggered.
  section.hidden = false;
  const list = section.querySelector<HTMLOListElement>('[data-frames]')!;
  const frames = Array.from({ length: FRAMES }, () => {
    const li = document.createElement('li');
    const box = document.createElement('div');
    box.className = 'frame';
    const el = document.createElement(tag);
    // Decorative, not interactive, and always animated: these are still frames, so
    // they show the full motion even for visitors who prefer reduced motion.
    // No size attribute: the frame sets --ani-size from its own width (see MotionStrip.astro).
    for (const [k, v] of Object.entries({ trigger: 'manual', label: '', motion: 'full', ...from }))
      el.setAttribute(k, v);
    const time = document.createElement('span');
    box.append(el);
    li.append(box, time);
    list.append(li);
    return { el, time };
  });

  // 1. Resolve the "before" style of every node, 2. trigger the change.
  for (const { el } of frames) flush(el);
  for (const { el } of frames) apply(el, to);

  const tracks = collect(frames[0]!.el);
  const total = Math.max(0, ...tracks.map((t) => t.end));
  if (!total) {
    section.querySelector('[data-note]')!.textContent = 'This change is instant: no animation or transition runs.';
    return;
  }

  frames.forEach(({ el, time }, i) => {
    const t = (total * i) / (FRAMES - 1);
    for (const a of animationsOf(el)) {
      a.pause();
      a.currentTime = t;
    }
    time.textContent = `${Math.round(t)} ms`;
  });

  section.querySelector('[data-total]')!.textContent = `${Math.round(total)} ms${loop ? ' per cycle' : ''}`;
  renderTracks(section.querySelector<HTMLUListElement>('[data-tracks]')!, tracks, total);
}

function animationsOf(el: Element): Animation[] {
  return [...el.getAnimations(), ...(el.shadowRoot?.getAnimations() ?? [])];
}

function flush(el: Element) {
  getComputedStyle(el).opacity;
  el.shadowRoot?.querySelectorAll('*').forEach((n) => getComputedStyle(n).opacity);
}

function apply(el: Element, to: Record<string, string | null>) {
  for (const [k, v] of Object.entries(to)) {
    if (v === null) el.removeAttribute(k);
    else el.setAttribute(k, v);
  }
}

/** One entry per distinct animation/transition (several nodes often share the same one). */
function collect(el: Element): Track[] {
  const seen = new Map<string, Track>();
  for (const a of animationsOf(el)) {
    const timing = a.effect?.getComputedTiming();
    if (!timing) continue;
    const isAnim = 'animationName' in a;
    const raw = isAnim ? (a as CSSAnimation).animationName : (a as CSSTransition).transitionProperty;
    const name = raw.replace(/^ani-/, '');
    const delay = Number(timing.delay ?? 0);
    const duration = Number(timing.duration ?? 0);
    const loop = timing.iterations === Infinity;
    const end = delay + duration * (loop ? 1 : Number(timing.iterations ?? 1));
    const key = `${isAnim}|${name}|${delay}|${duration}|${loop}`;
    if (!seen.has(key)) seen.set(key, { name, kind: isAnim ? 'animation' : 'transition', delay, duration, loop, end });
  }
  return [...seen.values()].sort((a, b) => a.delay - b.delay || b.duration - a.duration);
}

function renderTracks(ul: HTMLUListElement, tracks: Track[], total: number) {
  const pct = (ms: number) => `${(ms / total) * 100}%`;
  for (const t of tracks.slice(0, MAX_TRACKS)) {
    const li = document.createElement('li');
    const label = document.createElement('span');
    label.className = 'track__label';
    const parts = [`${Math.round(t.duration)} ms`];
    if (t.delay) parts.push(`after ${Math.round(t.delay)} ms`);
    if (t.loop) parts.push('repeats');
    label.innerHTML = `<b></b> ${t.kind} · ${parts.join(' · ')}`;
    label.querySelector('b')!.textContent = t.name;
    const lane = document.createElement('span');
    lane.className = 'track__lane';
    lane.setAttribute('aria-hidden', 'true');
    const bar = document.createElement('span');
    bar.className = `track__bar${t.loop ? ' track__bar--loop' : ''}`;
    bar.style.left = pct(t.delay);
    bar.style.width = pct(t.loop ? total - t.delay : t.duration);
    lane.append(bar);
    li.append(label, lane);
    ul.append(li);
  }
  if (tracks.length > MAX_TRACKS) {
    const li = document.createElement('li');
    li.className = 'track__label';
    li.textContent = `+ ${tracks.length - MAX_TRACKS} more`;
    ul.append(li);
  }
}
