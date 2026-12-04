/**
 * <ani-spinner> — indeterminate loading indicator.
 *
 * Not interactive. Announced as a polite live region ("Loading") by default;
 * set label="" when another element already announces the loading state.
 * Attributes: size, color, speed, label, paused, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniSpinner extends AnimatedIcon {
  static defaultLabel = 'Loading';
  static role = 'status';

  static svg =
    // .R: everything that turns or flips, so a style's filter on the <svg> (Ink's shadow) stays put
    '<g class="R"><circle class="track" part="detail" cx="12" cy="12" r="8.75"/>' +
    // Bold accent: the moving arc
    '<circle class="arc A" part="accent" cx="12" cy="12" r="8.75" pathLength="100"/></g>';

  static styles = `
.R{transform-origin:12px 12px}
.R{animation:ani-spin calc(.8s / var(--_speed)) linear infinite}
.track{opacity:var(--ani-track-opacity,.2)}
.arc{stroke-dasharray:25 100;animation:ani-dash calc(1.6s / var(--_speed)) ease-in-out infinite}
:host([paused]) .R,:host([paused]) .arc{animation-play-state:paused}
@keyframes ani-spin{to{transform:rotate(1turn)}}
@keyframes ani-dash{50%{stroke-dasharray:65 100;stroke-dashoffset:-15}to{stroke-dasharray:25 100;stroke-dashoffset:-100}}
${reduced(
  (h) => `
  ${h} .R{animation:none}
  ${h} .arc{stroke-dasharray:none;animation:ani-fade calc(2s / var(--_speed)) ease-in-out infinite alternate}
`,
)}
@keyframes ani-fade{from{opacity:1}to{opacity:.35}}
`;
}

define('ani-spinner', AniSpinner);
