# `<ani-play>`

A play button that turns into pause. The triangle shrinks and fades away as the two pause bars grow in, so it's clear the same button now does the opposite. Each glyph is an outline with an accent fill.

```js
import 'ani-icons/play';
```

```html
<ani-play size="32" label="Play video" active-label="Pause video"></ani-play>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: the triangle scales down and fades out as the bars scale up and fade in when `active` (playing) is added, and back when it's removed (~0.3s each way) |
| Rendered as | `<button>` whose label names the current action: `label` while paused, `active-label` while playing. No `aria-pressed` |
| Parts | `shape` (triangle and pause bars, each an outline over a fill in `--ani-accent-color`). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Play" (paused), "Pause" (playing) |
| Reduced motion | Swaps between triangle and bars instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **playing** (showing pause), and `label` names the **play** action. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `active-label` | string | `"Pause"` | Label while playing, naming the pause action. Attribute only, there's no JS property: use `el.setAttribute('active-label', …)` |

Each glyph is outlined over a fill in `--ani-accent-color` (the line color if unset); `--ani-stroke` sets the outline weight.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | On click, Enter, or Space, before `active` flips. `active: true` means the user asked to play. Cancelable. |

## Accessibility notes

- **The label swaps instead of using `aria-pressed`.** Media buttons conventionally name the action they'll perform: "Play", then "Pause". Exposing a pressed state as well would announce confusing combinations like "Play, pressed". The other toggles in this library keep a constant label, so this is the deliberate exception.
- **Say what's playing** when there's more than one player: `label="Play episode 12"` and `active-label="Pause episode 12"`.
- **Keep it in sync with the real media.** Playback can stop on its own (the track ends, another tab grabs audio, the OS media keys). Set `active` from the media element's `play` and `pause` events rather than only from clicks.
- **For a status indicator** that isn't a control ("now playing"), use `trigger="manual"`. It renders as an image with the same swapping label, or set `label=""` to make it decorative.

## Examples

```html
<!-- Drive a <video>, and let the video's own events keep the icon in sync -->
<ani-play id="toggle" label="Play video" active-label="Pause video"></ani-play>
<video id="video" src="/media/intro.mp4"></video>

<script type="module">
  // Ask the media to change; don't flip the icon until it actually does
  toggle.addEventListener('ani-toggle', (e) => {
    e.preventDefault();
    e.detail.active ? video.play() : video.pause();
  });
  video.addEventListener('play', () => (toggle.active = true));
  video.addEventListener('pause', () => (toggle.active = false));
</script>

<!-- Uncontrolled: the icon flips itself on click -->
<ani-play id="preview" size="24"></ani-play>
<script type="module">
  preview.addEventListener('ani-toggle', (e) => console.log(e.detail.active ? 'playing' : 'paused'));
</script>
```
