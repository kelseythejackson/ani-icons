# `<ani-more>`

A "more options" button for overflow menus on rows, cards and toolbars. Opening: the row of dots turns upright (⋯ to ⋮) while each dot pops in turn. Closing: it turns back.

```js
import 'ani-icons/more';
```

```html
<ani-more size="20" label="More options for invoice #1042"></ani-more>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: the row turns 90° (~0.35s, slight overshoot) while the dots pop, 60ms apart. Turning off: the row turns back |
| Rendered as | `<button aria-expanded>` |
| Parts | `shape` (the dots). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "More options" |
| Reduced motion | Swaps between ⋯ and ⋮ instantly, no pops |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = open. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Show or hide the menu here |

## Accessibility notes

- **Name what the options are for** on repeated rows: `label="More options for invoice #1042"`.
- **It's a disclosure button** (`aria-expanded`). Close the menu on Escape and when focus leaves it, set `active` back to false, and return focus to the button.

## Examples

```html
<ani-more id="more" label="More options"></ani-more>
<ul id="row-menu" role="menu" hidden>…</ul>
<script type="module">
  import 'ani-icons/more';
  const menu = document.getElementById('row-menu');
  more.addEventListener('ani-toggle', (e) => (menu.hidden = !e.detail.active));
  menu.addEventListener('keydown', (e) => { if (e.key == 'Escape') { more.active = false; menu.hidden = true; more.focus(); } });
</script>
```
