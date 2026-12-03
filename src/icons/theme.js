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
    // Bold accent: the sun's core, and the moon's fill (under its own outline)
    '<path class="moon L" d="M19.78 13.94A7.78 7.78 0 1 1 10.06 4.22a7.29 7.29 0 0 0 9.72 9.72Z"/><g class="sun"><circle class="F" part="accent" cx="12" cy="12" r="4"/>' +
    '<path part="detail" d="M12 2.75v1.5M12 19.75v1.5M5.46 5.46l1.06 1.06M17.48 17.48l1.06 1.06M2.75 12h1.5M19.75 12h1.5M5.46 18.54l1.06-1.06M17.48 6.52l1.06-1.06"/></g>' +
    '<path class="moon" part="shape" d="M19.78 13.94A7.78 7.78 0 1 1 10.06 4.22a7.29 7.29 0 0 0 9.72 9.72Z"/>';

  static styles = `
.sun,.moon{transform-origin:12px 12px;transition:calc(.4s / var(--_speed)) cubic-bezier(.3,1.3,.5,1)}
/* Light: the moon waits turned back and small */
.moon{fill:var(--_a);opacity:0;transform:rotate(-90deg) scale(.5)}
/* Dark: the sun turns away as the moon turns in */
:host([active]) .sun{opacity:0;transform:rotate(90deg) scale(.5)}
:host([active]) .moon{opacity:1;transform:none}
${reduced((h) => `${h} .sun,${h} .moon{transform:none;transition:opacity calc(.2s / var(--_speed))}`)}
`;
}

define('ani-theme', AniTheme);
