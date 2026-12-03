# `<ani-heart>`

A "like" or favorite toggle. It fills and pulses, with a burst ring, when activated, so the user gets immediate confirmation.

```js
import 'ani-icons/heart';
```

```html
<ani-heart size="24" label="Like post"></ani-heart>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` is added (pulse + ring once). The fill fades in (~0.2s), and fades out when `active` is removed |
| Rendered as | `<button aria-pressed="true\|false">` |
| Parts | `shape` (heart), `accent` (inner heart and burst ring). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Like" |
| Reduced motion | Fills and unfills instantly; no scale or ring |

## Props

Shared attributes are documented in the [main README](../../README.md#shared-api-all-icons). Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-active-color` | CSS color | `currentColor` | Fill and stroke while active |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | On click, Enter, or Space, before `active` flips. Cancelable. |

## Accessibility notes

- Keep the label constant ("Like"). `aria-pressed` announces "pressed" or "not pressed".
- For a read-only count display, use `trigger="manual"` so it isn't focusable.

## Examples

```html
<!-- Controlled: only flip after the server confirms -->
<ani-heart id="like" style="--ani-active-color:#e11d48"></ani-heart>
<script type="module">
  like.addEventListener('ani-toggle', async (e) => {
    e.preventDefault();
    const ok = await fetch('/api/like', { method: 'POST' }).then((r) => r.ok);
    if (ok) like.active = e.detail.active;
  });
</script>
```
