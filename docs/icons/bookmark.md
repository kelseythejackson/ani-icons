# `<ani-bookmark>`

A save / bookmark toggle for articles, products and search results. When saved, the ribbon fills from bottom to top and gives a small downward bounce, like dropping something into a pocket.

```js
import 'ani-icons/bookmark';
```

```html
<ani-bookmark size="24" label="Save article"></ani-bookmark>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` is added: fill rises from the bottom (~0.35s) with a small bounce. Removing `active` drains it back down |
| Rendered as | `<button aria-pressed="true\|false">` |
| Parts | `shape` (outline), `accent` (inner ribbon and saved fill). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Bookmark" |
| Reduced motion | Fills and empties instantly, with no bounce |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **saved**. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-active-color` | CSS color | `currentColor` | Fill and outline color while saved |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | On click, Enter, or Space, before `active` flips. `active: true` means saving. Cancelable |

## Accessibility notes

- **Keep the label constant** ("Save article"). `aria-pressed` announces "pressed" (saved) or "not pressed". Don't also swap the label to "Unsave", or the state is announced twice.
- **Name the item** when there are many on a page: `label="Save 'How refunds work'"`.
- **Only confirm a save that happened.** If saving needs the server, use the controlled pattern below, so the fill only rises once the save succeeds.
- **Tell people where saved items go** the first time, for example with a short status message: "Saved to Reading list".
- **Contrast:** the filled ribbon carries the state, so `--ani-active-color` needs at least 3:1 contrast against the background.

## Examples

```html
<!-- Controlled: fill only once the server confirms -->
<ani-bookmark id="save" label="Save article" style="--ani-active-color:#d97706"></ani-bookmark>
<p id="save-status" role="status"></p>
<script type="module">
  save.addEventListener('ani-toggle', async (e) => {
    e.preventDefault();
    const res = await fetch('/api/saved/123', { method: e.detail.active ? 'PUT' : 'DELETE' });
    if (!res.ok) return;
    save.active = e.detail.active;
    document.getElementById('save-status').textContent = e.detail.active ? 'Saved to Reading list' : 'Removed from Reading list';
  });
</script>

<!-- Read-only "saved" marker in a list (not a control) -->
<ani-bookmark trigger="manual" active label="Saved" size="16"></ani-bookmark>
```
