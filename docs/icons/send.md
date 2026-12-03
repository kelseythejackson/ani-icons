# `<ani-send>`

A send button for chat, comments and message forms. The paper plane leans toward its destination on hover. While sending, it flies off to the upper right and a fresh plane fades back in.

```js
import 'ani-icons/send';
```

```html
<ani-send size="20" label="Send message"></ani-send>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: plane nudges up and right. `active`: flies off and a new plane fades in, on a 0.9s loop |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (plane), `accent` (fold line). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Send" |
| Reduced motion | While `active`, the plane gently pulses in opacity instead of flying |

**Async states.** With `ani-icons/status`, `status="pending"` flies the plane, then a check draws in on success or it shakes on error ("Sending…", "Sent", "Couldn't send"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **sending**, and only your code sets it. The send icon has no icon-specific attributes.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. **This is where you send.** `active` isn't changed by it |

## Accessibility notes

- **Submit with the keyboard too.** Most message boxes also send on Enter (or Ctrl/Cmd+Enter in multi-line fields). Wire that up separately; the button covers mouse, touch and Tab-then-Enter users.
- **Announce the result** in a polite `role="status"` region: "Message sent", or "Message not sent. Try again." The icon itself is silent unless you use `ani-icons/status`, whose `track()` announces each state and ignores clicks while pending.
- **Keep focus useful.** After sending, return focus to the message field so the user can keep typing. Don't disable the button they just pressed: that drops their focus to the top of the page.
- **Prevent double sends by ignoring clicks while `active`.**
- **Let the flight finish.** Clearing `active` mid-flight snaps the plane back. If sending can be very fast, keep `active` on for at least one flight (~0.9s), as in the example.
- **Name what's sent** when it isn't obvious: `label="Send reply to Sam"`.

## Examples

```html
<!-- Chat box: send on click or Enter, keep focus in the field, announce the result -->
<form id="chat">
  <label for="msg">Message</label>
  <input id="msg" autocomplete="off">
  <ani-send id="send" label="Send message"></ani-send>
</form>
<p id="chat-status" role="status"></p>
<script type="module">
  const status = document.getElementById('chat-status');
  async function sendMessage() {
    if (send.active || !msg.value.trim()) return;
    send.active = true;
    try {
      // Wait for both the request and one full flight, so the plane never snaps back mid-air
      await Promise.all([
        fetch('/api/messages', { method: 'POST', body: msg.value }).then((r) => {
          if (!r.ok) throw new Error(r.statusText);   // fetch only rejects on network failure
        }),
        new Promise((r) => setTimeout(r, 900)),
      ]);
      msg.value = '';
      status.textContent = 'Message sent';
    } catch {
      status.textContent = 'Message not sent. Try again.';
    } finally {
      send.active = false;
      msg.focus();
    }
  }
  send.addEventListener('ani-toggle', sendMessage);
  chat.addEventListener('submit', (e) => { e.preventDefault(); sendMessage(); });  // Enter in the field
</script>
```
