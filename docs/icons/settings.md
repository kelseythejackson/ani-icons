# `<ani-settings>`

A settings gear. On hover it turns one tooth; on press it turns further. While `active` it spins slowly, for "applying settings" or a background job.

```js
import 'ani-icons/settings';
```

```html
<ani-settings size="20"></ani-settings>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: turns 45° (~0.5s, slight overshoot). Press: turns to 90°. `active`: one turn every 2s |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (gear), `detail` (hub). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Settings" |
| Reduced motion | While `active`, the gear gently pulses in opacity instead of spinning. The hover turn has no easing |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **working**, and only your code sets it. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Open settings here |

## Accessibility notes

- **If it opens a menu or panel**, it's a disclosure: put `trigger="manual"` on the icon inside your own `<button aria-expanded>`.
- **The spin is visual only.** Announce "Saving settings…" / "Settings saved" in your own `role="status"` region.

## Examples

```html
<!-- Spin while settings save -->
<ani-settings id="gear" label="Save settings"></ani-settings>
<script type="module">
  import 'ani-icons/settings';
  gear.addEventListener('ani-toggle', async () => {
    if (gear.active) return;
    gear.active = true;
    try { await saveSettings(); } finally { gear.active = false; }
  });
</script>
```
