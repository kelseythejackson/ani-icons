/**
 * <ani-wifi> — Wi-Fi / connection status. At rest: connected (all arcs solid).
 * `active` (connecting): the arcs light up from the inside out, on a loop.
 *
 * Not interactive: role="img", label "Wi-Fi" (set label to the state you want
 * read, e.g. "Connecting to Wi-Fi"). Set `active` from your app.
 * Attributes: size, color, speed, label, active, trigger, motion.
 */
import { AnimatedIcon, define, reduced } from '../base.js';

export class AniWifi extends AnimatedIcon {
  static defaultLabel = 'Wi-Fi';

  static svg =
    // A filled dot (a stroke wider than the circle leaves a hole when drawn as an image: exports)
    '<circle part="shape" cx="12" cy="19.5" r="1.25"/>' +
    '<path class="a" part="shape" d="M8.5 16a5 5 0 0 1 7 0"/>' +
    '<path class="a" part="shape" d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/>' +
    '<path class="a" part="shape" d="M2.5 9a14 14 0 0 1 19 0"/>';

  static styles = `
circle{fill:currentColor;stroke:none}
/* Connecting: each arc brightens in turn, inside out */
:host([active]) .a{animation:ani-sig calc(1.2s / var(--_speed)) infinite}
:host([active]) .a+.a{animation-delay:calc(.2s / var(--_speed))}
:host([active]) .a+.a+.a{animation-delay:calc(.4s / var(--_speed))}
@keyframes ani-sig{0%,60%,to{opacity:.25}30%{opacity:1}}
${reduced((h) => `${h} .a{animation-delay:0s!important}`)}
`;
}

define('ani-wifi', AniWifi);
