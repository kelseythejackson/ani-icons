# `<ani-close>`

A close / dismiss button for dialogs, toasts, banners and panels. On hover the × turns a quarter turn. On press it pinches in.

```js
import 'ani-icons/close';
```

```html
<ani-close size="20" label="Close dialog"></ani-close>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it), keyboard focus or `--ani-nudge: 1`: turns 90° (~0.35s, slight overshoot). Press: shrinks to 80% |
| Rendered as | `<button>` with a constant label and no pressed state |
| Parts | `shape` (the ×). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Close" |
| Reduced motion | Turns without easing or overshoot |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` or `1` | `0` | Set to `1` to show the hover motion from outside, for a decorative icon inside your own button |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Close here |

## Accessibility notes

- **Say what closes** when it isn't obvious: `label="Close dialog"`, `label="Dismiss notification"`.
- **Escape should close too**, and focus should return to whatever opened the dialog.
- **Not for menus.** A button that opens and closes something should be one toggle with `aria-expanded` (`<ani-menu>`, `<ani-plus>`), not separate open and close buttons.

## Examples

```html
<dialog id="dlg">
  <ani-close id="x" label="Close dialog"></ani-close>
  …
</dialog>
<script type="module">
  import 'ani-icons/close';
  x.addEventListener('ani-toggle', () => dlg.close());
</script>
```
