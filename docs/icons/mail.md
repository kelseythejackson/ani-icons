# `<ani-mail>`

An email button or link icon. On hover the envelope's flap flips open. Most often it sits inside a `mailto:` link or a "Contact" button.

```js
import 'ani-icons/mail';
```

```html
<ani-mail size="20" label="Email support"></ani-mail>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it), keyboard focus or `--ani-nudge: 1`: the flap flips up about the envelope's top edge (~0.35s) |
| Rendered as | `<button>` with a constant label and no pressed state; with `label=""`, decorative (`aria-hidden`) |
| Parts | `shape` (envelope), `detail` (fold line), `accent` (flap). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Email" |
| Reduced motion | The flap opens without easing |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` or `1` | `0` | Set to `1` to open the flap from outside, for a decorative icon inside your own link or button |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space (when used as its own button) |

## Accessibility notes

- **For a `mailto:` link, use a real `<a>`** with the address or "Email us" as text, and the icon decorative inside it. A button can't be opened in a new window or copied like a link.
- **For sending a message** from your own form, `<ani-send>` reads better.

## Examples

```html
<style>a:is(:hover, :focus-visible) ani-mail { --ani-nudge: 1; }</style>
<a href="mailto:support@example.com"><ani-mail label="" size="16"></ani-mail> support@example.com</a>
```
