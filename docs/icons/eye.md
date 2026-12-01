# `<ani-eye>`

A show/hide password toggle. The icon shows the current state: an open eye while the password is visible, a slashed eye while it's hidden. Showing opens the eye from a squint as the slash retracts. Hiding strokes the slash back through.

```js
import 'ani-icons/eye';
```

```html
<ani-eye size="20"></ani-eye>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` is added (password shown): eye opens from a squint (~0.3s) and the slash retracts. `active` removed (hidden): the slash strokes back through (~0.25s) |
| Rendered as | `<button aria-pressed="true\|false">`. Pressed means the password is visible |
| Parts | `shape` (outline), `detail` (pupil), `accent` (slash). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Show password" |
| Reduced motion | Swaps between slashed and open eye instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **password visible**. The eye has no icon-specific attributes.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | On click, Enter, or Space, before `active` flips. `active: true` means "show". Cancelable |

## Accessibility notes

- **The icon doesn't change the field.** In your `ani-toggle` listener, set the input's `type` to `"text"` (shown) or `"password"` (hidden).
- **Keep the label constant** ("Show password"). Screen readers say "Show password, toggle button, pressed" while it's visible. Don't also swap the label to "Hide password", or the state is announced twice.
- **Name the field** if there's more than one: `label="Show new password"`.
- **Leave focus on the toggle.** Don't move it into the field: the user may want to toggle back.
- **Hide it again before submitting** (set the type back to `"password"`), so browsers and password managers treat the value as a password, and it isn't left on screen.
- **Place it next to the field**, after it in the tab order.

## Examples

```html
<label for="pw">Password</label>
<span class="pw-field">
  <input id="pw" type="password" autocomplete="current-password">
  <ani-eye id="pw-toggle" size="20"></ani-eye>
</span>
<script type="module">
  const pw = document.getElementById('pw');
  const toggle = document.getElementById('pw-toggle');
  toggle.addEventListener('ani-toggle', (e) => {
    pw.type = e.detail.active ? 'text' : 'password';
  });
  // Hide again on submit, so the value isn't left visible
  pw.form?.addEventListener('submit', () => {
    pw.type = 'password';
    toggle.active = false;
  });
</script>
```
