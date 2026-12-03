# `<ani-refresh>`

A refresh / sync button for feeds, dashboards and "retry". Each press gives one full clockwise turn. While your app is syncing, it spins continuously.

```js
import 'ani-icons/refresh';
```

```html
<ani-refresh size="20" label="Refresh inbox"></ani-refresh>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: 30° hint turn. Mouse/touch press, or holding Space: one full clockwise turn on release (~0.6s). `active`: continuous spin (1s per turn) |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (arrows), `accent` (top arrowhead). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Refresh" |
| Reduced motion | No turns. While `active`, the icon gently pulses in opacity instead of spinning |

**Async states.** With `ani-icons/status`, `pending` spins, then a check draws in on success or it shakes on error ("Refreshing…", "Up to date", "Couldn't refresh"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **syncing**, and only your code sets it. The refresh icon has no icon-specific attributes.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. **This is where you refresh.** `active` isn't changed by it |

## Accessibility notes

- **The press turn is a small flourish; `active` is the real signal.** The turn comes from CSS `:active`, so pressing Enter doesn't produce it (Space does, as do mouse and touch). Set `active` for the duration of the refresh, so every user sees work happening.
- **Announce the outcome** in a polite `role="status"` region: "Inbox updated, 3 new messages", or "Couldn't refresh. Try again." The icon itself is silent unless you use `ani-icons/status`, whose `track()` announces each state and ignores clicks while pending.
- **Prevent overlapping refreshes by ignoring clicks while `active`**, not by setting `disabled`. Disabling the button the user just activated drops their keyboard focus to the top of the page.
- **Name what's refreshed** when it isn't obvious: `label="Refresh inbox"`.
- **Spinning is limited to the refresh itself.** Clear `active` as soon as it finishes or fails. A spinner that never stops reads as a hang.

## Examples

```html
<!-- Refresh a list, with a guard that keeps focus and a status message -->
<ani-refresh id="refresh" label="Refresh inbox"></ani-refresh>
<p id="inbox-status" role="status"></p>
<script type="module">
  refresh.addEventListener('ani-toggle', async () => {
    if (refresh.active) return;   // already refreshing
    refresh.active = true;
    const status = document.getElementById('inbox-status');
    try {
      const res = await fetch('/api/inbox');
      if (!res.ok) throw new Error(res.statusText);   // fetch only rejects on network failure
      const { newCount } = await res.json();
      status.textContent = `Inbox updated, ${newCount} new`;
    } catch {
      status.textContent = "Couldn't refresh. Try again.";
    } finally {
      refresh.active = false;
    }
  });
</script>

<!-- Background sync indicator (not a control) -->
<ani-refresh trigger="manual" label="" active size="14"></ani-refresh> <span>Syncing…</span>
```
