# `<ani-wifi>`

A Wi-Fi / connection status icon. At rest it shows a full signal. While `active` (connecting), the arcs light up from the inside out, on a loop.

```js
import 'ani-icons/wifi';
```

```html
<ani-wifi size="18" active label="Connecting to Wi-Fi"></ani-wifi>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `manual` |
| Animates when | `active`: each arc brightens in turn, 0.2s apart, on a 1.2s loop |
| Rendered as | `role="img"` with a label (or `aria-hidden` with `label=""`) |
| Parts | `shape` (arcs), `accent` (dot). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Wi-Fi" |
| Reduced motion | The arcs pulse together instead of in sequence (opacity only) |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = connecting. No icon-specific additions.

## Events

None. The Wi-Fi icon is not interactive.

## Accessibility notes

- **Update the label with the state** (`"Connecting to Wi-Fi"`, `"Connected"`, `"Offline"`): it's an image, so the label is what's read.
- **Announce changes** ("Back online") in a polite `role="status"` region; an image's label changing isn't announced by itself.
- **For offline**, dim it (`--ani-color` or `opacity`) and say so in the label.

## Examples

```html
<ani-wifi id="net"></ani-wifi>
<p id="net-status" role="status"></p>
<script type="module">
  import 'ani-icons/wifi';
  const show = () => {
    net.label = navigator.onLine ? 'Online' : 'Offline';
    net.style.opacity = navigator.onLine ? '' : '.4';
  };
  addEventListener('online', () => { show(); document.getElementById('net-status').textContent = 'Back online'; });
  addEventListener('offline', () => { show(); document.getElementById('net-status').textContent = 'You are offline'; });
  show();
</script>
```
