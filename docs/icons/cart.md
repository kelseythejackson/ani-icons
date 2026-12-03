# `<ani-cart>`

An add-to-cart button. On hover the cart rolls forward a touch. An item sits in the cart at rest. While adding, it drops in again and the cart bumps as it lands, on a loop.

```js
import 'ani-icons/cart';
```

```html
<ani-cart size="20" label="Add to cart: Linen shirt"></ani-cart>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: the cart shifts 1 unit forward. `active`: the item drops in again and the cart bumps, on a 1s loop. At rest the item shows in the cart |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (cart), `detail` (wheels), `accent` (item). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Add to cart" |
| Reduced motion | While `active`, the cart gently pulses in opacity; no item drops |

**Async states.** With `ani-icons/status`, `pending` is the drop loop and `success` is the shared check ("Adding to cart…", "Added to cart", "Couldn't add to cart"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **adding**, and only your code sets it. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Add the item here |

## Accessibility notes

- **Name the product** in the label when there are several on a page: `label="Add to cart: Linen shirt"`.
- **Confirm with text**, not only the check: update the cart count in a visible, `aria-live` region ("Cart, 3 items"). `ani-icons/status` announces "Added to cart" for you.
- **Repeat clicks while adding** are ignored by `ani-icons/status`; without it, ignore them yourself rather than disabling the button.

## Examples

```html
<ani-cart id="add" label="Add to cart: Linen shirt"></ani-cart>
<script type="module">
  import 'ani-icons/cart';
  import 'ani-icons/status';
  add.addEventListener('ani-toggle', () => {
    add.track(fetch('/api/cart', { method: 'POST', body: JSON.stringify({ sku: 'LS-01' }) })
      .then((r) => { if (!r.ok) throw r; })).catch(() => {}); // the icon shows the error
  });
</script>
```
