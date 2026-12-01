# `<ani-calendar>`

A date picker button. Opening: the binder rings hop and a picked day pops into the grid. Closing: the day fades away.

```js
import 'ani-icons/calendar';
```

```html
<ani-calendar size="20"></ani-calendar>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: the rings hop 1.5 units (~0.35s) and the day pops in from 30% with an overshoot (~0.3s). Turning off: the day shrinks and fades |
| Rendered as | `<button aria-expanded>` |
| Parts | `shape` (page), `detail` (header line and rings), `accent` (picked day). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Choose date" |
| Reduced motion | The day fades in and out without scaling; no hop |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = open; the day's color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Open or close the picker here |

## Accessibility notes

- **Include the current value in the label** once there is one: `label="Choose date, 12 March 2027"`.
- **Let people type the date too**: keep a text input beside the button; a grid picker is slow with a keyboard or screen reader.
- **Close on Escape**, set `active` back to false, and return focus to the button.

## Examples

```html
<input id="due" type="text" placeholder="DD/MM/YYYY" aria-label="Due date">
<ani-calendar id="pick" label="Choose due date"></ani-calendar>
<div id="picker" role="dialog" aria-label="Choose due date" hidden>…</div>
<script type="module">
  import 'ani-icons/calendar';
  pick.addEventListener('ani-toggle', (e) => (document.getElementById('picker').hidden = !e.detail.active));
</script>
```
