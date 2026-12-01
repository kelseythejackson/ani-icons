# `<ani-shield>`

A protection toggle for two-factor authentication, encryption or safe mode. Turning on: a check draws into the shield and it pulses. Turning off: the check retracts.

```js
import 'ani-icons/shield';
```

```html
<ani-shield size="20" label="Two-factor authentication"></ani-shield>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: the shield pulses to 108% (~0.4s) and the check draws in (~0.3s, after 0.1s). Turning off: the check retracts |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (shield), `accent` (check). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Protection" |
| Reduced motion | The check appears and disappears instantly, no pulse |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = protected; the color is `--ani-active-color` (a green is common). No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable (turning protection off usually needs confirming) |

## Accessibility notes

- **Name what's protected** in the label: "Two-factor authentication", "End-to-end encryption".
- **As a read-only badge** ("Verified", "Encrypted"), use `trigger="manual"` with `active` and a label that states it.

## Examples

```html
<ani-shield id="tfa" label="Two-factor authentication" style="--ani-active-color: #15803d"></ani-shield>
<script type="module">
  import 'ani-icons/shield';
  tfa.addEventListener('ani-toggle', (e) => {
    if (!e.detail.active && !confirm('Turn off two-factor authentication?')) e.preventDefault();
  });
</script>
```
