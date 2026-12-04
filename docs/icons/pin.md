# `<ani-pin>`

A pin toggle for pinning messages, tabs, notes or columns. The body is an accent outline at rest. Pinning: the pin drops in at an angle, presses down and the body fills with the line color (or `--ani-active-color`), like the other icons that fill when on. Unpinning: the fill fades out.

```js
import 'ani-icons/pin';
```

```html
<ani-pin size="20" label="Pin message"></ani-pin>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: drops in tilted, presses down past rest and settles (~0.45s) while the body fills (~0.2s). Turning off: the fill fades out |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (cap and needle), `accent` (body, which fills when pinned). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Pin" |
| Reduced motion | Fills and empties instantly, no drop |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = pinned; the pinned color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable |

## Accessibility notes

- **Keep the label constant** ("Pin message"); `aria-pressed` says whether it's pinned. Avoid swapping to "Unpin", which would make screen readers announce "Unpin, pressed".
- **Moving the pinned item** (to the top of a list, say) can lose the user's place. Keep focus on the button and announce the move: "Pinned to top".

## Examples

```html
<!-- Controlled: only show pinned once the server agrees -->
<ani-pin id="pin" label="Pin note"></ani-pin>
<script type="module">
  import 'ani-icons/pin';
  pin.addEventListener('ani-toggle', async (e) => {
    e.preventDefault();
    await fetch('/api/notes/42/pin', { method: e.detail.active ? 'PUT' : 'DELETE' });
    pin.active = e.detail.active;
  });
</script>
```
