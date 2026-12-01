# `<ani-trash>`

A delete button for list items, files and messages. On hover or keyboard focus the lid lifts and tilts open, inviting the action. On press it drops shut, confirming it.

```js
import 'ani-icons/trash';
```

```html
<ani-trash size="20" label="Delete invoice 1042"></ani-trash>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | Hover (on devices that support it) or keyboard focus: lid lifts and tilts (~0.25s, slight overshoot). Press: lid drops shut (~0.08s). `active`: lid held open |
| Rendered as | `<button>` with a constant label and no pressed state. Clicks don't change `active` |
| Parts | `shape` (body), `detail` (lid). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Delete" |
| Reduced motion | The lid switches between open and shut without easing |

**Async states.** With `ani-icons/status`, `pending` holds the lid open, then a check draws in on success or it shakes on error ("Deleting…", "Deleted", "Couldn't delete"). See [Async states](../../README.md#async-states-pending-success-error).

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **lid held open**, and only your code sets it, for example while a dragged item is over the bin or while a confirmation is showing. Clicking never changes it. The trash has no icon-specific attributes.

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: true }` | On every click, Enter, or Space. **This is where you delete.** `active` is always `true` here, and the icon's own `active` isn't changed |

## Accessibility notes

- **Name what gets deleted**: `label="Delete invoice 1042"`. A list of buttons all called "Delete" is hard to tell apart.
- **Make deletion recoverable.** The lid animation is quick feedback, not a safeguard. Offer Undo (best), or a confirmation step for things that can't be restored.
- **Announce the result.** When an item disappears, focus can get lost and screen readers say nothing. Move focus somewhere sensible (the next item, or the list heading), and announce "Invoice 1042 deleted" in a polite live region, ideally with an Undo button.
- **Keyboard users get the same preview.** The lid also lifts on `:focus-visible`, not just on mouse hover.
- **Hover is limited to devices that support it**, so on touch screens the lid doesn't stay stuck open after a tap.
- **For a disabled state** ("you can't delete this"), use `disabled` and explain why nearby. A disabled button isn't focusable, so a tooltip on it alone won't be reachable.

## Examples

```html
<!-- Delete with focus management and an announcement -->
<h2 id="heading" tabindex="-1">Invoices</h2>
<ul id="list">
  <li id="inv-1042">Invoice 1042 <ani-trash label="Delete invoice 1042" data-id="1042"></ani-trash></li>
  <li id="inv-1043">Invoice 1043 <ani-trash label="Delete invoice 1043" data-id="1043"></ani-trash></li>
</ul>
<p id="announce" role="status"></p>
<script type="module">
  list.addEventListener('ani-toggle', (e) => {
    const item = e.target.closest('li');
    // Next item's delete button, else the previous one's, else the list heading
    const next = (item.nextElementSibling ?? item.previousElementSibling)?.querySelector('ani-trash') ?? heading;
    item.remove();
    announce.textContent = `Invoice ${e.target.dataset.id} deleted`;
    next.focus();
  });
</script>

<!-- Drop target: hold the lid open while something is dragged over it -->
<ani-trash id="bin" label="Delete dragged file" size="40"></ani-trash>
<script type="module">
  bin.addEventListener('dragover', (e) => { e.preventDefault(); bin.active = true; });
  bin.addEventListener('dragleave', () => (bin.active = false));
  bin.addEventListener('drop', (e) => { bin.active = false; deleteFile(e.dataTransfer.getData('text/plain')); });
</script>
```
