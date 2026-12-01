/**
 * <ani-bookmark> — save / bookmark toggle. When saved, the ribbon fills from
 * bottom to top and gives a small downward bounce.
 *
 * Default trigger="click": renders <button aria-pressed>. `active` = saved.
 * Attributes: size, color, speed, label, active, trigger, disabled, motion.
 * Active color: the shared --ani-active-color (see base).
 */
import { AnimatedIcon, define, reduced } from '../base.js';

const RIBBON = 'M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1Z';

export class AniBookmark extends AnimatedIcon {
  static defaultLabel = 'Bookmark';
  static defaultTrigger = 'click';

  // A filled copy (.f) under the outline, revealed upward with clip-path
  static svg = `<path class="f" part="accent" d="${RIBBON}"/><path part="shape" d="${RIBBON}"/>`;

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
