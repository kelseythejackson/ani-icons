# `<ani-info>`

An info button that opens a toggletip or a help panel. Opening: the "i" hops and the circle takes on a light tint. Closing: the tint fades.

```js
import 'ani-icons/info';
```

```html
<ani-info size="16" label="About billing cycles"></ani-info>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: the "i" hops 2 units and settles (~0.4s) while the circle tints to 15% (~0.2s). Turning off: the tint fades |
| Rendered as | `<button aria-expanded>` |
| Parts | `shape` (circle, which tints), `detail` (the "i"). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "More info" |
| Reduced motion | The tint changes instantly; no hop |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = open; the open color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Show or hide the tip here |

## Accessibility notes

- **A toggletip, not a tooltip**: content that appears on click works for touch and keyboard users; hover-only tooltips don't. Put the tip's text in a `role="status"` region next to the button so it's announced when it appears.
- **Name the topic** in the label (`label="About billing cycles"`); several plain "More info" buttons are hard to tell apart.
- **Close on Escape** and when focus moves elsewhere.

## Examples

```html
<label>Billing cycle <ani-info id="tip" label="About billing cycles" size="16"></ani-info></label>
<span id="tip-text" role="status"></span>
<script type="module">
  import 'ani-icons/info';
  const text = document.getElementById('tip-text');
  tip.addEventListener('ani-toggle', (e) => (text.textContent = e.detail.active ? 'You are billed on the 1st of each month.' : ''));
</script>
```
