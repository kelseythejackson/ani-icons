# `<ani-external>`

An "opens elsewhere" icon for external links and new-tab actions. On hover the arrow lifts up and out of the box. On press it lifts further, then springs back. Most often it sits inside a link as decoration.

```js
import 'ani-icons/external';
```

```html
<a href="https://example.com" target="_blank">Docs <ani-external label="" size="14"></ani-external></a>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it), keyboard focus or `--ani-nudge: 1`: the arrow moves 1.5 units up and right (~0.3s, slight overshoot). Press: further, springs back on release |
| Rendered as | `<button>` with a constant label and no pressed state; with `label=""`, decorative (`aria-hidden`) |
| Parts | `shape` (box), `detail` (arrow shaft), `accent` (arrowhead). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Open in new tab" |
| Reduced motion | The arrow moves without easing or overshoot |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` or `1` | `0` | Set to `1` to show the hover motion from outside, for a decorative icon inside your own link or button |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space (when used as its own button) |

## Accessibility notes

- **Inside a link, make the icon decorative** (`label=""`) and say "opens in a new tab" in text the screen reader gets, e.g. a visually hidden span. The icon alone doesn't tell anyone.
- **Drive the motion from the link**: `a:is(:hover, :focus-visible) ani-external { --ani-nudge: 1 }`, so hovering anywhere on the link moves the arrow.

## Examples

```html
<style>
  a:is(:hover, :focus-visible) ani-external { --ani-nudge: 1; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
<a href="https://example.com/status" target="_blank" rel="noopener">
  Status page <ani-external label="" size="14"></ani-external><span class="sr"> (opens in a new tab)</span>
</a>
```
