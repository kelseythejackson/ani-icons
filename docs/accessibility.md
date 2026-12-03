# Accessibility guide

The icons handle the mechanics: real buttons, states, focus, live regions and a designed reduced-motion version of every motion. This guide covers the decisions that stay with you: whether an icon is a control or decoration, what to call it, and how much motion a page should run.

## Control or decoration?

Each icon renders as one of four things, depending on its kind and `trigger`:

| What it is | When | What assistive tech gets |
| --- | --- | --- |
| A toggle button | Toggles (heart, bell, eye…) with the default `trigger="click"` | `<button aria-pressed>`, or `aria-expanded` for disclosures (menu, chevron, more…) |
| An action button | Actions (copy, send, trash…) with `trigger="click"` | A plain `<button>` with a constant name |
| An indicator | spinner, check, alert, progress | `role="status"` (spinner, check), `role="alert"` (alert), `role="progressbar"` (progress) |
| An image | `trigger="manual"`, `hover`, `in-view` or `loop` | `role="img"` with the label, or hidden with `label=""` |

Pick by what the user does with it:

- **They press it, and the icon is the whole control:** keep the default `trigger="click"`. Give it a `label`.
- **They press something else, and the icon decorates it** (a link, a menu item, your own `<button>`): use `trigger="manual" label=""`, and put the name on that element. A clickable icon inside another button makes a nested button, which browsers and screen readers handle badly.
- **It shows state the user doesn't control** (a sync indicator, a verified badge): `trigger="manual"` with a `label` if the state matters, or `label=""` if nearby text already says it.

A clickable icon always has a name: `label=""` on a button falls back to the icon's default label rather than leaving it unnamed.

## Labels

- **Name the action, not the picture.** "Like post", not "Heart". "Delete invoice 1042", not "Trash".
- **Keep toggle labels constant.** The state is announced separately ("Like post, toggle button, pressed"), so a label that changes with the state would say it twice. Play/pause is the one icon that swaps its label, as media players do.
- **Be specific when there are several.** A list of buttons all called "Download" is hard to tell apart; `label="Download report.pdf"` isn't.
- **Translate labels** with the rest of your UI. The defaults are English.

## Motion

### Reduced motion

Under `prefers-reduced-motion: reduce`, every icon swaps in its own quieter version: fills without pulses, instant swaps instead of morphs, a gentle opacity change instead of movement. The motion doesn't just stop, so the state change is still visible. Each icon's page lists its version in the Behavior table under "Reduced motion".

Override it per instance with `motion="reduce"` (always reduced) or `motion="full"` (always full). Only use `motion="full"` where the motion carries meaning that the reduced version loses, and never on a loop.

### Loops, and WCAG 2.2.2 (Pause, Stop, Hide)

Motion that starts on its own, lasts more than five seconds and runs alongside other content needs a way to pause it. That covers `trigger="loop"` and a spinner left running.

- **Loops pause themselves off-screen and in background tabs,** and don't animate at all under reduced motion. That isn't a pause control: a visitor who didn't set reduced motion still sees them move.
- **Give long-running loops a pause button.** Switching the trigger stops a loop at rest:

  ```html
  <button type="button" aria-pressed="false" id="pause-loops">Pause animations</button>
  <script type="module">
    const btn = document.getElementById('pause-loops');
    btn.addEventListener('click', () => {
      const paused = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(paused));
      document.querySelectorAll('[trigger="loop"], [data-loop]').forEach((el) => {
        el.dataset.loop = '';   // remember which icons loop
        el.setAttribute('trigger', paused ? 'manual' : 'loop');
      });
    });
  </script>
  ```

- **Prefer `in-view` or `hover` to `loop`** when the point is to show the motion once. They play and stop.
- **Stop spinners when the work stops.** Set `paused` on `<ani-spinner>`, or remove it, as soon as the request settles. A spinner that never stops reads as a hang, and counts as auto-playing motion.

## Announcements

- **Toggles announce their state** through `aria-pressed` or `aria-expanded`; you don't need a live region for them.
- **Check and alert announce when they turn on** (politely and assertively). Copy announces "Copied" itself. Don't add your own announcement for the same event, or it's heard twice.
- **Action icons are silent on their own.** With `ani-icons/status`, `track()` announces pending, success and error for you. Without it, announce the outcome in your own `role="status"` region.
- **Icons in playback modes never announce,** so a looping checkmark doesn't keep saying "Success".

## Keyboard and focus

- **Enter and Space work, and focus is the real button's,** so `el.focus()` works.
- **Don't disable the button the user just pressed** to prevent double clicks: its focus drops to the top of the page. Ignore clicks while `active` instead; `ani-icons/status` does this for you while pending.
- **Hover-only effects are mirrored on focus.** Nudge icons (back, external, trash…) also move on `:focus-visible`, and `trigger="hover"` with a `target` also plays when focus is inside that target.
- **Theme the focus ring** with `--ani-focus-color` and `--ani-focus-radius` if the default (`Highlight`) doesn't stand out on your background.

## Color and contrast

- **Icons use `currentColor`,** so they meet the same contrast as the text around them. Check `--ani-active-color` separately: a pale active color on a white background can fail the 3:1 that WCAG 1.4.11 asks of meaningful graphics.
- **Don't rely on color alone for state.** Every toggle also changes shape or fill (a filled heart, a slashed eye), so the state reads in grayscale.
- **Windows High Contrast (forced colors):** strokes switch to the system `CanvasText` color automatically.

## Checklist

1. Every clickable icon has a `label` that names its action.
2. Decorative icons inside links or buttons use `trigger="manual" label=""`.
3. Any `trigger="loop"` that runs for more than five seconds has a pause control.
4. Spinners stop when the work does.
5. Async actions announce their outcome (with `ani-icons/status`, or your own live region).
6. Custom `--ani-active-color` values meet 3:1 against their background.
7. Turn on reduced motion in your OS and check that every state change is still visible.
