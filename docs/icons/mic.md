# `<ani-mic>`

A microphone mute toggle for calls, meetings and voice input. Muting: a slash draws through the microphone. Unmuting: the slash retracts.

```js
import 'ani-icons/mic';
```

```html
<ani-mic size="20"></ani-mic>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: the slash draws in or retracts (~0.25s) |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (capsule), `detail` (stand and mute slash), `accent` (capsule fill). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Mute microphone" |
| Reduced motion | The slash appears and disappears instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = muted; the muted color is `--ani-active-color` (a red is common). No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Mute or unmute the track here |

## Accessibility notes

- **Keep the label "Mute microphone"**; `aria-pressed="true"` means muted, the same convention as `<ani-volume>`.
- **Announce changes made elsewhere** (the host muted you, a keyboard shortcut) in a `role="status"` region, and set `active` to match.

## Examples

```html
<ani-mic id="mic" style="--ani-active-color: #d92d20"></ani-mic>
<script type="module">
  import 'ani-icons/mic';
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  mic.addEventListener('ani-toggle', (e) => stream.getAudioTracks().forEach((t) => (t.enabled = !e.detail.active)));
</script>
```
