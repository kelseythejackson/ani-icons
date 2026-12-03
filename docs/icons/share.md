# `<ani-share>`

A share button: one node linked to two others. On hover the outer nodes spread a little. While sharing, the links draw out from the source and the nodes they reach pop, on a loop.

```js
import 'ani-icons/share';
```

```html
<ani-share size="20" label="Share article"></ani-share>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: the outer nodes shift outward. `active`: links draw out and the outer nodes pop, on a 1s loop |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (source node), `detail` (links), `accent` (the two outer nodes). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Share" |
| Reduced motion | While `active`, the icon gently pulses in opacity. The hover shift has no easing |

**Async states.** With `ani-icons/status`, `pending` is the link loop and `success` is the shared check ("Sharing…", "Shared", "Couldn't share"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **sharing**, and only your code sets it. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. **Call `navigator.share()` or open your share menu here** (it fires inside the click, so the browser's user-activation is kept) |

## Accessibility notes

- **Name what's shared** when it isn't obvious from context: `label="Share this article"`.
- **If it opens your own menu**, give the menu its own focus handling; this icon is a plain button, not a menu trigger. For a disclosure-style menu use `<ani-chevron>` or `<ani-menu>` patterns instead.
- **A cancelled native share sheet rejects with `AbortError`.** Treat that as "back to rest", not an error (see the example).

## Examples

```html
<!-- Native share sheet where available, copy the link otherwise -->
<ani-share id="share" label="Share this page"></ani-share>
<script type="module">
  import 'ani-icons/share';
  import 'ani-icons/status';
  share.addEventListener('ani-toggle', async () => {
    const data = { title: document.title, url: location.href };
    if (!navigator.share) return share.track(navigator.clipboard.writeText(data.url), { success: 'Link copied' });
    try { await navigator.share(data); }
    catch (e) { if (e.name != 'AbortError') share.track(Promise.reject(e)).catch(() => {}); }
  });
</script>
```
