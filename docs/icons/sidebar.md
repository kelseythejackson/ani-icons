# `<ani-sidebar>`

A show / hide sidebar toggle for app layouts, editors and docs. Opening: the divider slides out and the panel fills in solid. Closing: it slides back in. In right-to-left languages the panel is drawn on the right.

```js
import 'ani-icons/sidebar';
```

```html
<ani-sidebar size="20"></ani-sidebar>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: the divider moves 3 units and the solid panel grows in or out (~0.3s, slight overshoot) |
| Rendered as | `<button aria-expanded>` |
| Parts | `shape` (window), `detail` (divider), `accent` (panel, solid while open). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Sidebar" |
| Direction | Panel on the left. Mirrors inside `dir="rtl"` |
| Reduced motion | Switches instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = open; the panel takes `--ani-accent-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Show or hide the sidebar here |

## Accessibility notes

- **Name the sidebar** if there's more than one panel: `label="Navigation"`, `label="Comments panel"`.
- **Point at it** with `aria-controls` on your own wrapper button if you need to, and keep focus on this button when the sidebar closes.
- **On small screens**, a sidebar that overlays the page is a dialog: trap focus in it while open and close it on Escape.

## Examples

```html
<ani-sidebar id="toggle" active></ani-sidebar>
<nav id="side">…</nav>
<script type="module">
  import 'ani-icons/sidebar';
  toggle.addEventListener('ani-toggle', (e) => (document.getElementById('side').hidden = !e.detail.active));
</script>
```
