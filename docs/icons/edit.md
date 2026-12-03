# `<ani-edit>`

An edit button: a pencil. A written line shows half drawn beneath it at rest. On hover the pencil lifts from its tip and finishes the line. On press it presses down.

```js
import 'ani-icons/edit';
```

```html
<ani-edit size="20" label="Edit profile"></ani-edit>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it), keyboard focus or `--ani-nudge: 1`: the pencil tilts 8° and the half-drawn line finishes (~0.35s). Press: the pencil tips forward |
| Rendered as | `<button>` with a constant label and no pressed state |
| Parts | `shape` (pencil), `detail` (the band near the tip), `accent` (writing stroke). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Edit" |
| Reduced motion | The line finishes and the pencil tilts without easing |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` or `1` | `0` | Set to `1` to show the hover motion from outside, for a decorative icon inside your own button or link |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Start editing here |

## Accessibility notes

- **Say what gets edited** when there are several: `label="Edit address"`.
- **Moving into an edit form?** Send focus to its first field, and back to this button when editing ends.

## Examples

```html
<!-- Decorative, inside a text button: draw on the button's hover -->
<style>.edit:is(:hover, :focus-visible) ani-edit { --ani-nudge: 1; }</style>
<button class="edit" type="button"><ani-edit trigger="manual" label="" size="16"></ani-edit> Edit</button>
```
