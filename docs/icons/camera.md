# `<ani-camera>`

A take-photo button. On hover the lens zooms in a little. On press the shutter snaps shut, then springs open on release.

```js
import 'ani-icons/camera';
```

```html
<ani-camera size="24"></ani-camera>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it), keyboard focus or `--ani-nudge: 1`: the lens grows 15% (~0.35s, slight overshoot). Press: the lens closes to 35% in 60ms, springs open on release |
| Rendered as | `<button>` with a constant label and no pressed state |
| Parts | `shape` (body), `detail` (lens). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Take photo" |
| Reduced motion | The lens changes size without easing or overshoot |

## Props

Shared attributes (`size`, `color`, `speed`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` has no visual effect, and clicks don't change it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-nudge` | `0` or `1` | `0` | Set to `1` to show the hover motion from outside, for a decorative icon inside your own button |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Capture here |

## Accessibility notes

- **Confirm the capture** in a `role="status"` region ("Photo taken"), and show the result, since the shutter motion is visual only.
- **For choosing an existing photo** instead, use a file input with `accept="image/*"` (on phones it offers the camera too).

## Examples

```html
<video id="view" autoplay playsinline></video>
<ani-camera id="snap"></ani-camera>
<p id="said" role="status"></p>
<script type="module">
  import 'ani-icons/camera';
  view.srcObject = await navigator.mediaDevices.getUserMedia({ video: true });
  snap.addEventListener('ani-toggle', () => {
    const c = Object.assign(document.createElement('canvas'), { width: view.videoWidth, height: view.videoHeight });
    c.getContext('2d').drawImage(view, 0, 0);
    said.textContent = 'Photo taken';
  });
</script>
```
