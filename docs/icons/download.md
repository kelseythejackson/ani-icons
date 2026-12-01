# `<ani-download>`

A download button for files and exports. The arrow nudges down on hover. While downloading it drops into the tray again and again, and when finished a checkmark replaces it.

```js
import 'ani-icons/download';
```

```html
<ani-download size="20" label="Download report.pdf"></ani-download>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: arrow nudges down. `active`: arrow drops into the tray on a 1s loop. `done`: arrow fades out and a check draws in (~0.3s) |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` or `done` |
| Parts | `shape` (tray), `detail` (arrow), `accent` (done check). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Download" |
| Reduced motion | While `active`, the arrow gently pulses in opacity instead of moving. No easing elsewhere |

**Async states.** With `ani-icons/status`, `pending` is the drop loop and `success` is `done` ("Downloading…", "Downloaded", "Download failed"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **downloading**, and only your code sets it. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `done` | boolean | absent | Shows the finished state (a check instead of the arrow). Takes priority over `active`. Attribute only: `el.toggleAttribute('done', true)` |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. **This is where you start the download.** Neither `active` nor `done` is changed by it |

## Accessibility notes

- **Name the file:** `label="Download report.pdf"`. Several plain "Download" buttons are hard to tell apart.
- **The icon's states are visual only.** Announce progress yourself in a polite `role="status"` region: "Downloading report.pdf…", then "report.pdf downloaded" (or the failure). The example below shows how.
- **Prevent double starts by ignoring clicks while `active`**, not by setting `disabled`. Disabling the button the user just activated drops their keyboard focus to the top of the page.
- **For real progress numbers**, pair it with `<ani-progress>`. This icon only says "in progress".
- **Clear `done` after a moment,** or when the user leaves, so the button reads as ready again.
- **Keyboard users get the same preview:** the arrow also nudges on `:focus-visible`.

## Examples

```html
<!-- Fetch a file, with announcements and a double-start guard that keeps focus -->
<ani-download id="dl" label="Download report.pdf"></ani-download>
<p id="dl-status" role="status"></p>
<script type="module">
  dl.addEventListener('ani-toggle', async () => {
    if (dl.active) return;   // already downloading (don't disable: that would drop focus)
    dl.active = true;
    dl.toggleAttribute('done', false);
    document.getElementById('dl-status').textContent = 'Downloading report.pdf…';
    try {
      const blob = await (await fetch('/files/report.pdf')).blob();
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'report.pdf' });
      a.click();
      URL.revokeObjectURL(a.href);
      dl.toggleAttribute('done', true);
      document.getElementById('dl-status').textContent = 'report.pdf downloaded';
      setTimeout(() => dl.toggleAttribute('done', false), 2000);
    } catch {
      document.getElementById('dl-status').textContent = 'Download failed. Try again.';
    } finally {
      dl.active = false;
    }
  });
</script>
```
