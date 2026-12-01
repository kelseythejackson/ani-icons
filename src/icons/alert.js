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
    '<path class="tri" part="shape" d="M12 3.5 2.5 20h19Z"/>' +
    '<path class="ex" part="detail" d="M12 9.5v4.5M12 17.2v.01"/>';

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
