<!-- Copy to docs/icons/<name>.md and replace every {placeholder}. -->

# `<ani-{name}>`

{One sentence: what the icon represents and what its animation communicates.}

```js
import 'ani-icons/{name}';
```

```html
<ani-{name} size="24" label="{Accessible name}"></ani-{name}>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `{click | manual}` |
| Animates when | {e.g. `active` is set / always / on hover} |
| Rendered as | {`<button aria-pressed>` / `<button aria-expanded>` / `role="img"` / `role="status"`} |
| Parts | {Which of `shape` (main silhouette), `detail` (secondary marks), `accent` (the accent mark, colored by `--ani-accent-color`, and animation flourishes) this icon exposes, and what each covers} |
| Default label | "{Label}" |
| Reduced motion | {What replaces the motion, e.g. "fills instantly, no pulse"} |

{Action icons with a busy state (listed in `ICONS` in src/status.js) add:}
**Async states.** With `ani-icons/status`, `pending` {is the busy motion}, then {success / error look} ("{Pending…}", "{Done}", "{Couldn't …}"). See [Async states](../../README.md#async-states-pending-success-error).

{Playback (`trigger="hover"`, `in-view`, `loop`) plays the same change a click would. Mention it only if this icon's motion is driven by something other than `active` (e.g. `done`, `--ani-nudge`).}

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `target`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `{attr}` | {type} | {default} | {description} |
| `--ani-{name}-{thing}` | {type} | {default} | {description} |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | {Before the state flips on click. Cancelable.} |

{Non-interactive icons (`role="img"`, `role="status"`): replace the table with "None. The {name} is not interactive."}

## Accessibility notes

- {Is the label expected to change with state? (Usually no: let aria-pressed or aria-expanded carry state.)}
- {Anything the consumer must wire up, e.g. a live region for an action's outcome when not using `ani-icons/status`. Note that attributes like `aria-controls` on the host don't reach the inner button.}
- {What reduced motion keeps visible, if that isn't obvious from the Behavior table.}

## Examples

```html
<!-- {Example title} -->
{markup}
```
