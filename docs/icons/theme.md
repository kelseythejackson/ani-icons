# `<ani-theme>`

A light / dark theme switch. Turning dark: the sun turns away and shrinks while a moon, filled with the accent, turns in. Turning light: the reverse. The icon only shows the state; your code switches the theme.

```js
import 'ani-icons/theme';
```

```html
<ani-theme size="20"></ani-theme>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: sun and moon cross-turn 90° with a fade and a slight overshoot (~0.4s) |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (moon, with an accent fill), `detail` (sun rays), `accent` (sun disc). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Dark theme" |
| Reduced motion | A plain cross-fade, no turning or scaling |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = dark. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Switch the theme here |

## Accessibility notes

- **Keep the label constant** ("Dark theme"); `aria-pressed` says whether it's on. A label that swaps to "Light theme" would be announced as "Light theme, pressed", which reads backwards.
- **Start from the user's setting:** set `active` from `prefers-color-scheme` (or the saved choice) before first paint, so the icon matches the page.
- **For three choices** (light, dark, system), use a menu or radio group instead; this is a two-state switch.

## Examples

```html
<!-- Follows the system until the user chooses; remembers the choice -->
<ani-theme id="theme"></ani-theme>
<script type="module">
  import 'ani-icons/theme';
  const saved = localStorage.getItem('theme');
  const dark = saved ? saved == 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  theme.active = dark;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.addEventListener('ani-toggle', (e) => {
    const mode = e.detail.active ? 'dark' : 'light';
    document.documentElement.dataset.theme = mode;
    localStorage.setItem('theme', mode);
  });
</script>
```
