# `<ani-bell>`

A notifications on/off toggle. When switched on, the bell rings with a damped swing and stays filled, so the change is obvious at a glance.

```js
import 'ani-icons/bell';
```

```html
<ani-bell size="24" label="Notifications for this thread"></ani-bell>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` is added (one ring, ~0.8s at `speed="1"`). The fill fades in (~0.2s), and fades out when `active` is removed |
| Rendered as | `<button aria-pressed="true\|false">` |
| Parts | `shape` (body), `detail` (clapper). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Notifications" |
| Reduced motion | Fills and unfills instantly; no swing |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `--ani-active-color` | CSS color | `currentColor` | Fill and stroke while active (notifications on) |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | On click, Enter, or Space, before `active` flips. Cancelable. |

## Accessibility notes

- Keep the label constant ("Notifications"). `aria-pressed` announces "pressed" (on) or "not pressed" (off). Don't swap the label to "Mute" or "Unmute" as well, or the state is announced twice.
- Use a specific label when several bells share a page, e.g. "Notifications for #design".
- To show the bell as a status indicator rather than a control (for example, "you have alerts"), use `trigger="manual"`. Set `active` from your app, and put the count in the label: `label="3 unread notifications"`.

## Examples

```html
<!-- Subscribe toggle that waits for the server before ringing -->
<ani-bell id="subscribe" label="Notifications for this thread"
          style="--ani-active-color:#f59e0b"></ani-bell>
<script type="module">
  subscribe.addEventListener('ani-toggle', async (e) => {
    e.preventDefault();
    const res = await fetch('/api/subscriptions', {
      method: e.detail.active ? 'POST' : 'DELETE',
    });
    if (res.ok) subscribe.active = e.detail.active;
  });
</script>

<!-- Ring programmatically when a new notification arrives (status mode) -->
<ani-bell id="inbox" trigger="manual" label="No unread notifications"></ani-bell>
<script type="module">
  function onNotification(count) {
    inbox.active = false;
    void inbox.offsetWidth;             // flush styles so the ring replays
    inbox.active = true;
    inbox.label = `${count} unread notifications`;
  }
</script>
```
