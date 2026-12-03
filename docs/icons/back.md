# `<ani-back>`

A back arrow for page headers, drawers and multi-step flows. On hover the arrow nudges back. On press it nudges further, then springs back with a slight overshoot. In right-to-left languages it points, and moves, the other way.

```js
import 'ani-icons/back';
```

```html
<ani-back size="24" label="Back to inbox"></ani-back>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: arrow nudges back (~0.3s, slight overshoot). Mouse/touch press, or holding Space: nudges further, springs back on release |
| Rendered as | `<button>` with a constant label and no pressed state |
| Parts | `shape` (shaft), `accent` (arrowhead). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Back" |
| Direction | Points left. Flips to point right inside `dir="rtl"`, and the nudge flips with it |
| Reduced motion | The arrow shifts without easing or overshoot |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` \| `1` | `0` | Set to `1` from outside to nudge the arrow, e.g. when a surrounding link is hovered. Inherits, so it can be set on any ancestor |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. **This is where you navigate** (e.g. `history.back()`) |

## Accessibility notes

- **If "back" goes to a URL, use a real link,** so it can be opened in a new tab, its destination shows on hover, and screen readers call it a link. Put the icon inside as decoration: `<a href="/inbox"><ani-back trigger="manual" label=""></ani-back> Inbox</a>`. Then use `--ani-nudge` for the hover effect (example below).
- **Use the button form for in-app steps** (a wizard's previous step, closing a drawer, `history.back()`).
- **Name the destination** when you can: "Back to inbox" says more than "Back".
- **Right-to-left is automatic.** Inside any `dir="rtl"` container, the arrow points right. Don't mirror it yourself as well.
- **Move focus sensibly** after going back within a page (for example to the heading of the previous step), so keyboard users aren't left on a control that disappeared.

## Examples

```html
<!-- Link (recommended when "back" has a URL): decorative icon, nudged by the link's hover/focus -->
<a class="back-link" href="/inbox">
  <ani-back trigger="manual" label="" size="18"></ani-back>
  Inbox
</a>
<style>
  .back-link:hover ani-back,
  .back-link:focus-visible ani-back { --ani-nudge: 1; }
</style>

<!-- Button: previous step in a wizard -->
<ani-back id="prev" label="Back to shipping details"></ani-back>
<script type="module">
  prev.addEventListener('ani-toggle', () => {
    showStep('shipping');
    document.getElementById('shipping-heading').focus();
  });
</script>
```
