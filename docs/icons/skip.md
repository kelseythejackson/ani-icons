# `<ani-skip>`

A next-track / skip button for players, slideshows and onboarding. On hover the triangle nudges toward the bar. On press it nudges further, then springs back. Mirror it for "previous".

```js
import 'ani-icons/skip';
```

```html
<ani-skip size="20"></ani-skip>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it), keyboard focus or `--ani-nudge: 1`: the triangle moves 1.5 units toward the bar (~0.3s, slight overshoot). Press: further, springs back on release |
| Rendered as | `<button>` with a constant label and no pressed state |
| Parts | `shape` (triangle), `detail` (bar), `accent` (triangle fill). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Next" |
| Direction | Points right in every language: media controls aren't mirrored in right-to-left layouts |
| Reduced motion | The triangle moves without easing or overshoot |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` or `1` | `0` | Set to `1` to show the hover motion from outside, for a decorative icon inside your own link or button |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Skip here |

## Accessibility notes

- **Say what's next** when it helps: `label="Next track"`, `label="Next slide"`.
- **For "previous"**, flip the icon with `style="transform: scaleX(-1)"` and give it its own label.

## Examples

```html
<ani-skip id="prev" label="Previous track" style="transform: scaleX(-1)"></ani-skip>
<ani-play id="play"></ani-play>
<ani-skip id="next" label="Next track"></ani-skip>
<script type="module">
  import 'ani-icons/skip';
  import 'ani-icons/play';
  next.addEventListener('ani-toggle', () => player.next()); // player: your media player
  prev.addEventListener('ani-toggle', () => player.previous());
</script>
```
