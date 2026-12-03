# `<ani-check>`

A success checkmark. A circle draws itself, the tick strokes in, then the mark gives a small pop, confirming that an action such as saving or submitting worked.

```js
import 'ani-icons/check';
```

```html
<ani-check size="24" label="Saved" color="#16a34a"></ani-check>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `manual` |
| Animates when | `active` is added: circle draws (~0.4s), tick draws (~0.3s), then a pop. Removing `active` hides it instantly |
| Rendered as | `role="status"` live region; its text is added only when `active` turns on. `aria-hidden` when `label=""`. With `trigger="click"`, a `<button aria-pressed>` |
| Parts | `shape` (circle), `accent` (tick). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Success" |
| Reduced motion | Appears fully drawn at once; no drawing or pop |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). The checkmark has no icon-specific attributes. Set the success color with `--ani-active-color`, since the check only shows while `active`: `<ani-check style="--ani-active-color: #16a34a">`. A theme-wide `--ani-active-color` (set on `:root` for likes and saves) applies here too, so set it on the check itself if the two should differ. `color` and `--ani-color` apply only when no active color is set anywhere. Set the line weight with `--ani-stroke`.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Only with `trigger="click"`: on click, Enter, or Space, before `active` flips. Cancelable. |

## Accessibility notes

- **Use a specific label** that says what succeeded, like "Saved" or "Message sent", rather than the default "Success".
- **Announced on success, not on insertion.** The live region stays empty while inactive, and the label is added when `active` turns on, which is when screen readers announce it. So you can place `<ani-check>` in the page ahead of time.
- **Put it in the page before activating it.** Screen readers may ignore live regions that are added and filled at the same moment. If you create the element dynamically, insert it first, then set `active` on a later frame.
- **If visible text already says it worked** (for example a "Saved" message next to it), set `label=""` so the success isn't announced twice.
- **Color isn't the only signal.** The tick shape carries the meaning, so any `color` works, but check it has at least 3:1 contrast against the background.
- **As a "mark complete" toggle** (`trigger="click"`), give it a label naming the action, e.g. `label="Mark task complete"`. `aria-pressed` announces the state.

## Examples

```html
<!-- Spinner while saving, checkmark when done. The button text carries the state,
     so both icons are decorative. -->
<button id="save">
  <ani-spinner size="16" label="" hidden></ani-spinner>
  <ani-check size="16" label="" hidden></ani-check>
  <span>Save</span>
</button>
<script type="module">
  const [spinner, check] = save.querySelectorAll('ani-spinner, ani-check');
  const text = save.querySelector('span');
  save.addEventListener('click', async () => {
    check.hidden = true;                // an inactive check is blank but still takes space
    check.active = false;
    spinner.hidden = false;
    text.textContent = 'Saving…';
    await fetch('/api/save', { method: 'POST' });
    spinner.hidden = true;
    check.hidden = false;
    check.active = true;
    text.textContent = 'Saved';
  });
</script>

<!-- Standalone confirmation, announced as "Profile updated" -->
<ani-check id="done" size="32" label="Profile updated" color="#16a34a"></ani-check>
<script type="module">
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch('/api/profile', { method: 'PUT', body: new FormData(form) });
    done.active = true;
  });
</script>

<!-- Replay the animation (e.g. on a second save) -->
<script type="module">
  check.active = false;
  void check.offsetWidth;   // flush styles so the animation restarts
  check.active = true;
</script>
```
