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
    '<circle class="track" part="detail" cx="12" cy="12" r="9"/>' +
    '<circle class="arc" part="shape" cx="12" cy="12" r="9" pathLength="100"/>';

  static styles = `
svg{animation:ani-spin calc(.8s / var(--_speed)) linear infinite}
.track{opacity:var(--ani-track-opacity,.2)}
.arc{stroke-dasharray:25 100;animation:ani-dash calc(1.6s / var(--_speed)) ease-in-out infinite}
:host([paused]) svg,:host([paused]) .arc{animation-play-state:paused}
@keyframes ani-spin{to{transform:rotate(1turn)}}
@keyframes ani-dash{50%{stroke-dasharray:65 100;stroke-dashoffset:-15}to{stroke-dasharray:25 100;stroke-dashoffset:-100}}
${reduced((h) => `
  ${h} svg{animation:none}
  ${h} .arc{stroke-dasharray:none;animation:ani-fade calc(2s / var(--_speed)) ease-in-out infinite alternate}
`)}
@keyframes ani-fade{from{opacity:1}to{opacity:.35}}
`;
}

define('ani-spinner', AniSpinner);
