# `<ani-sparkle>`

An AI / generate button for "write with AI", suggestions and auto-fill. On hover the big sparkle turns and grows a little. While generating, it twinkles and the small sparkles blink, on a loop.

```js
import 'ani-icons/sparkle';
```

```html
<ani-sparkle size="20" label="Generate summary"></ani-sparkle>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: turns 15° and grows 8% (~0.3s, slight overshoot). `active`: twinkles (turns 45° and shrinks, then back) while the small sparkles blink in turn, on a 1.2s loop |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (big sparkle), `detail` (small sparkles). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Generate" |
| Reduced motion | While `active`, the icon gently pulses in opacity. The hover turn has no easing |

**Async states.** With `ani-icons/status`, `pending` is the twinkle and `success` is the shared check ("Generating…", "Done", "Couldn't generate"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **generating**, and only your code sets it. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. Start generating here |

## Accessibility notes

- **Say what it generates**: `label="Generate summary"`, `label="Suggest a reply"`. A sparkle alone doesn't say.
- **Streamed output**: announce when it's done ("Summary ready"), not every chunk; a live region updating on every token is unusable with a screen reader. Pass it as `track(p, { success: 'Summary ready' })`.
- **Let people stop it**: offer a Stop button while generating.

## Examples

```html
<ani-sparkle id="gen" label="Generate summary"></ani-sparkle>
<div id="summary"></div>
<script type="module">
  import 'ani-icons/sparkle';
  import 'ani-icons/status';
  gen.addEventListener('ani-toggle', () => {
    const work = fetch('/api/summarize', { method: 'POST' }).then((r) => r.text()).then((t) => (summary.textContent = t));
    gen.track(work, { success: 'Summary ready' }).catch(() => {});
  });
</script>
```
