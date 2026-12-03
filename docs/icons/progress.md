# `<ani-progress>`

A determinate progress ring for uploads, downloads and multi-step tasks. The arc fills clockwise from 12 o'clock to the current value, easing smoothly between updates.

```js
import 'ani-icons/progress';
```

```html
<ani-progress size="24" label="Uploading photo.jpg" value="40"></ani-progress>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `manual` (not interactive) |
| Animates when | `value` or `max` changes: the arc eases to the new fill (~0.4s) |
| Rendered as | `role="progressbar"` with `aria-valuenow` as a percentage (0–100), named by `label`. `aria-hidden` when `label=""` |
| Parts | `detail` (track), `accent` (progress arc). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Progress" |
| Reduced motion | The arc jumps to each new value, without easing |

## Props

Shared attributes (`size`, `color`, `speed`, `label`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active`, `trigger` and `disabled` have no effect. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | number | `0` | Current progress, from 0 to `max`. Out-of-range values are clamped. Also a JS property: `ring.value = 42` |
| `max` | number | `100` | The value that means "done". Attribute only |
| `--ani-track-opacity` | number | `.2` | Opacity of the background ring |

## Events

None. The ring isn't interactive.

## Accessibility notes

- **Name the task**, not just "Progress": `label="Uploading photo.jpg"`. Screen readers say the label and the percentage together, like "Uploading photo.jpg, 40%".
- **Progress is reported as a percentage.** With `max="5" value="3"`, screen readers hear "60%". If the steps matter ("step 3 of 5"), show that as visible text next to the ring.
- **Updates aren't announced on their own.** That's standard for progress bars: users check them when they choose to. Announce the milestones that matter (started, finished, failed) in a separate live region, or pair the ring with `<ani-check>` and `<ani-alert>`.
- **Mark the region that's loading** with `aria-busy="true"` while it fills, and remove it when done.
- **Unknown duration?** Use `<ani-spinner>`. A ring stuck at 0% suggests nothing is happening.
- **Contrast:** the track is faint by design, but the filled arc needs at least 3:1 contrast against the background.

## Examples

```html
<!-- File upload with real progress, then a success check -->
<ani-progress id="ring" label="Uploading report.pdf" size="20"></ani-progress>
<ani-check id="done" label="report.pdf uploaded" size="20" hidden></ani-check>
<script type="module">
  const xhr = new XMLHttpRequest();
  xhr.upload.onprogress = (e) => {
    if (e.lengthComputable) ring.value = (e.loaded / e.total) * 100;
  };
  xhr.onload = () => {
    ring.hidden = true;
    done.hidden = false;
    done.active = true;   // announced: "report.pdf uploaded"
  };
  xhr.open('POST', '/api/upload');
  xhr.send(file);
</script>

<!-- Multi-step form: max = number of steps -->
<ani-progress max="5" value="3" label="Checkout progress"></ani-progress>
<span>Step 3 of 5</span>

<!-- Theming -->
<ani-progress value="75" style="--ani-color:#16a34a; --ani-track-opacity:.1; --ani-stroke:3"></ani-progress>
```
