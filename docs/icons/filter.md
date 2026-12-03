# `<ani-filter>`

A filter toggle for tables, lists and search results. Turning on: the funnel fills and gives a small squeeze. Turning off: the fill fades out. Use the filled state to show "filters are applied".

```js
import 'ani-icons/filter';
```

```html
<ani-filter size="20" label="Filters"></ani-filter>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: fills (~0.2s) and squeezes in from the rim (~0.4s). Turning off: the fill fades out. Press: shrinks slightly |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (funnel, which fills), `accent` (inner triangle). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Filter" |
| Reduced motion | Fills and empties instantly, no squeeze |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = filters on; the filled color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable |

## Accessibility notes

- **If the button opens a filter panel** rather than switching filters on and off, it's a disclosure: use `trigger="manual"` inside your own `<button aria-expanded aria-controls="…">`, and set `active` when any filter is applied.
- **Say how many filters apply** in the label when you can: `label="Filters (2 applied)"`.
- **Announce result counts** ("12 results") in a `role="status"` region after filtering.

## Examples

```html
<!-- Opens a panel; the funnel fills while any filter is applied -->
<button type="button" aria-expanded="false" aria-controls="filters">
  <ani-filter trigger="manual" label="" size="16"></ani-filter> Filters
</button>
```
