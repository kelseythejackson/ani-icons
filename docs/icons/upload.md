# `<ani-upload>`

An upload button for files, attachments and publishing. The arrow nudges up on hover. While uploading it rises out of the tray again and again, and when finished a checkmark replaces it. It mirrors the download icon.

```js
import 'ani-icons/upload';
```

```html
<ani-upload size="20" label="Upload photos"></ani-upload>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: arrow nudges up. `active`: arrow rises out of the tray on a 1s loop. `done`: arrow fades out and a check draws in (~0.3s) |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` or `done` |
| Parts | `shape` (tray), `detail` (arrow shaft), `accent` (arrowhead and done check). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Upload" |
| Reduced motion | While `active`, the arrow gently pulses in opacity instead of moving. No easing elsewhere |

**Async states.** With `ani-icons/status`, `pending` is the rise loop and `success` is `done` ("Uploading…", "Uploaded", "Upload failed"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **uploading**, and only your code sets it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `done` | boolean | absent | Shows the finished state (a check instead of the arrow). Takes priority over `active`. Attribute only: `el.toggleAttribute('done', true)` |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. **Open the file picker or start the upload here.** Neither `active` nor `done` is changed by it |

## Accessibility notes

- **Say what goes where** when there are several upload buttons: `label="Upload avatar"`.
- **Opening a file picker from `ani-toggle` works:** the event fires inside the click, so `input.click()` keeps the browser's user-activation.
- **For real progress numbers**, pair it with `<ani-progress>`. This icon only says "in progress".
- **Prevent double starts by ignoring clicks while `active`**, not by setting `disabled`, which drops keyboard focus. `ani-icons/status` does this for you while `pending`.

## Examples

```html
<!-- Pick a file, upload it, and let ani-icons/status show and announce the states -->
<ani-upload id="up" label="Upload photo"></ani-upload>
<input id="file" type="file" accept="image/*" hidden>
<script type="module">
  import 'ani-icons/upload';
  import 'ani-icons/status';
  up.addEventListener('ani-toggle', () => file.click());
  file.addEventListener('change', () => {
    const body = new FormData();
    body.append('photo', file.files[0]);
    up.track(fetch('/api/photos', { method: 'POST', body }).then((r) => { if (!r.ok) throw r; })).catch(() => {}); // the icon shows the error
  });
</script>
```
