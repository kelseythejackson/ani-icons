# `<ani-plus>`

An add / create button that turns into a close ×, for "new" menus and floating action buttons. Opening: the + spins 135° into an ×. Closing: it spins back.

```js
import 'ani-icons/plus';
```

```html
<ani-plus size="24" label="Create"></ani-plus>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: rotates 135° with a slight overshoot (~0.4s) |
| Rendered as | `<button aria-expanded>` |
| Parts | `shape` (the two strokes). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Add" |
| Reduced motion | Swaps between + and × instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = open. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Show or hide what it opens here |

## Accessibility notes

- **It's a disclosure button**, so the state is `aria-expanded` and the label stays constant ("Create", announced as "Create, collapsed / expanded").
- **If it adds something directly** (no menu), you don't want an open state: use `trigger="manual"` inside your own `<button>`, or keep `active` off.
- **Close on Escape** and return focus to the button when the menu closes.

## Examples

```html
<!-- Floating "create" button with a menu -->
<ani-plus id="fab" label="Create" size="28"></ani-plus>
<ul id="create-menu" hidden>…</ul>
<script type="module">
  import 'ani-icons/plus';
  fab.addEventListener('ani-toggle', (e) => (document.getElementById('create-menu').hidden = !e.detail.active));
</script>
```
