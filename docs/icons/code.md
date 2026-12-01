# `<ani-code>`

A show / hide code toggle for docs, component previews and embeds. Turning on: the brackets spread apart and the slash redraws. Turning off: the brackets close back in.

```js
import 'ani-icons/code';
```

```html
<ani-code size="20"></ani-code>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: the brackets move 1.5 units apart or back together (~0.3s, slight overshoot). Turning on also redraws the slash (~0.35s) |
| Rendered as | `<button aria-pressed>` |
| Parts | `shape` (brackets), `detail` (slash). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Show code" |
| Reduced motion | The brackets move instantly; the slash doesn't redraw |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = code shown. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Show or hide the code here |

## Accessibility notes

- **Keep the label "Show code"**; `aria-pressed` says whether it's shown. If the code panel is a separate region that appears and disappears, `aria-controls` on your own wrapper button is a better fit: use the icon decoratively inside it.

## Examples

```html
<figure>
  <div class="preview">…</div>
  <ani-code id="show"></ani-code>
  <pre id="src" hidden><code>…</code></pre>
</figure>
<script type="module">
  import 'ani-icons/code';
  show.addEventListener('ani-toggle', (e) => (document.getElementById('src').hidden = !e.detail.active));
</script>
```
