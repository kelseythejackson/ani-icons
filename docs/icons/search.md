# `<ani-search>`

A search button that morphs into a close (×) icon when your search field opens, so the same spot opens and dismisses search. The magnifier's handle grows into one stroke of the ×, the lens shrinks away, and the second stroke draws in.

```js
import 'ani-icons/search';
```

```html
<ani-search size="24" label="Search"></ani-search>
<form role="search" hidden>…</form>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes (~0.3s each way): magnifier → × when opening, × → magnifier when closing |
| Rendered as | `<button aria-expanded="true\|false">` |
| Parts | `shape` (lens and handle), `accent` (lens center and second × stroke). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Search" |
| Reduced motion | Swaps between magnifier and × instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **search open**. The search icon has no icon-specific attributes.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | On click, Enter, or Space, before `active` flips. `active: true` means opening. Cancelable |

## Accessibility notes

- **Keep the label constant** ("Search"). `aria-expanded` announces "expanded" or "collapsed". Don't swap it to "Close search", or the state is announced twice.
- **The icon doesn't show or hide your search field.** Listen for `ani-toggle`, toggle the field, and **move focus into the field when it opens**. That's the point of opening it.
- **Escape should close it.** Set `active = false`, hide the field, and return focus to the icon.
- **Give the field a real label** (a visible `<label>` or `aria-label`) and wrap it in a `role="search"` landmark.
- `aria-controls` on `<ani-search>` doesn't reach the inner button across the shadow boundary (the same limit as `<ani-menu>`). `aria-expanded` is the relationship that matters, and it's already on the button.

## Examples

```html
<header>
  <ani-search id="toggle"></ani-search>
  <form id="search" role="search" hidden>
    <label for="q">Search articles</label>
    <input id="q" type="search">
  </form>
</header>
<script type="module">
  const form = document.getElementById('search');
  const q = document.getElementById('q');
  const close = () => { toggle.active = false; form.hidden = true; toggle.focus(); };

  toggle.addEventListener('ani-toggle', (e) => {
    form.hidden = !e.detail.active;
    if (e.detail.active) requestAnimationFrame(() => q.focus());   // after it's visible
  });
  form.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
</script>
```
