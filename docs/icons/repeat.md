# `<ani-repeat>`

A repeat / loop toggle for media players and playlists. Turning on or off: the arrows turn half a turn. The outline lands on itself, so the color (`--ani-active-color`) is what shows the state; the solid arrowhead swaps ends.

```js
import 'ani-icons/repeat';
```

```html
<ani-repeat size="20" style="--ani-active-color: #2563eb"></ani-repeat>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: the arrows turn 180° (~0.5s, slight overshoot) |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (arrows), `accent` (top arrowhead). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Repeat" |
| Reduced motion | No turn: only the color changes |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = repeat on. **Set `--ani-active-color`**: on and off look alike in shape. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable |

## Accessibility notes

- **Color alone shows the state** to sighted users, so pick an active color with at least 3:1 contrast against the inactive one. `aria-pressed` gives screen-reader users the state.
- **For repeat-one** as a third state, use a separate control or a menu; this is a two-state toggle.

## Examples

```html
<audio id="track" src="song.mp3" controls></audio>
<ani-repeat id="loop" style="--ani-active-color: #2563eb"></ani-repeat>
<script type="module">
  import 'ani-icons/repeat';
  loop.addEventListener('ani-toggle', (e) => (track.loop = e.detail.active));
</script>
```
