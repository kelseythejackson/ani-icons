# `<ani-attach>`

An attach-file button: a paperclip. On hover the clip swings. On press it swings further, then springs back.

```js
import 'ani-icons/attach';
```

```html
<ani-attach size="20"></ani-attach>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it), keyboard focus or `--ani-nudge: 1`: the clip turns 15° (~0.4s, springy). Press: turns to 28°, springs back on release |
| Rendered as | `<button>` with a constant label and no pressed state |
| Parts | `shape` (clip), `accent` (inner wire). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Attach file" |
| Reduced motion | The clip turns without easing or overshoot |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` or `1` | `0` | Set to `1` to show the hover motion from outside, for a decorative icon inside your own button |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Open the file picker here (it fires inside the click, so the browser allows it) |

## Accessibility notes

- **Announce what was attached** ("report.pdf attached") in a `role="status"` region, and list attachments as text.
- **For the upload itself**, pair it with `<ani-upload>` or `<ani-progress>`; this icon only starts the action.

## Examples

```html
<ani-attach id="clip"></ani-attach>
<input id="file" type="file" multiple hidden>
<p id="attached" role="status"></p>
<script type="module">
  import 'ani-icons/attach';
  clip.addEventListener('ani-toggle', () => file.click());
  file.addEventListener('change', () => (attached.textContent = [...file.files].map((f) => f.name).join(', ') + ' attached'));
</script>
```
