# `<ani-alert>`

An error alert icon for failed requests and validation errors. When it turns on, the warning triangle appears with a short horizontal shake, the universal "no" gesture, then the "!" fades in.

```js
import 'ani-icons/alert';
```

```html
<ani-alert size="20" label="Payment failed" color="#dc2626"></ani-alert>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `manual` |
| Animates when | `active` is added: triangle shakes (~0.4s), then the "!" fades in. Removing `active` hides it instantly |
| Rendered as | `role="alert"` (assertive live region); its text is added only when `active` turns on. `aria-hidden` when `label=""` |
| Parts | `shape` (triangle), `accent` (the !). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Error" |
| Reduced motion | Appears at once, with no shake or fade |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). The alert has no icon-specific attributes. Set the error color with `--ani-active-color`, since the alert only shows while `active`: `<ani-alert style="--ani-active-color: #dc2626">`. A theme-wide `--ani-active-color` (set on `:root` for likes and saves) applies here too, so set it on the alert itself if the two should differ. `color` and `--ani-color` apply only when no active color is set anywhere. Set the line weight with `--ani-stroke`.

`trigger="click"` is supported by the base class, but an error icon isn't a control, so leave it as `manual`.

## Events

None in the default `manual` mode.

## Accessibility notes

- **Say what went wrong.** The label is the whole announcement, so `label="Payment failed: card declined"` is far more useful than the default "Error".
- **It interrupts.** `role="alert"` is assertive: screen readers stop what they're saying to announce it. That suits failures the user must act on. For softer messages, set `label=""` and announce them yourself in a polite `role="status"` region.
- **Announced on error, not on insertion.** The region stays empty while inactive. Put `<ani-alert>` in the page ahead of time, then set `active` when the error happens. Live regions that are added and filled at the same moment may be ignored.
- **If error text is already announced** (for example an `aria-describedby` message on a form field), set `label=""` so the user doesn't hear it twice.
- **Don't rely on color alone.** The triangle and "!" carry the meaning, and the label carries the specifics. Any red you use needs at least 3:1 contrast against the background.
- **Shake responsibly.** The shake is short and small (about 2 units), and is skipped under reduced motion. Don't loop it.

## Examples

```html
<!-- Failed request: specific, interrupting announcement -->
<form id="pay">
  <button>Pay</button>
  <ani-alert id="payErr" size="20" color="#dc2626"></ani-alert>
</form>
<script type="module">
  pay.addEventListener('submit', async (e) => {
    e.preventDefault();
    payErr.active = false;
    const res = await fetch('/api/pay', { method: 'POST' });
    if (!res.ok) {
      payErr.label = `Payment failed: ${res.statusText}`;
      void payErr.offsetWidth;   // flush styles so the shake replays on repeat failures
      payErr.active = true;
    }
  });
</script>

<!-- Field error: the message is already announced via aria-describedby,
     so the icon is decorative -->
<label for="email">Email</label>
<input id="email" aria-invalid="true" aria-describedby="email-err">
<p id="email-err"><ani-alert active label="" size="16"></ani-alert> Enter a valid email address</p>
```
