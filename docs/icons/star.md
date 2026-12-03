# `<ani-star>`

A favorite / star toggle for starring repos, messages, contacts or anything worth finding again. Starring: the star fills, twirls one point round and pops. Unstarring: the fill fades out.

```js
import 'ani-icons/star';
```

```html
<ani-star size="20" label="Star repository"></ani-star>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: fills (~0.2s) and turns 72° into place with a pop (~0.5s). Turning off: the fill fades out. Press: shrinks slightly |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (star, which fills), `accent` (small inner star). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Favorite" |
| Reduced motion | Fills and empties instantly, no twirl |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = starred; the filled color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable |

## Accessibility notes

- **Keep the label constant**; `aria-pressed` carries starred / not starred.
- **Not for ratings.** A row of five stars is a rating input; build it from radio buttons (one per value), and use `<ani-star trigger="manual" label="">` inside each label if you want the motion.
- **Show a count?** Put it outside the icon, as text: "Star, 1.2k".

## Examples

```html
<!-- Optimistic: star now, roll back if the request fails -->
<ani-star id="star" label="Star repository"></ani-star>
<script type="module">
  import 'ani-icons/star';
  star.addEventListener('ani-toggle', async (e) => {
    const res = await fetch('/api/star', { method: e.detail.active ? 'PUT' : 'DELETE' });
    if (!res.ok) star.active = !e.detail.active;
  });
</script>
```
