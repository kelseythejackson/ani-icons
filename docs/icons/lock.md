# `<ani-lock>`

A lock toggle for locking a document, a layer, a setting or a private item. Locking: the shackle drops shut with a small bounce and the lock settles. Unlocking: the shackle lifts back open.

```js
import 'ani-icons/lock';
```

```html
<ani-lock size="20" label="Lock layer"></ani-lock>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: the shackle drops 3 units into the body with an overshoot (~0.25s), then the lock dips (~0.35s). Turning off: the shackle lifts (~0.25s) |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (body), `detail` (keyhole), `accent` (shackle). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Lock" |
| Reduced motion | The shackle moves instantly, no bounce |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = locked; the locked color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable (ask for confirmation, or a password, first) |

## Accessibility notes

- **Keep the label constant** ("Lock layer"); `aria-pressed` carries the state, so it's announced as "Lock layer, toggle button, pressed" when locked.
- **For a read-only status** (a padlock beside "Private" that can't be clicked), use `trigger="manual"` with a label such as "Private".
- **Don't rely on the icon alone** to say what locking does: a tooltip or nearby text ("Locked layers can't be edited") helps everyone.

## Examples

```html
<!-- Read-only status next to a channel name -->
<ani-lock trigger="manual" active label="Private channel" size="14"></ani-lock> #design-review

<!-- Toggle that asks first before unlocking -->
<ani-lock id="lock" active label="Lock document"></ani-lock>
<script type="module">
  import 'ani-icons/lock';
  lock.addEventListener('ani-toggle', (e) => {
    if (!e.detail.active && !confirm('Unlock for editing?')) e.preventDefault();
  });
</script>
```
