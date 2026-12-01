/**
 * <ani-share> — share button: one node linked to two others. Hover or keyboard
 * focus: the two outer nodes spread a little. `active` (sharing): the links draw
 * out from the source node and the outer nodes pop, on a loop.
 *
 * An action button: every click fires `ani-toggle` ({ active: true }) — call
 * navigator.share() or open your share sheet there — and leaves `active` alone.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniShare extends AnimatedIcon {
  static defaultLabel = 'Share';
  static defaultTrigger = 'click';
  static stateAttr = null; // no pressed state
  static momentary = true; // every click means "share"
  static action = true; // …and doesn't change `active`

  static svg =
    // Links run from the source node outward, so drawing them reads as "sending"
    '<path class="ln" part="detail" d="M8.6 10.5l6.8-4" pathLength="100"/><path class="ln" part="detail" d="M8.6 13.5l6.8 4" pathLength="100"/>' +
    '<circle part="shape" cx="6" cy="12" r="3"/>' +
    '<g class="to"><circle part="shape" cx="18" cy="5" r="3"/><circle part="shape" cx="18" cy="19" r="3"/></g>';

  static styles = `
.to{transition:transform calc(.25s / var(--_speed))}
.ln{stroke-dasharray:100 102}
.to circle{transform-box:fill-box;transform-origin:center}
/* Hint: the outer nodes spread on keyboard focus, and on hover where it exists */
button:focus-visible .to{transform:translateX(1px)}
@media (hover:hover){button:hover .to{transform:translateX(1px)}}
/* Sharing: links draw out, then the nodes they reach pop (names via variables so
   reduced motion can swap in a gentle pulse) */
:host([active]) .ln{animation:var(--_an,ani-link) calc(1s / var(--_speed)) infinite}
:host([active]) .to circle{animation:var(--_an,ani-pop) calc(1s / var(--_speed)) infinite}
@keyframes ani-link{from{stroke-dashoffset:101}45%,to{stroke-dashoffset:0}}
@keyframes ani-pop{40%,80%{transform:none}60%{transform:scale(1.25)}}
${reduced((h) => `
  ${h} .to{transition:none}
  ${h}{--_an:ani-fade}
`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-share', AniShare);
