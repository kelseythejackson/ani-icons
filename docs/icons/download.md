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
| Parts | `shape` (tray), `detail` (arrow shaft), `accent` (arrowhead and done check). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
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
- **Let `ani-icons/status` do the bookkeeping.** `track()` runs the drop loop, ignores clicks while pending, announces each state, and shows the check, then returns to rest. The example below uses it.
- **Without the add-on, the states are visual only.** Announce progress yourself in a polite `role="status"` region ("Downloading report.pdf…", then "report.pdf downloaded" or the failure), and ignore clicks while `active` rather than setting `disabled`: disabling the button the user just activated drops their keyboard focus to the top of the page.
- **For real progress numbers**, pair it with `<ani-progress>`. This icon only says "in progress".
- **If you set `done` yourself, clear it after a moment,** so the button reads as ready again. `track()` does this for you.
- **Keyboard users get the same preview:** the arrow also nudges on `:focus-visible`.

## Examples

```html
<!-- Fetch a file; ani-icons/status shows, guards and announces each state -->
<ani-download id="dl" label="Download report.pdf"></ani-download>
<script type="module">
  import 'ani-icons/download';
  import 'ani-icons/status';
  dl.addEventListener('ani-toggle', () => {
    dl.track(async () => {
      const res = await fetch('/files/report.pdf');
      if (!res.ok) throw new Error(res.statusText);   // fetch only rejects on network failure
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(await res.blob()), download: 'report.pdf' });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href));
    }, { pending: 'Downloading report.pdf…', success: 'report.pdf downloaded', error: 'Download failed. Try again.' })
      .catch(() => {});   // the icon shows and announces the error
  });
</script>
```
