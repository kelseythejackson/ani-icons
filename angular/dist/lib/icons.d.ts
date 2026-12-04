import type { AniToggleEvent, AniTrigger } from 'ani-icons';
import type { AniStatus } from 'ani-icons/status';
import * as i0 from "@angular/core";
/** Number (px) or any CSS length. */
export type AniIconSize = number | string;
/**
 * Inputs shared by every icon. Values are written as attributes (null removes
 * one), which works whether or not the element has been defined yet.
 */
declare abstract class AniIconBase {
    /** Number (px) or any CSS length. Falls back to --ani-size (24px). */
    readonly size: import("@angular/core").InputSignal<AniIconSize | null>;
    /** Any CSS color. Falls back to --ani-color / currentColor. */
    readonly color: import("@angular/core").InputSignal<string | null>;
    /** Speed multiplier, e.g. 2 = twice as fast. */
    readonly speed: import("@angular/core").InputSignal<string | number | null>;
    /** Accessible name. null uses the icon's default; '' makes a non-interactive icon decorative. */
    readonly label: import("@angular/core").InputSignal<string | null>;
    /** Override the OS reduced-motion setting for this instance. */
    readonly motion: import("@angular/core").InputSignal<"reduce" | "full" | null>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AniIconBase, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AniIconBase, never, never, { "size": { "alias": "size"; "required": false; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; "speed": { "alias": "speed"; "required": false; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; "motion": { "alias": "motion"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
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
export declare class AniToggleIconDirective extends AniIconBase {
    private readonly host;
    /** On / pressed / expanded state. Supports [(active)]. */
    readonly active: import("@angular/core").ModelSignal<boolean>;
    readonly disabled: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    /**
     * 'click' renders a toggle button (default); 'manual' is presentational, app-driven.
     * 'hover' | 'in-view' | 'loop' are presentational playback (import 'ani-icons/playback' once).
     */
    readonly trigger: import("@angular/core").InputSignal<AniTrigger | null>;
    /** With trigger 'hover': the closest ancestor matching this selector (e.g. '.card') drives the hover. */
    readonly target: import("@angular/core").InputSignal<string | null>;
    /**
     * Fires on click / Enter / Space, before the icon changes state.
     * Call event.preventDefault() to keep the current state (controlled mode),
     * then set [active] yourself when ready.
     */
    readonly aniToggle: import("@angular/core").OutputEmitterRef<AniToggleEvent>;
    protected onToggle(event: Event): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AniToggleIconDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AniToggleIconDirective, "ani-heart, ani-menu, ani-bell, ani-check, ani-alert, ani-trash, ani-refresh, ani-bookmark, ani-send, ani-back, ani-search, ani-eye, ani-share, ani-undo, ani-pin, ani-lock, ani-filter, ani-theme, ani-star, ani-plus, ani-volume, ani-settings, ani-edit, ani-external, ani-logout, ani-cart, ani-fullscreen, ani-more, ani-mic, ani-folder, ani-thumbs, ani-code, ani-comment, ani-link, ani-attach, ani-close, ani-info, ani-sort, ani-location, ani-calendar, ani-camera, ani-mail, ani-sidebar, ani-flag, ani-repeat, ani-wifi, ani-sparkle, ani-home, ani-globe, ani-clock, ani-skip, ani-shield, ani-rocket", never, { "active": { "alias": "active"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "trigger": { "alias": "trigger"; "required": false; "isSignal": true; }; "target": { "alias": "target"; "required": false; "isSignal": true; }; }, { "active": "activeChange"; "aniToggle": "aniToggle"; }, never, never, true, never>;
}
/**
 * <ani-play>: play button that morphs into pause. `active` = playing.
 * The label names the current action: `label` (play) while paused,
 * `activeLabel` (pause) while playing.
 *
 *   <ani-play [(active)]="playing" label="Play video" activeLabel="Pause video"></ani-play>
 */
export declare class AniPlayDirective extends AniToggleIconDirective {
    /** Label while playing, naming the pause action. Defaults to "Pause". */
    readonly activeLabel: import("@angular/core").InputSignal<string | null>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AniPlayDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AniPlayDirective, "ani-play", never, { "activeLabel": { "alias": "activeLabel"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
/**
 * <ani-chevron>: disclosure chevron. `active` = expanded.
 *
 *   <ani-chevron [(active)]="open" label="Order details" direction="right"></ani-chevron>
 */
export declare class AniChevronDirective extends AniToggleIconDirective {
    /** Resting direction: 'down' (default) flips to up; 'right' turns to down. */
    readonly direction: import("@angular/core").InputSignal<"down" | "right" | null>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AniChevronDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AniChevronDirective, "ani-chevron", never, { "direction": { "alias": "direction"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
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
export declare class AniCopyDirective extends AniIconBase {
    readonly disabled: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    /** 'click' (default) is a button; 'manual' is app-driven; 'hover' | 'in-view' | 'loop' need 'ani-icons/playback'. */
    readonly trigger: import("@angular/core").InputSignal<AniTrigger | null>;
    /** With trigger 'hover': the closest ancestor matching this selector drives the hover. */
    readonly target: import("@angular/core").InputSignal<string | null>;
    /** Announced when the check appears. Defaults to "Copied". */
    readonly activeLabel: import("@angular/core").InputSignal<string | null>;
    /** How long the check shows, in ms. Defaults to 1500. */
    readonly duration: import("@angular/core").InputSignal<number | null>;
    /** Fires on every click, Enter or Space, before the check shows: copy here. Cancelable. */
    readonly aniToggle: import("@angular/core").OutputEmitterRef<AniToggleEvent>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AniCopyDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AniCopyDirective, "ani-copy", never, { "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "trigger": { "alias": "trigger"; "required": false; "isSignal": true; }; "target": { "alias": "target"; "required": false; "isSignal": true; }; "activeLabel": { "alias": "activeLabel"; "required": false; "isSignal": true; }; "duration": { "alias": "duration"; "required": false; "isSignal": true; }; }, { "aniToggle": "aniToggle"; }, never, never, true, never>;
}
/**
 * <ani-progress>: determinate progress ring (not interactive).
 *
 *   <ani-progress [value]="uploaded()" label="Uploading report.pdf"></ani-progress>
 */
export declare class AniProgressDirective extends AniIconBase {
    /** Current progress, 0 to `max`; clamped. */
    readonly value: import("@angular/core").InputSignal<number | null>;
    /** The value that means "done". Defaults to 100. */
    readonly max: import("@angular/core").InputSignal<number | null>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AniProgressDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AniProgressDirective, "ani-progress", never, { "value": { "alias": "value"; "required": false; "isSignal": true; }; "max": { "alias": "max"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
/**
 * <ani-download>, <ani-upload>: download / upload buttons. (aniToggle) fires on every
 * click: start the transfer there. Clicks don't change `active` (in progress) or `done`.
 *
 *   <ani-download label="Download report.pdf" [active]="busy()" [done]="finished()"
 *     (aniToggle)="start()"></ani-download>
 */
export declare class AniDownloadDirective extends AniToggleIconDirective {
    /** Finished state: a check replaces the arrow. Takes priority over `active`. */
    readonly done: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AniDownloadDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AniDownloadDirective, "ani-download, ani-upload", never, { "done": { "alias": "done"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
/** <ani-spinner>: loading indicator (not interactive). */
export declare class AniSpinnerDirective extends AniIconBase {
    /** Freezes the animation in place. */
    readonly paused: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AniSpinnerDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AniSpinnerDirective, "ani-spinner", never, { "paused": { "alias": "paused"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
/**
 * The async states from ani-icons/status, on the 13 action icons that have them. It sits alongside
 * each icon's own directive (Angular applies both), so it only adds these inputs. Import
 * 'ani-icons/status' once for them to take effect.
 *
 *   <ani-send [status]="sending() ? 'pending' : null" successLabel="Message sent"></ani-send>
 */
export declare class AniStatusDirective {
    /** 'pending' | 'success' | 'error', or null for rest. */
    readonly status: import("@angular/core").InputSignal<AniStatus | null>;
    /** Announcement while pending (default per icon, e.g. "Sending…"). */
    readonly pendingLabel: import("@angular/core").InputSignal<string | null>;
    /** Announcement on success (default per icon, e.g. "Sent"). */
    readonly successLabel: import("@angular/core").InputSignal<string | null>;
    /** Announcement on error (default per icon, e.g. "Couldn't send"). */
    readonly errorLabel: import("@angular/core").InputSignal<string | null>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AniStatusDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AniStatusDirective, "ani-cart, ani-comment, ani-copy, ani-download, ani-link, ani-location, ani-refresh, ani-rocket, ani-send, ani-share, ani-sparkle, ani-trash, ani-upload", never, { "status": { "alias": "status"; "required": false; "isSignal": true; }; "pendingLabel": { "alias": "pendingLabel"; "required": false; "isSignal": true; }; "successLabel": { "alias": "successLabel"; "required": false; "isSignal": true; }; "errorLabel": { "alias": "errorLabel"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
/**
 * Everything, for a standalone component's or an NgModule's `imports` array.
 *
 * Typed as an explicit *mutable tuple* on purpose:
 * - a tuple, so Angular's compiler can read which directives it holds from the
 *   published .d.ts (a plain array type hides them);
 * - mutable, because NgModule.imports rejects readonly arrays (`as const`).
 */
export declare const ANI_ICONS: [
    typeof AniToggleIconDirective,
    typeof AniPlayDirective,
    typeof AniChevronDirective,
    typeof AniCopyDirective,
    typeof AniProgressDirective,
    typeof AniDownloadDirective,
    typeof AniSpinnerDirective,
    typeof AniStatusDirective
];
export {};
//# sourceMappingURL=icons.d.ts.map