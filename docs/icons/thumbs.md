# `<ani-thumbs>`

A thumbs-up toggle for feedback widgets ("Was this helpful?"), reactions and approvals. Turning on: the hand tilts up with a bounce and fills. Turning off: the fill fades out.

```js
import 'ani-icons/thumbs';
```

```html
<ani-thumbs size="20"></ani-thumbs>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: tilts up 14° from the wrist and settles (~0.45s) while the hand fills (~0.2s). Turning off: the fill fades out. Press: shrinks slightly |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (hand, which fills), `detail` (cuff outline), `accent` (cuff fill). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Helpful" |
| Reduced motion | Fills and empties instantly, no tilt |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = on; the filled color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable |

## Accessibility notes

- **Match the label to the question**: "Helpful" under "Was this helpful?", "Like" for reactions, "Approve" for reviews.
- **For a thumbs-down beside it**, mirror the icon with CSS (`transform: scaleY(-1)` on the element) and give it its own label ("Not helpful"). Make the pair exclusive in your code: turning one on turns the other off.

## Examples

```html
<p>Was this page helpful?</p>
<ani-thumbs id="yes" label="Helpful"></ani-thumbs>
<ani-thumbs id="no" label="Not helpful" style="transform: scaleY(-1)"></ani-thumbs>
<script type="module">
  import 'ani-icons/thumbs';
  for (const [me, other] of [[yes, no], [no, yes]])
    me.addEventListener('ani-toggle', (e) => { if (e.detail.active) other.active = false; });
</script>
```
