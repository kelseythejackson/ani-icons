/**
 * Angular directives for the ani-icons Web Components.
 *
 * Angular never type-checks property bindings on plain custom elements. These
 * directives match the <ani-*> tags themselves and declare real inputs and
 * outputs, so strictTemplates checks every binding, and [(active)] two-way
 * binding works.
 *
 * The directives don't register the elements: import the icons you use
 * (`import 'ani-icons/heart'`) as with any other framework, so only those
 * icons are bundled.
 */
import { Directive, ElementRef, booleanAttribute, inject, input, model, output } from '@angular/core';
import type { AniToggleEvent, AniTrigger } from 'ani-icons';
import type { AniStatus } from 'ani-icons/status';

/** Number (px) or any CSS length. */
export type AniIconSize = number | string;

/**
 * Inputs shared by every icon. Values are written as attributes (null removes
 * one), which works whether or not the element has been defined yet.
 */
@Directive({
  host: {
    '[attr.size]': 'size()',
    '[attr.color]': 'color()',
    '[attr.speed]': 'speed()',
    '[attr.label]': 'label()',
    '[attr.motion]': 'motion()',
  },
})
abstract class AniIconBase {
  /** Number (px) or any CSS length. Falls back to --ani-size (24px). */
  readonly size = input<AniIconSize | null>(null);
  /** Any CSS color. Falls back to --ani-color / currentColor. */
  readonly color = input<string | null>(null);
  /** Speed multiplier, e.g. 2 = twice as fast. */
  readonly speed = input<number | string | null>(null);
  /** Accessible name. null uses the icon's default; '' makes a non-interactive icon decorative. */
  readonly label = input<string | null>(null);
  /** Override the OS reduced-motion setting for this instance. */
  readonly motion = input<'reduce' | 'full' | null>(null);
}

/**
 * <ani-heart>, <ani-menu>, <ani-bell>, <ani-check>, <ani-alert>, <ani-trash>, <ani-refresh>,
 * <ani-bookmark>, <ani-send>, <ani-back>, <ani-search>,
 * <ani-eye>, <ani-share>, <ani-undo>, <ani-pin>, <ani-lock>, <ani-filter>, <ani-theme>,
 * <ani-star>, <ani-plus>, <ani-volume>, <ani-settings>, <ani-edit>, <ani-external>,
 * <ani-logout>, <ani-cart>, <ani-fullscreen>, <ani-more>, <ani-mic>, <ani-folder>, <ani-thumbs>,
 * <ani-code>, <ani-comment>, <ani-link>, <ani-attach>, <ani-close>, <ani-info>, <ani-sort>,
 * <ani-location>, <ani-calendar>, <ani-camera>, <ani-mail>, <ani-sidebar>, <ani-flag>,
 * <ani-repeat>, <ani-wifi>, <ani-sparkle>, <ani-home>, <ani-globe>, <ani-clock>, <ani-skip>,
 * <ani-shield>, <ani-rocket>: icons with an `active` state (unused by the hover-only actions:
 * <ani-back>, <ani-undo>, <ani-edit>, <ani-external>, <ani-logout>, <ani-attach>, <ani-close>,
 * <ani-camera>, <ani-mail>, <ani-home> and <ani-skip>).
 * (For <ani-trash>, <ani-refresh>, <ani-send>, <ani-share>, <ani-settings>, <ani-cart>, <ani-comment>, <ani-link>, <ani-location>, <ani-sparkle> and <ani-rocket>, clicks emit aniToggle but don't change
 * `active`: it holds the trash lid open / keeps refresh spinning / keeps the plane flying.)
 *
 *   <ani-menu [(active)]="open"></ani-menu>
 *   <ani-heart [active]="liked" (aniToggle)="save($event)"></ani-heart>
 */
@Directive({
  selector:
    'ani-heart, ani-menu, ani-bell, ani-check, ani-alert, ani-trash, ani-refresh, ani-bookmark, ani-send, ani-back, ani-search, ani-eye, ani-share, ani-undo, ani-pin, ani-lock, ani-filter, ani-theme, ani-star, ani-plus, ani-volume, ani-settings, ani-edit, ani-external, ani-logout, ani-cart, ani-fullscreen, ani-more, ani-mic, ani-folder, ani-thumbs, ani-code, ani-comment, ani-link, ani-attach, ani-close, ani-info, ani-sort, ani-location, ani-calendar, ani-camera, ani-mail, ani-sidebar, ani-flag, ani-repeat, ani-wifi, ani-sparkle, ani-home, ani-globe, ani-clock, ani-skip, ani-shield, ani-rocket',
  host: {
    '[attr.active]': "active() ? '' : null",
    '[attr.disabled]': "disabled() ? '' : null",
    '[attr.trigger]': 'trigger()',
    '[attr.target]': 'target()',
    '(ani-toggle)': 'onToggle($event)',
  },
})
export class AniToggleIconDirective extends AniIconBase {
  private readonly host = inject<ElementRef<HTMLElement & { active: boolean }>>(ElementRef);

  /** On / pressed / expanded state. Supports [(active)]. */
  readonly active = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  /**
   * 'click' renders a toggle button (default); 'manual' is presentational, app-driven.
   * 'hover' | 'in-view' | 'loop' are presentational playback (import 'ani-icons/playback' once).
   */
  readonly trigger = input<AniTrigger | null>(null);
  /** With trigger 'hover': the closest ancestor matching this selector (e.g. '.card') drives the hover. */
  readonly target = input<string | null>(null);

  /**
   * Fires on click / Enter / Space, before the icon changes state.
   * Call event.preventDefault() to keep the current state (controlled mode),
   * then set [active] yourself when ready.
   */
  readonly aniToggle = output<AniToggleEvent>();

  protected onToggle(event: Event): void {
    this.aniToggle.emit(event as AniToggleEvent);
    // Other listeners can still cancel the event after this one, so read the
    // element's real state once dispatch has finished instead of trusting detail.
    queueMicrotask(() => this.active.set(this.host.nativeElement.active));
  }
}

/**
 * <ani-play>: play button that morphs into pause. `active` = playing.
 * The label names the current action: `label` (play) while paused,
 * `activeLabel` (pause) while playing.
 *
 *   <ani-play [(active)]="playing" label="Play video" activeLabel="Pause video"></ani-play>
 */
@Directive({
  selector: 'ani-play',
  host: { '[attr.active-label]': 'activeLabel()' },
})
export class AniPlayDirective extends AniToggleIconDirective {
  /** Label while playing, naming the pause action. Defaults to "Pause". */
  readonly activeLabel = input<string | null>(null);
}

/**
 * <ani-chevron>: disclosure chevron. `active` = expanded.
 *
 *   <ani-chevron [(active)]="open" label="Order details" direction="right"></ani-chevron>
 */
@Directive({
  selector: 'ani-chevron',
  host: { '[attr.direction]': 'direction()' },
})
export class AniChevronDirective extends AniToggleIconDirective {
  /** Resting direction: 'down' (default) flips to up; 'right' turns to down. */
  readonly direction = input<'down' | 'right' | null>(null);
}

/**
 * <ani-copy>: copy-to-clipboard button. Every click emits (aniToggle): copy
 * there. The icon shows a check and reverts itself after `duration` ms, so
 * there's deliberately no [(active)] binding (it would go stale). For the
 * controlled pattern, use a template ref:
 *
 *   <ani-copy #copy label="Copy link" activeLabel="Link copied"
 *     (aniToggle)="$event.preventDefault(); save(text).then(() => copy.active = true)"></ani-copy>
 */
@Directive({
  selector: 'ani-copy',
  host: {
    '[attr.disabled]': "disabled() ? '' : null",
    '[attr.trigger]': 'trigger()',
    '[attr.target]': 'target()',
    '[attr.active-label]': 'activeLabel()',
    '[attr.duration]': 'duration()',
    '(ani-toggle)': 'aniToggle.emit($event)',
  },
})
export class AniCopyDirective extends AniIconBase {
  readonly disabled = input(false, { transform: booleanAttribute });
  /** 'click' (default) is a button; 'manual' is app-driven; 'hover' | 'in-view' | 'loop' need 'ani-icons/playback'. */
  readonly trigger = input<AniTrigger | null>(null);
  /** With trigger 'hover': the closest ancestor matching this selector drives the hover. */
  readonly target = input<string | null>(null);
  /** Announced when the check appears. Defaults to "Copied". */
  readonly activeLabel = input<string | null>(null);
  /** How long the check shows, in ms. Defaults to 1500. */
  readonly duration = input<number | null>(null);
  /** Fires on every click, Enter or Space, before the check shows: copy here. Cancelable. */
  readonly aniToggle = output<AniToggleEvent>();
}

/**
 * <ani-progress>: determinate progress ring (not interactive).
 *
 *   <ani-progress [value]="uploaded()" label="Uploading report.pdf"></ani-progress>
 */
@Directive({
  selector: 'ani-progress',
  host: { '[attr.value]': 'value()', '[attr.max]': 'max()' },
})
export class AniProgressDirective extends AniIconBase {
  /** Current progress, 0 to `max`; clamped. */
  readonly value = input<number | null>(null);
  /** The value that means "done". Defaults to 100. */
  readonly max = input<number | null>(null);
}

/**
 * <ani-download>, <ani-upload>: download / upload buttons. (aniToggle) fires on every
 * click: start the transfer there. Clicks don't change `active` (in progress) or `done`.
 *
 *   <ani-download label="Download report.pdf" [active]="busy()" [done]="finished()"
 *     (aniToggle)="start()"></ani-download>
 */
@Directive({
  selector: 'ani-download, ani-upload',
  host: { '[attr.done]': "done() ? '' : null" },
})
export class AniDownloadDirective extends AniToggleIconDirective {
  /** Finished state: a check replaces the arrow. Takes priority over `active`. */
  readonly done = input(false, { transform: booleanAttribute });
}

/** <ani-spinner>: loading indicator (not interactive). */
@Directive({
  selector: 'ani-spinner',
  host: { '[attr.paused]': "paused() ? '' : null" },
})
export class AniSpinnerDirective extends AniIconBase {
  /** Freezes the animation in place. */
  readonly paused = input(false, { transform: booleanAttribute });
}

/**
 * The async states from ani-icons/status, on the 13 action icons that have them. It sits alongside
 * each icon's own directive (Angular applies both), so it only adds these inputs. Import
 * 'ani-icons/status' once for them to take effect.
 *
 *   <ani-send [status]="sending() ? 'pending' : null" successLabel="Message sent"></ani-send>
 */
@Directive({
  selector:
    'ani-cart, ani-comment, ani-copy, ani-download, ani-link, ani-location, ani-refresh, ani-rocket, ani-send, ani-share, ani-sparkle, ani-trash, ani-upload',
  host: {
    '[attr.status]': 'status()',
    '[attr.pending-label]': 'pendingLabel()',
    '[attr.success-label]': 'successLabel()',
    '[attr.error-label]': 'errorLabel()',
  },
})
export class AniStatusDirective {
  /** 'pending' | 'success' | 'error', or null for rest. */
  readonly status = input<AniStatus | null>(null);
  /** Announcement while pending (default per icon, e.g. "Sending…"). */
  readonly pendingLabel = input<string | null>(null);
  /** Announcement on success (default per icon, e.g. "Sent"). */
  readonly successLabel = input<string | null>(null);
  /** Announcement on error (default per icon, e.g. "Couldn't send"). */
  readonly errorLabel = input<string | null>(null);
}

/**
 * Everything, for a standalone component's or an NgModule's `imports` array.
 *
 * Typed as an explicit *mutable tuple* on purpose:
 * - a tuple, so Angular's compiler can read which directives it holds from the
 *   published .d.ts (a plain array type hides them);
 * - mutable, because NgModule.imports rejects readonly arrays (`as const`).
 */
export const ANI_ICONS: [
  typeof AniToggleIconDirective,
  typeof AniPlayDirective,
  typeof AniChevronDirective,
  typeof AniCopyDirective,
  typeof AniProgressDirective,
  typeof AniDownloadDirective,
  typeof AniSpinnerDirective,
  typeof AniStatusDirective,
] = [
  AniToggleIconDirective,
  AniPlayDirective,
  AniChevronDirective,
  AniCopyDirective,
  AniProgressDirective,
  AniDownloadDirective,
  AniSpinnerDirective,
  AniStatusDirective,
];
