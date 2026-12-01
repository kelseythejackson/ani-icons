# `<ani-chevron>`

A disclosure chevron for accordions, dropdowns and "show more" toggles. It rotates to show that a section has opened, with a slight overshoot so the flip reads as deliberate.

```js
import 'ani-icons/chevron';
```

```html
<ani-chevron size="24" label="Order details" aria-controls="order-panel"></ani-chevron>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `click` |
| Animates when | `active` changes (~0.3s each way). `down`: points down, flips 180° to point up when expanded. `right`: points right, turns 90° to point down when expanded |
| Rendered as | `<button aria-expanded="true\|false">` |
| Parts | `shape` (chevron). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Details" |
| Reduced motion | Switches direction instantly, no rotation |

## Props

Shared attributes (`size`, `color`, `speed`, `active`, `trigger`, `label`, `disabled`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). For this icon, `active` means **expanded**. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `"down"` \| `"right"` | `"down"` | Resting direction. `down` for dropdowns and "show more"; `right` for accordion and tree rows. Attribute only (styling, no JS property) |

## Events

| Event | Detail | When |
| --- | --- | --- |
| `ani-toggle` | `{ active: boolean }` | On click, Enter, or Space, before `active` flips. `active: true` means expanding. Cancelable. |

## Accessibility notes

- **The common case is a chevron inside a button that already has text**, like an accordion header. Then the outer button is the control, so make the chevron decorative: `trigger="manual" label=""`. Put `aria-expanded` on your button and set the chevron's `active` to match.
- **When the chevron is the only control**, name what it reveals, e.g. `label="Order details"`. Keep the label constant: `aria-expanded` announces "expanded" or "collapsed". Don't swap it to "Show less".
- **The icon doesn't show or hide your content.** Listen for `ani-toggle` and toggle the panel's `hidden` yourself.
- `aria-controls` on `<ani-chevron>` doesn't reach the inner button across the shadow boundary (the same limit as `<ani-menu>`). In the decorative pattern above, it belongs on your own button, where it works.

## Examples

```html
<!-- Accordion header: the text button is the control, the chevron is decorative -->
<h3>
  <button id="faq-btn" aria-expanded="false" aria-controls="faq-1">
    How do refunds work?
    <ani-chevron id="faq-chev" trigger="manual" label="" direction="right" size="16"></ani-chevron>
  </button>
</h3>
<div id="faq-1" hidden>Refunds go back to the original payment method within 5 days.</div>
<script type="module">
  const btn = document.getElementById('faq-btn');
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open);
    document.getElementById('faq-chev').active = open;
    document.getElementById('faq-1').hidden = !open;
  });
</script>

<!-- Standalone "show more" toggle -->
<ani-chevron id="more" label="More filters"></ani-chevron>
<fieldset id="filters" hidden>…</fieldset>
<script type="module">
  more.addEventListener('ani-toggle', (e) => (filters.hidden = !e.detail.active));
</script>
```
