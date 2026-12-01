# `<ani-folder>`

A folder that opens, for tree views, file browsers and project lists. Opening: the front panel tips forward from its bottom edge and fills. Closing: it stands back up, empty.

```js
import 'ani-icons/folder';
```

```html
<ani-folder size="18" label="src"></ani-folder>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes: the front panel leans and squashes (~0.3s, slight overshoot) and its fill fades in or out |
| Rendered as | `<button aria-expanded>` |
| Parts | `shape` (folder back and tab), `detail` (front panel, which fills when open). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Folder" |
| Reduced motion | Switches between closed and open instantly |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active` = open; the open color is `--ani-active-color`. No icon-specific additions.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | Before the state flips on click. Cancelable. Show or hide the folder's contents here |

## Accessibility notes

- **Name the folder** in the label (`label="src"`), announced as "src, collapsed / expanded".
- **In a full tree view** (`role="tree"`), the tree item carries `aria-expanded` and keyboard handling; use the icon decoratively there (`trigger="manual" label=""`) and set `active` from the item's state.

## Examples

```html
<!-- Disclosure-style file list -->
<ani-folder id="src" label="src"></ani-folder>
<ul id="src-files" hidden><li>index.js</li><li>base.js</li></ul>
<script type="module">
  import 'ani-icons/folder';
  src.addEventListener('ani-toggle', (e) => (document.getElementById('src-files').hidden = !e.detail.active));
</script>
```
