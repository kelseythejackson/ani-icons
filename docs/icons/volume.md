# `<ani-volume>`

A mute toggle for players, calls and notification sounds. Muting: the sound waves retract into the speaker and an × draws in. Unmuting: the × retracts and the waves draw back out.

```js
import 'ani-icons/volume';
```

```html
<ani-volume size="20"></ani-volume>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: what's leaving retracts (~0.2s), then what's coming draws in (~0.2s, after 0.15s) |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (speaker), `detail` (waves), `accent` (mute ×). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Mute" |
| Reduced motion | Swaps between waves and × instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = muted; the muted color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Mute or unmute here |

## Accessibility notes

- **Keep the label "Mute"**; `aria-pressed="true"` means muted. This matches the pattern media players use for a mute toggle.
- **Keep it in sync** when muting happens elsewhere (a keyboard shortcut, the video's own controls): listen for the media element's `volumechange` and set `active` from `muted`.

## Examples

```html
<video id="video" src="talk.mp4"></video>
<ani-volume id="mute"></ani-volume>
<script type="module">
  import 'ani-icons/volume';
  mute.addEventListener('ani-toggle', (e) => (video.muted = e.detail.active));
  video.addEventListener('volumechange', () => (mute.active = video.muted));
</script>
```
