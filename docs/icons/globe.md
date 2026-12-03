# `<ani-globe>`

A language / region menu button. Opening: the meridian sweeps round, as if the globe turns. The open state shows in color (`--ani-active-color`) and `aria-expanded`.

```js
import 'ani-icons/globe';
```

```html
<ani-globe size="20" label="Language: English"></ani-globe>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` turns on: the meridian narrows to edge-on and widens back (~0.6s). Turning off: no motion |
| Rendered as | `<button aria-expanded>` |
| Parts | `shape` (globe), `detail` (equator), `accent` (meridian). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Language" |
| Reduced motion | No turn: only the color changes |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = open. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Open or close the language menu here |

## Accessibility notes

- **Include the current language** in the label: `label="Language: English"`.
- **Write each language in itself** in the menu ("Deutsch", "日本語") and mark it with `lang`, so speakers find theirs and screen readers pronounce it.

## Examples

```html
<ani-globe id="lang" label="Language: English"></ani-globe>
<ul id="langs" hidden>
  <li><a href="/de/" lang="de" hreflang="de">Deutsch</a></li>
  <li><a href="/ja/" lang="ja" hreflang="ja">日本語</a></li>
</ul>
<script type="module">
  import 'ani-icons/globe';
  lang.addEventListener('ani-toggle', (e) => (document.getElementById('langs').hidden = !e.detail.active));
</script>
```
