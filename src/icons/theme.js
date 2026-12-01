/**
 * <ani-theme> — light / dark theme toggle. `active` = dark. Turning dark: the
 * sun turns away and shrinks while a moon turns in. Turning light: the reverse.
 *
 * Default trigger="click": renders <button aria-pressed>, label "Dark theme".
 * Your code switches the page's theme; the icon only shows the state.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniTheme extends AnimatedIcon {
  static defaultLabel = 'Dark theme';
  static defaultTrigger = 'click';
  static stateAttr = 'aria-pressed';

  static svg =
    '<g class="sun"><circle part="shape" cx="12" cy="12" r="4"/>' +
    '<path part="detail" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g>' +
    '<path class="moon" part="shape" d="M20 14A8 8 0 1 1 10 4a7.5 7.5 0 0 0 10 10Z"/>';

  static styles = `
.sun,.moon{transform-origin:12px 12px;transition:calc(.4s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
/* Light: the moon waits turned back and small */
.moon{opacity:0;transform:rotate(-90deg) scale(.5)}
/* Dark: the sun turns away as the moon turns in */
:host([active]) .sun{opacity:0;transform:rotate(90deg) scale(.5)}
:host([active]) .moon{opacity:1;transform:none}
${reduced((h) => `${h} .sun,${h} .moon{transform:none;transition:opacity calc(.2s / var(--_speed))}`)}
`;
}

define('ani-theme', AniTheme);
