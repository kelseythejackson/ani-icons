# `<ani-home>`

A home button or nav-link icon. On hover the door swings open on its hinge.

```js
import 'ani-icons/home';
```

```html
<a href="/"><ani-home label="" size="18"></ani-home> Home</a>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it), keyboard focus or `--ani-nudge: 1`: the door narrows toward its hinge (~0.3s) |
| Rendered as | `<button>` with a constant label and no pressed state; with `label=""`, decorative (`aria-hidden`) |
| Parts | `shape` (house), `detail` (door). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Home" |
| Reduced motion | The door opens without easing |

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

- **Navigation belongs in a link**: use a real `<a href="/">` with the icon decorative inside it, so it can be opened in a new tab and announced as a link.
- **In a nav bar, mark the current page** with `aria-current="page"` on the link, not with the icon.

## Examples

```html
<style>nav a:is(:hover, :focus-visible) ani-home { --ani-nudge: 1; }</style>
<nav><a href="/" aria-current="page"><ani-home label="" size="18"></ani-home> Home</a></nav>
```
