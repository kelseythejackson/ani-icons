/**
 * <ani-clock> — scheduled / waiting status. At rest the hands show a time;
 * `active` (waiting): the minute hand sweeps round, on a loop. (The hour hand stays
 * put: a loop as long as an hour hand's would make exported GIFs and videos long.)
 *
 * Not interactive: role="img", label "Scheduled" (set label to what you want
 * read, e.g. "Sends at 9:00"). Set `active` from your app.
 * Attributes: size, color, speed, label, active, trigger, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniClock extends AnimatedIcon {
  static defaultLabel = 'Scheduled';

  static svg =
    '<circle part="shape" cx="12" cy="12" r="9"/>' +
    '<path class="h" part="detail" d="M12 12V8"/><path class="n" part="detail" d="M12 12h4"/>';

  static styles = `
.n{transform-origin:12px 12px}
/* Waiting (names via a variable so reduced motion can swap in a gentle pulse) */
:host([active]) .n{animation:var(--_an,ani-spin) calc(1.5s / var(--_speed)) linear infinite}
@keyframes ani-spin{to{transform:rotate(1turn)}}
${reduced((h) => `${h}{--_an:ani-fade}`)}
@keyframes ani-fade{50%{opacity:.35}}
`;
}

define('ani-clock', AniClock);
