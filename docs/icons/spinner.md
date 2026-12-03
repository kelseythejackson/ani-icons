# `<ani-spinner>`

An indeterminate loading indicator. A rotating arc grows and shrinks, telling the user that work is in progress without promising how long it will take.

```js
import 'ani-icons/spinner';
```

```html
<ani-spinner size="24" label="Loading results"></ani-spinner>
```

## Behavior

| | |
| --- | --- |
| Default trigger | `manual` (not interactive) |
| Animates when | Always, while connected; the `paused` attribute stops it |
| Rendered as | `role="status"` with the label as visually hidden text, or `aria-hidden` when `label=""` |
| Parts | `detail` (track), `accent` (spinning arc). Colors, strokes and opacity only; see [Customizing](../../README.md#parts) |
| Default label | "Loading" |
| Reduced motion | No rotation; a full ring fades gently between full and partial opacity |

## Props

Shared attributes (`size`, `color`, `speed`, `label`, `motion`) are documented in the [main README](../../README.md#shared-api-all-icons). `active`, `trigger`, and `disabled` have no effect on the spinner. Icon-specific additions:

| Attribute / CSS var | Type | Default | Description |
| --- | --- | --- | --- |
| `paused` | boolean | `false` | Freezes the animation in place |
| `--ani-track-opacity` | number | `.2` | Opacity of the faint background ring |

## Events

None. The spinner is not interactive.

## Accessibility notes

- The spinner is a polite live region, so screen readers announce "Loading" when it appears. Give it a specific label when it helps, e.g. "Loading comments".
- If something else already announces the loading state (a button whose text changes to "Saving…", or an `aria-busy` region), set `label=""`. That makes the spinner decorative and avoids announcing the state twice.
- Remove the spinner, or replace it with a result message, when loading finishes. Pausing it doesn't tell assistive tech that the work is done.
- Mark the container that is loading with `aria-busy="true"` while the spinner shows.

## Examples

```html
<!-- Inside a button: the button text carries the state, so the spinner is decorative -->
<button id="save" disabled>
  <ani-spinner size="16" label=""></ani-spinner> Saving…
</button>

<!-- Page section loading, announced once -->
<section aria-busy="true">
  <ani-spinner size="32" label="Loading comments"></ani-spinner>
</section>

<!-- Themed via CSS variables -->
<ani-spinner style="--ani-color:#7c3aed; --ani-track-opacity:.1; --ani-speed:1.5"></ani-spinner>
```
