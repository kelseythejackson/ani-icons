# `<ani-flag>`

A flag toggle for marking items to follow up, reporting content, or setting milestones. Flagging: the flag waves out from the pole and fills. Unflagging: the fill fades out.

```js
import 'ani-icons/flag';
```

```html
<ani-flag size="20" label="Flag for follow-up"></ani-flag>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: the flag waves (three skews from the pole, ~0.6s) while it fills (~0.2s). Turning off: the fill fades out |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (flag, which fills), `detail` (pole), `accent` (inner flag). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Flag" |
| Reduced motion | Fills and empties instantly, no wave |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = flagged; the filled color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable |

## Accessibility notes

- **Say what flagging means** in the label: "Flag for follow-up", "Report comment".
- **Reporting usually needs a reason**: cancel the toggle (`e.preventDefault()`), open a dialog, and set `active` once the report is sent.

## Examples

```html
<ani-flag id="flag" label="Flag for follow-up" style="--ani-active-color: #d92d20"></ani-flag>
<script type="module">
  import 'ani-icons/flag';
  flag.addEventListener('ani-toggle', (e) => fetch('/api/messages/7/flag', { method: e.detail.active ? 'PUT' : 'DELETE' }));
</script>
```
