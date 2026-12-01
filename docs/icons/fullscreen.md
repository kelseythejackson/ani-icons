# `<ani-fullscreen>`

An enter / exit full screen toggle for video, editors and dashboards. Each of the four corners turns about its own center, so the outward corners of "enter" become the inward corners of "exit".

```js
import 'ani-icons/fullscreen';
```

```html
<ani-fullscreen size="20"></ani-fullscreen>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: each corner turns 180° with a slight overshoot (~0.35s). Press: shrinks slightly |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (the four corners). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Full screen" |
| Reduced motion | Swaps between outward and inward corners instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = full screen. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Enter or exit full screen here |

## Accessibility notes

- **Keep the label "Full screen"**; `aria-pressed` says whether it's on.
- **Keep it in sync** with the browser: the user can leave full screen with Escape. Listen for `fullscreenchange` and set `active` from `document.fullscreenElement`.

## Examples

```html
<div id="player">…</div>
<ani-fullscreen id="fs"></ani-fullscreen>
<script type="module">
  import 'ani-icons/fullscreen';
  fs.addEventListener('ani-toggle', (e) => {
    e.preventDefault(); // follow the browser's state, not the click
    document.fullscreenElement ? document.exitFullscreen() : document.getElementById('player').requestFullscreen();
  });
  document.addEventListener('fullscreenchange', () => (fs.active = !!document.fullscreenElement));
</script>
```
