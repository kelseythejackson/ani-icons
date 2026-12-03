# `<ani-logout>`

A sign-out button. On hover the arrow slides out through the door. On press it slides further, then springs back. In right-to-left languages the door and the arrow flip.

```js
import 'ani-icons/logout';
```

```html
<ani-logout size="20"></ani-logout>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it), keyboard focus or `--ani-nudge: 1`: the arrow slides 2 units out (~0.3s, slight overshoot). Press: further, springs back on release |
| Rendered as | `<button>` with a constant label and no pressed state |
| Parts | `shape` (door), `detail` (arrow shaft), `accent` (arrowhead). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Sign out" |
| Direction | Arrow leaves to the right. Mirrors inside `dir="rtl"` |
| Reduced motion | The arrow moves without easing or overshoot |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` or `1` | `0` | Set to `1` to show the hover motion from outside, for a decorative icon inside your own link or button |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Sign out here |

## Accessibility notes

- **Match your product's wording** with `label`: "Sign out" and "Log out" are both common; use the one your UI uses elsewhere.
- **In a menu item with visible text**, make the icon decorative (`label=""`) and drive it with `--ani-nudge` from the item's hover and focus.

## Examples

```html
<!-- Account menu item: text plus decorative icon -->
<style>.menu button:is(:hover, :focus-visible) ani-logout { --ani-nudge: 1; }</style>
<div class="menu" role="menu">
  <button role="menuitem" type="button"><ani-logout trigger="manual" label="" size="16"></ani-logout> Sign out</button>
</div>
```
