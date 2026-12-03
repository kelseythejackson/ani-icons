# `<ani-undo>`

An undo button for editors, forms and "item deleted" toasts. On hover the curved arrow swings back a little. On press it swings further, then springs back with a slight overshoot. In right-to-left languages it curls, and swings, the other way.

```js
import 'ani-icons/undo';
```

```html
<ani-undo size="20" label="Undo"></ani-undo>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: arrow swings back 18° (~0.35s, slight overshoot). Mouse/touch press, or holding Space: swings to 40°, springs back on release |
| Rendered as | `<button>` with a constant label and no pressed state |
| Parts | `shape` (arrow), `accent` (arrowhead). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Undo" |
| Direction | Curls to the left. Mirrors inside `dir="rtl"`, and the swing mirrors with it |
| Reduced motion | The arrow turns without easing or overshoot |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` or `1` | `0` | Set to `1` to show the hover swing from outside, for a decorative icon inside your own button |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Undo here |

## Accessibility notes

- **Say what will be undone** when it isn't obvious: `label="Undo delete"`.
- **Announce the result** ("Message restored") in your own `role="status"` region; the icon doesn't know what happened.
- **Keyboard shortcut:** if your app supports Ctrl/⌘+Z, mention it in a tooltip.

## Examples

```html
<!-- Inside a toast's own button: decorative icon, swing on the button's hover -->
<style>.toast button:is(:hover, :focus-visible) ani-undo { --ani-nudge: 1; }</style>
<div class="toast" role="status">
  Message deleted
  <button type="button" onclick="restore()"><ani-undo trigger="manual" label="" size="16"></ani-undo> Undo</button>
</div>
```
