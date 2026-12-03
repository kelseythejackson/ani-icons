# `<ani-sort>`

A sort order toggle for tables and lists. At rest the bars run short to long (ascending); `active` turns them long to short (descending). Switching: the bars change length one after the other and the arrow dips.

```js
import 'ani-icons/sort';
```

```html
<ani-sort size="18"></ani-sort>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: the top and bottom bars swap lengths (~0.3s, the second 80ms after the first). Turning on also dips the arrow (~0.35s) |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (arrow), `detail` (middle bar), `accent` (the two bars that trade lengths). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Descending" |
| Reduced motion | The bars change instantly; no dip |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = descending. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Re-sort here |

## Accessibility notes

- **In a sortable table, the column header owns the state**: put `aria-sort="ascending"` or `"descending"` on the `<th>`, make the header text a `<button>`, and use the icon decoratively inside it (`trigger="manual" label=""`), setting `active` to match.
- **As a standalone toggle**, the label "Descending" with `aria-pressed` reads as "Descending, pressed" when the list is in descending order.

## Examples

```html
<th aria-sort="ascending" id="th">
  <button type="button" id="by-date">Date <ani-sort trigger="manual" label="" size="14"></ani-sort></button>
</th>
<script type="module">
  import 'ani-icons/sort';
  const icon = document.querySelector('#by-date ani-sort');
  document.getElementById('by-date').addEventListener('click', () => {
    icon.active = !icon.active;
    th.setAttribute('aria-sort', icon.active ? 'descending' : 'ascending');
    // re-sort the rows here
  });
</script>
```
