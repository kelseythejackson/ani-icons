# `<ani-location>`

A "use my location" button for maps, store finders and address forms. On hover the pin lifts. While locating, the pin bounces and a ring pulses out from its tip.

```js
import 'ani-icons/location';
```

```html
<ani-location size="20"></ani-location>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: the pin lifts 1.5 units. `active`: bounces, and the ring pulses out as it lands, on a 1s loop |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (pin), `detail` (its center), `accent` (ring). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Use my location" |
| Reduced motion | While `active`, the pin dims and the ring glows faintly in place; nothing moves |

**Async states.** With `ani-icons/status`, `pending` is the bounce and `success` is the shared check ("Locating…", "Location found", "Couldn't get your location"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **locating**, and only your code sets it. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Ask for the position here |

## Accessibility notes

- **Ask on click, not on page load**: the browser's permission prompt makes sense right after the user asks for their location.
- **Offer another way in** (a search box for a place or postcode), since location may be denied or unavailable.

## Examples

```html
<ani-location id="me"></ani-location>
<script type="module">
  import 'ani-icons/location';
  import 'ani-icons/status';
  me.addEventListener('ani-toggle', () => {
    const where = new Promise((ok, fail) => navigator.geolocation.getCurrentPosition(ok, fail, { timeout: 10000 }));
    me.track(where).then((pos) => showNearby(pos.coords), () => {});
  });
</script>
```
