# `<ani-menu>`

A menu button whose three lines morph into a close (×) icon when the menu opens, so the same spot both opens and closes the navigation.

```js
import 'ani-icons/menu';
```

```html
<ani-menu size="24" label="Site menu"></ani-menu>
<nav id="site-nav" hidden>…</nav>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes, in two steps of ~175ms each. Opening: the outer lines slide together while the middle line fades, then rotate into an ×. Closing: the exact reverse, un-rotating first, then sliding apart. Toggling again mid-slide holds the bars for one step before they return |
| Rendered as | `<button aria-expanded="true\|false">` |
| Parts | `shape` (top and bottom bars), `accent` (middle bar). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Menu" |
| Reduced motion | Swaps between the lines and × instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). The menu has no icon-specific attributes. Use `--ani-stroke` to change the line weight.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | On click, Enter, or Space, before `active` flips. Cancelable. `active: true` means the menu is opening. |

## Accessibility notes

- Keep the label constant ("Menu"). `aria-expanded` announces "expanded" or "collapsed". Don't also swap the label to "Close menu", or the state is announced twice.
- The icon doesn't show or hide your panel. Listen for `ani-toggle` and toggle the panel's `hidden` attribute yourself.
- `aria-controls` on `<ani-menu>` is just a pointer for your own code. It is set on the outer element, so it doesn't reach the inner button across the shadow boundary. The relationship that matters, `aria-expanded`, is already on the button.
- When the menu closes because of something else (Escape, a link click, clicking outside), set `menu.active = false` so the icon and `aria-expanded` stay in sync. Then move focus back to the menu button with `menu.focus()`.

## Examples

```html
<ani-menu id="menu"></ani-menu>
<nav id="site-nav" hidden>
  <a href="/">Home</a> <a href="/docs">Docs</a>
</nav>

<script type="module">
  const nav = document.getElementById('site-nav');
  const setOpen = (open) => { menu.active = open; nav.hidden = !open; };

  // Button press (mouse, Enter, Space)
  menu.addEventListener('ani-toggle', (e) => { nav.hidden = !e.detail.active; });

  // Escape closes the menu and returns focus to the button
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.active) { setOpen(false); menu.focus(); }
  });
</script>
```
