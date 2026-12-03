# `<ani-clock>`

A scheduled / waiting status icon for queued jobs, scheduled sends and pending approvals. At rest the hands show a time. While `active`, the minute hand sweeps round.

```js
import 'ani-icons/clock';
```

```html
<ani-clock size="16" label="Sends at 9:00"></ani-clock>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `manual` |
| Animates when | `active`: the minute hand turns once every 1.5s; the hour hand stays put |
| Rendered as | `role="img"` with a label (or `aria-hidden` with `label=""`) |
| Parts | `shape` (face), `detail` (hour hand), `accent` (minute hand). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Scheduled" |
| Reduced motion | The minute hand gently pulses in opacity instead of turning |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = waiting. No icon-specific additions.

## Events

None. The clock is not interactive.

## Accessibility notes

- **Put the time in the label** (`"Sends at 9:00"`, `"Waiting for approval"`): it's an image, so the label is what's read.
- **For loading**, use `<ani-spinner>`, which is a live status region; this icon describes a state, not progress.

## Examples

```html
<li>Weekly report <ani-clock active label="Scheduled for Monday 9:00" size="14"></ani-clock></li>
```
