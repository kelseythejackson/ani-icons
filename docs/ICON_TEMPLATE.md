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
| Parts | {Which of `shape` (main silhouette), `detail` (secondary marks), `accent` (animation flourishes) this icon exposes, and what each covers} |
| Default label | "{Label}" |
| Reduced motion | {What replaces the motion, e.g. "fills instantly, no pulse"} |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `{attr}` | {type} | {default} | {description} |
| `--ani-{name}-{thing}` | {type} | {default} | {description} |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | {Before the state flips on click. Cancelable.} |

## Accessibility notes

- {Is the label expected to change with state? (Usually no: let aria-pressed or aria-expanded carry state.)}
- {Anything the consumer must wire up, e.g. `aria-controls` pointing at the menu panel.}

## Examples

```html
<!-- {Example title} -->
{markup}
```
