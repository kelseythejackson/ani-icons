# `<ani-copy>`

A copy-to-clipboard button for code snippets, share links and API keys. On click, the two sheets shrink away and a checkmark draws in, confirming the copy, then it reverts on its own.

```js
import 'ani-icons/copy';
```

```html
<ani-copy size="20" label="Copy install command" active-label="Install command copied"></ani-copy>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` is added: sheets shrink away (~0.2s), then the check draws in. After `duration` ms it removes `active` itself and the sheets return |
| Rendered as | `<button>` with a constant label (no `aria-pressed`), plus a separate `role="status"` live region that announces `active-label` each time it turns on |
| Parts | `shape` (both sheets), `accent` (inner square and copied check). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Copy" (button), "Copied" (announcement) |
| Reduced motion | Swaps between sheets and check instantly |

**Async states.** With `ani-icons/status`, `copy.track(navigator.clipboard.writeText(text))` shows the check only once the copy succeeded, and shakes with "Couldn't copy" if it failed. See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **showing "copied"**. Every click sets it on, and it never toggles off on a second click. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `active-label` | string | `"Copied"` | Announced to screen readers when `active` turns on. Attribute only |
| `duration` | number (ms) | `1500` | How long the check shows before reverting. Each new activation restarts it. Attribute only |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space, before the check shows. **This is where you copy.** Cancelable: `preventDefault()` to show the check only once the copy has succeeded |

The icon doesn't copy anything by itself. Your listener does, so you decide what text to copy and how to handle failures.

## Accessibility notes

- **Name what gets copied** when there's more than one copy button: `label="Copy API key"`, `active-label="API key copied"`.
- **The confirmation is announced, not just shown.** A live region outside the button speaks `active-label` each time the check appears, including repeat copies. The button's own label stays constant, because many screen readers don't reliably announce a label change on a focused button.
- **Only confirm real success.** `navigator.clipboard.writeText()` can fail (permissions, insecure context). Use the controlled pattern below, so the check and the announcement only happen once the copy worked.
- **Decorative use** (`trigger="manual" label=""`) silences the announcement too. Use it only when your own UI announces the result.

## Examples

```html
<!-- Controlled (recommended): confirm only after the copy succeeds -->
<pre id="cmd">npm install ani-icons</pre>
<ani-copy id="copy" label="Copy install command" active-label="Install command copied"></ani-copy>
<script type="module">
  copy.addEventListener('ani-toggle', async (e) => {
    e.preventDefault();                          // don't show the check yet
    try {
      await navigator.clipboard.writeText(cmd.textContent);
      copy.active = true;                        // check + announcement; reverts after `duration`
    } catch {
      // show your own error message here
    }
  });
</script>

<!-- Optimistic: show the check immediately, copy in the background -->
<ani-copy id="share" label="Copy link" active-label="Link copied" duration="2500"></ani-copy>
<script type="module">
  share.addEventListener('ani-toggle', () => navigator.clipboard.writeText(location.href));
</script>
```
