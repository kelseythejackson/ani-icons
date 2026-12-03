# `<ani-link>`

A copy-link button for permalinks, share menus and headings. On hover the two halves of the chain pull apart a little. While copying they pull apart and snap together, on a loop.

```js
import 'ani-icons/link';
```

```html
<ani-link size="18"></ani-link>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: the halves move 1 unit apart. `active`: apart and snap together, on a 0.9s loop |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (upper link), `accent` (lower link). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Copy link" |
| Reduced motion | While `active`, the icon gently pulses in opacity. The hover shift has no easing |

**Async states.** With `ani-icons/status`, `pending` is the snap loop and `success` is the shared check ("Copying link…", "Link copied", "Couldn't copy link"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **copying**, and only your code sets it. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Copy the link here (it fires inside the click, so clipboard access is allowed) |

## Accessibility notes

- **Say which link** when there are several: `label="Copy link to this section"`.
- **Copying is usually instant**, so the pending loop barely shows; the check and the "Link copied" announcement from `ani-icons/status` are what matter.
- **For copying text or code**, use `<ani-copy>`, which has its own check and announcement without the add-on.

## Examples

```html
<h2 id="install">Install <ani-link id="perma" label="Copy link to Install" size="16"></ani-link></h2>
<script type="module">
  import 'ani-icons/link';
  import 'ani-icons/status';
  perma.addEventListener('ani-toggle', () => {
    const url = new URL('#install', location.href).href;
    perma.track(navigator.clipboard.writeText(url)).catch(() => {});
  });
</script>
```
