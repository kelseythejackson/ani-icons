# `<ani-comment>`

A comment / reply button. On hover the speech bubble lifts a little. While posting, its three dots bounce like a typing indicator.

```js
import 'ani-icons/comment';
```

```html
<ani-comment size="20" label="Reply"></ani-comment>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: the bubble lifts 1 unit. `active`: the dots bounce in turn, on a 1s loop |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (bubble), `accent` (dots). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Comment" |
| Reduced motion | While `active`, the icon gently pulses in opacity; the dots don't bounce |

**Async states.** With `ani-icons/status`, `pending` is the typing loop and `success` is the shared check ("Posting…", "Posted", "Couldn't post"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **posting**, and only your code sets it. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Open the composer, or post, here |

## Accessibility notes

- **Show a count as text** next to it ("Comments, 12"), not in the icon.
- **For "someone else is typing"**, use `trigger="manual"` and `active` in your conversation view, and announce it in a polite `role="status"` region ("Sam is typing").

## Examples

```html
<textarea id="draft"></textarea>
<ani-comment id="post" label="Post comment"></ani-comment>
<script type="module">
  import 'ani-icons/comment';
  import 'ani-icons/status';
  post.addEventListener('ani-toggle', () => {
    post.track(fetch('/api/comments', { method: 'POST', body: draft.value })
      .then((r) => { if (!r.ok) throw r; draft.value = ''; })).catch(() => {}); // the icon shows the error
  });
</script>
```
