# `<ani-rocket>`

A deploy / launch button for CI dashboards, publishing and "ship it" actions. On hover the rocket lifts. At rest a small pilot flame burns at the nozzle. While deploying, it grows to full size and flickers as the rocket shakes on the pad.

```js
import 'ani-icons/rocket';
```

```html
<ani-rocket size="20" label="Deploy to production"></ani-rocket>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: lifts 1.5 units. `active`: the flame grows from pilot to full size and flickers while the rocket shakes, on a 0.3s loop. At rest a small pilot flame shows |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (body), `detail` (window and fins), `accent` (flame). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Deploy" |
| Reduced motion | Full flame while `active`, pilot flame at rest, both still: no shake or flicker. The hover lift has no easing |

**Async states.** With `ani-icons/status`, `pending` is the shake and `success` is the shared check ("Deploying…", "Deployed", "Couldn't deploy"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **deploying**, and only your code sets it. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Start the deploy here |

## Accessibility notes

- **Name the target**: `label="Deploy to production"`.
- **Confirm before irreversible deploys**: cancel the toggle with a dialog first, then call `track()`.
- **Long deploys**: `ani-icons/status` announces only the start and the end; show progress as text elsewhere.

## Examples

```html
<ani-rocket id="ship" label="Deploy to production"></ani-rocket>
<script type="module">
  import 'ani-icons/rocket';
  import 'ani-icons/status';
  ship.addEventListener('ani-toggle', () => {
    if (!confirm('Deploy main to production?')) return;
    ship.track(fetch('/api/deploy', { method: 'POST' }).then((r) => { if (!r.ok) throw r; }), { reset: 4000 }).catch(() => {});
  });
</script>
```
