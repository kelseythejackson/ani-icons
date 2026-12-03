/**
 * <ani-bookmark> — save / bookmark toggle. When saved, the ribbon fills from
 * bottom to top and gives a small downward bounce.
 *
 * Default trigger="click": renders <button aria-pressed>. `active` = saved.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 * Active color: the shared --ani-active-color (see base).
 */
import { AnimatedIcon, define, reduced } from '../base.js';

const RIBBON = 'M7.5 3.25h9a2.25 2.25 0 0 1 2.25 2.25v14.75l-6.75-4.25-6.75 4.25V5.5A2.25 2.25 0 0 1 7.5 3.25Z';

export class AniBookmark extends AnimatedIcon {
  static defaultLabel = 'Bookmark';
  static defaultTrigger = 'click';

  // A filled copy (.f) under the outline, revealed upward with clip-path when saved.
  // Bold accent: a small inset ribbon (.F) at rest; the saved fill covers the whole ribbon
  static svg = `<path class="L" d="${RIBBON}"/><path class="f" part="accent" d="${RIBBON}"/><path class="F" part="accent" d="M8.25 6.25h7.5V15l-3.75-2.4L8.25 15Z"/><path part="shape" d="${RIBBON}"/>`;

  static styles = `
.f{fill:currentColor;stroke:none;clip-path:inset(100% 0 0);
  transition:clip-path calc(.35s / var(--_speed)) ease-out}
svg{transition:color calc(.2s / var(--_speed))}
:host([active]) svg{animation:ani-dip calc(.4s / var(--_speed)) ease-out}
:host([active]) .f{clip-path:inset(0)}
@keyframes ani-dip{40%{transform:translateY(1.5px)}70%{transform:translateY(-.5px)}}
${reduced((h) => `${h} .f,${h} svg{transition:none;animation:none}`)}
`;
}

define('ani-bookmark', AniBookmark);
