/**
 * <ani-alert> — error / alert icon. When `active` turns on, the triangle
 * appears with a short horizontal shake, then the "!" fades in.
 *
 * Default trigger="manual": set `active` when something fails. It's an
 * assertive live region (role="alert") whose text ("Error") is added only when
 * `active` turns on, so screen readers announce it at that moment.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniAlert extends AnimatedIcon {
  static defaultLabel = 'Error';
  static role = 'alert';
  static announceWhenActive = true;

  static svg =
    '<path class="tri L" d="M12 3.75 3 19.75h18Z"/><path class="tri" part="shape" d="M12 3.75 3 19.75h18Z"/>' +
    // Bold accent: the "!" (a line and a solid dot)
    '<path class="ex A" part="accent" d="M12 10.25v2.5"/><circle class="ex F" part="accent" cx="12" cy="16.1" r="1.3"/>';

  static styles = `
/* Hidden at rest, like <ani-check>: it appears when something fails */
.tri,.ex{opacity:0}
:host([active]) .tri{opacity:1;animation:ani-shake calc(.4s / var(--_speed)) ease-in-out}
:host([active]) .ex{opacity:1;animation:ani-in calc(.2s / var(--_speed)) calc(.35s / var(--_speed)) ease-out both}
@keyframes ani-shake{20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-1.5px)}80%{transform:translateX(1px)}}
@keyframes ani-in{from{opacity:0;transform:translateY(-1px)}}
${reduced((h) => `${h} .tri,${h} .ex{animation:none}`)}
`;
}

define('ani-alert', AniAlert);
