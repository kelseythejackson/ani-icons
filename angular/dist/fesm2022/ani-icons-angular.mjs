import * as i0 from '@angular/core';
import { input, Directive, inject, ElementRef, model, booleanAttribute, output } from '@angular/core';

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
/**
 * Inputs shared by every icon. Values are written as attributes (null removes
 * one), which works whether or not the element has been defined yet.
 */
class AniIconBase {
    /** Number (px) or any CSS length. Falls back to --ani-size (24px). */
    size = input(null);
    /** Any CSS color. Falls back to --ani-color / currentColor. */
    color = input(null);
    /** Speed multiplier, e.g. 2 = twice as fast. */
    speed = input(null);
    /** Accessible name. null uses the icon's default; '' makes a non-interactive icon decorative. */
    label = input(null);
    /** Override the OS reduced-motion setting for this instance. */
    motion = input(null);
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniIconBase, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "19.2.14", type: AniIconBase, isStandalone: true, inputs: { size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, color: { classPropertyName: "color", publicName: "color", isSignal: true, isRequired: false, transformFunction: null }, speed: { classPropertyName: "speed", publicName: "speed", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, motion: { classPropertyName: "motion", publicName: "motion", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.size": "size()", "attr.color": "color()", "attr.speed": "speed()", "attr.label": "label()", "attr.motion": "motion()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniIconBase, decorators: [{
            type: Directive,
            args: [{
                    host: {
                        '[attr.size]': 'size()',
                        '[attr.color]': 'color()',
                        '[attr.speed]': 'speed()',
                        '[attr.label]': 'label()',
                        '[attr.motion]': 'motion()',
                    },
                }]
        }] });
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
class AniToggleIconDirective extends AniIconBase {
    host = inject(ElementRef);
    /** On / pressed / expanded state. Supports [(active)]. */
    active = model(false);
    disabled = input(false, { transform: booleanAttribute });
    /**
     * 'click' renders a toggle button (default); 'manual' is presentational, app-driven.
     * 'hover' | 'in-view' | 'loop' are presentational playback (import 'ani-icons/playback' once).
     */
    trigger = input(null);
    /** With trigger 'hover': the closest ancestor matching this selector (e.g. '.card') drives the hover. */
    target = input(null);
    /**
     * Fires on click / Enter / Space, before the icon changes state.
     * Call event.preventDefault() to keep the current state (controlled mode),
     * then set [active] yourself when ready.
     */
    aniToggle = output();
    onToggle(event) {
        this.aniToggle.emit(event);
        // Other listeners can still cancel the event after this one, so read the
        // element's real state once dispatch has finished instead of trusting detail.
        queueMicrotask(() => this.active.set(this.host.nativeElement.active));
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniToggleIconDirective, deps: null, target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "19.2.14", type: AniToggleIconDirective, isStandalone: true, selector: "ani-heart, ani-menu, ani-bell, ani-check, ani-alert, ani-trash, ani-refresh, ani-bookmark, ani-send, ani-back, ani-search, ani-eye, ani-share, ani-undo, ani-pin, ani-lock, ani-filter, ani-theme, ani-star, ani-plus, ani-volume, ani-settings, ani-edit, ani-external, ani-logout, ani-cart, ani-fullscreen, ani-more, ani-mic, ani-folder, ani-thumbs, ani-code, ani-comment, ani-link, ani-attach, ani-close, ani-info, ani-sort, ani-location, ani-calendar, ani-camera, ani-mail, ani-sidebar, ani-flag, ani-repeat, ani-wifi, ani-sparkle, ani-home, ani-globe, ani-clock, ani-skip, ani-shield, ani-rocket", inputs: { active: { classPropertyName: "active", publicName: "active", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, trigger: { classPropertyName: "trigger", publicName: "trigger", isSignal: true, isRequired: false, transformFunction: null }, target: { classPropertyName: "target", publicName: "target", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { active: "activeChange", aniToggle: "aniToggle" }, host: { listeners: { "ani-toggle": "onToggle($event)" }, properties: { "attr.active": "active() ? '' : null", "attr.disabled": "disabled() ? '' : null", "attr.trigger": "trigger()", "attr.target": "target()" } }, usesInheritance: true, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniToggleIconDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'ani-heart, ani-menu, ani-bell, ani-check, ani-alert, ani-trash, ani-refresh, ani-bookmark, ani-send, ani-back, ani-search, ani-eye, ani-share, ani-undo, ani-pin, ani-lock, ani-filter, ani-theme, ani-star, ani-plus, ani-volume, ani-settings, ani-edit, ani-external, ani-logout, ani-cart, ani-fullscreen, ani-more, ani-mic, ani-folder, ani-thumbs, ani-code, ani-comment, ani-link, ani-attach, ani-close, ani-info, ani-sort, ani-location, ani-calendar, ani-camera, ani-mail, ani-sidebar, ani-flag, ani-repeat, ani-wifi, ani-sparkle, ani-home, ani-globe, ani-clock, ani-skip, ani-shield, ani-rocket',
                    host: {
                        '[attr.active]': "active() ? '' : null",
                        '[attr.disabled]': "disabled() ? '' : null",
                        '[attr.trigger]': 'trigger()',
                        '[attr.target]': 'target()',
                        '(ani-toggle)': 'onToggle($event)',
                    },
                }]
        }] });
/**
 * <ani-play>: play button that morphs into pause. `active` = playing.
 * The label names the current action: `label` (play) while paused,
 * `activeLabel` (pause) while playing.
 *
 *   <ani-play [(active)]="playing" label="Play video" activeLabel="Pause video"></ani-play>
 */
class AniPlayDirective extends AniToggleIconDirective {
    /** Label while playing, naming the pause action. Defaults to "Pause". */
    activeLabel = input(null);
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniPlayDirective, deps: null, target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "19.2.14", type: AniPlayDirective, isStandalone: true, selector: "ani-play", inputs: { activeLabel: { classPropertyName: "activeLabel", publicName: "activeLabel", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.active-label": "activeLabel()" } }, usesInheritance: true, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniPlayDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'ani-play',
                    host: { '[attr.active-label]': 'activeLabel()' },
                }]
        }] });
/**
 * <ani-chevron>: disclosure chevron. `active` = expanded.
 *
 *   <ani-chevron [(active)]="open" label="Order details" direction="right"></ani-chevron>
 */
class AniChevronDirective extends AniToggleIconDirective {
    /** Resting direction: 'down' (default) flips to up; 'right' turns to down. */
    direction = input(null);
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniChevronDirective, deps: null, target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "19.2.14", type: AniChevronDirective, isStandalone: true, selector: "ani-chevron", inputs: { direction: { classPropertyName: "direction", publicName: "direction", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.direction": "direction()" } }, usesInheritance: true, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniChevronDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'ani-chevron',
                    host: { '[attr.direction]': 'direction()' },
                }]
        }] });
/**
 * <ani-copy>: copy-to-clipboard button. Every click emits (aniToggle): copy
 * there. The icon shows a check and reverts itself after `duration` ms, so
 * there's deliberately no [(active)] binding (it would go stale). For the
 * controlled pattern, use a template ref:
 *
 *   <ani-copy #copy label="Copy link" activeLabel="Link copied"
 *     (aniToggle)="$event.preventDefault(); save(text).then(() => copy.active = true)"></ani-copy>
 */
class AniCopyDirective extends AniIconBase {
    disabled = input(false, { transform: booleanAttribute });
    /** 'click' (default) is a button; 'manual' is app-driven; 'hover' | 'in-view' | 'loop' need 'ani-icons/playback'. */
    trigger = input(null);
    /** With trigger 'hover': the closest ancestor matching this selector drives the hover. */
    target = input(null);
    /** Announced when the check appears. Defaults to "Copied". */
    activeLabel = input(null);
    /** How long the check shows, in ms. Defaults to 1500. */
    duration = input(null);
    /** Fires on every click, Enter or Space, before the check shows: copy here. Cancelable. */
    aniToggle = output();
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniCopyDirective, deps: null, target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "19.2.14", type: AniCopyDirective, isStandalone: true, selector: "ani-copy", inputs: { disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, trigger: { classPropertyName: "trigger", publicName: "trigger", isSignal: true, isRequired: false, transformFunction: null }, target: { classPropertyName: "target", publicName: "target", isSignal: true, isRequired: false, transformFunction: null }, activeLabel: { classPropertyName: "activeLabel", publicName: "activeLabel", isSignal: true, isRequired: false, transformFunction: null }, duration: { classPropertyName: "duration", publicName: "duration", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { aniToggle: "aniToggle" }, host: { listeners: { "ani-toggle": "aniToggle.emit($event)" }, properties: { "attr.disabled": "disabled() ? '' : null", "attr.trigger": "trigger()", "attr.target": "target()", "attr.active-label": "activeLabel()", "attr.duration": "duration()" } }, usesInheritance: true, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniCopyDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'ani-copy',
                    host: {
                        '[attr.disabled]': "disabled() ? '' : null",
                        '[attr.trigger]': 'trigger()',
                        '[attr.target]': 'target()',
                        '[attr.active-label]': 'activeLabel()',
                        '[attr.duration]': 'duration()',
                        '(ani-toggle)': 'aniToggle.emit($event)',
                    },
                }]
        }] });
/**
 * <ani-progress>: determinate progress ring (not interactive).
 *
 *   <ani-progress [value]="uploaded()" label="Uploading report.pdf"></ani-progress>
 */
class AniProgressDirective extends AniIconBase {
    /** Current progress, 0 to `max`; clamped. */
    value = input(null);
    /** The value that means "done". Defaults to 100. */
    max = input(null);
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniProgressDirective, deps: null, target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "19.2.14", type: AniProgressDirective, isStandalone: true, selector: "ani-progress", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, max: { classPropertyName: "max", publicName: "max", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.value": "value()", "attr.max": "max()" } }, usesInheritance: true, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniProgressDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'ani-progress',
                    host: { '[attr.value]': 'value()', '[attr.max]': 'max()' },
                }]
        }] });
/**
 * <ani-download>, <ani-upload>: download / upload buttons. (aniToggle) fires on every
 * click: start the transfer there. Clicks don't change `active` (in progress) or `done`.
 *
 *   <ani-download label="Download report.pdf" [active]="busy()" [done]="finished()"
 *     (aniToggle)="start()"></ani-download>
 */
class AniDownloadDirective extends AniToggleIconDirective {
    /** Finished state: a check replaces the arrow. Takes priority over `active`. */
    done = input(false, { transform: booleanAttribute });
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniDownloadDirective, deps: null, target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "19.2.14", type: AniDownloadDirective, isStandalone: true, selector: "ani-download, ani-upload", inputs: { done: { classPropertyName: "done", publicName: "done", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.done": "done() ? '' : null" } }, usesInheritance: true, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniDownloadDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'ani-download, ani-upload',
                    host: { '[attr.done]': "done() ? '' : null" },
                }]
        }] });
/** <ani-spinner>: loading indicator (not interactive). */
class AniSpinnerDirective extends AniIconBase {
    /** Freezes the animation in place. */
    paused = input(false, { transform: booleanAttribute });
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniSpinnerDirective, deps: null, target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "19.2.14", type: AniSpinnerDirective, isStandalone: true, selector: "ani-spinner", inputs: { paused: { classPropertyName: "paused", publicName: "paused", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.paused": "paused() ? '' : null" } }, usesInheritance: true, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniSpinnerDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'ani-spinner',
                    host: { '[attr.paused]': "paused() ? '' : null" },
                }]
        }] });
/**
 * The async states from ani-icons/status, on the 13 action icons that have them. It sits alongside
 * each icon's own directive (Angular applies both), so it only adds these inputs. Import
 * 'ani-icons/status' once for them to take effect.
 *
 *   <ani-send [status]="sending() ? 'pending' : null" successLabel="Message sent"></ani-send>
 */
class AniStatusDirective {
    /** 'pending' | 'success' | 'error', or null for rest. */
    status = input(null);
    /** Announcement while pending (default per icon, e.g. "Sending…"). */
    pendingLabel = input(null);
    /** Announcement on success (default per icon, e.g. "Sent"). */
    successLabel = input(null);
    /** Announcement on error (default per icon, e.g. "Couldn't send"). */
    errorLabel = input(null);
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniStatusDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "19.2.14", type: AniStatusDirective, isStandalone: true, selector: "ani-cart, ani-comment, ani-copy, ani-download, ani-link, ani-location, ani-refresh, ani-rocket, ani-send, ani-share, ani-sparkle, ani-trash, ani-upload", inputs: { status: { classPropertyName: "status", publicName: "status", isSignal: true, isRequired: false, transformFunction: null }, pendingLabel: { classPropertyName: "pendingLabel", publicName: "pendingLabel", isSignal: true, isRequired: false, transformFunction: null }, successLabel: { classPropertyName: "successLabel", publicName: "successLabel", isSignal: true, isRequired: false, transformFunction: null }, errorLabel: { classPropertyName: "errorLabel", publicName: "errorLabel", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.status": "status()", "attr.pending-label": "pendingLabel()", "attr.success-label": "successLabel()", "attr.error-label": "errorLabel()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: AniStatusDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'ani-cart, ani-comment, ani-copy, ani-download, ani-link, ani-location, ani-refresh, ani-rocket, ani-send, ani-share, ani-sparkle, ani-trash, ani-upload',
                    host: {
                        '[attr.status]': 'status()',
                        '[attr.pending-label]': 'pendingLabel()',
                        '[attr.success-label]': 'successLabel()',
                        '[attr.error-label]': 'errorLabel()',
                    },
                }]
        }] });
/**
 * Everything, for a standalone component's or an NgModule's `imports` array.
 *
 * Typed as an explicit *mutable tuple* on purpose:
 * - a tuple, so Angular's compiler can read which directives it holds from the
 *   published .d.ts (a plain array type hides them);
 * - mutable, because NgModule.imports rejects readonly arrays (`as const`).
 */
const ANI_ICONS = [
    AniToggleIconDirective,
    AniPlayDirective,
    AniChevronDirective,
    AniCopyDirective,
    AniProgressDirective,
    AniDownloadDirective,
    AniSpinnerDirective,
    AniStatusDirective,
];

/**
 * Generated bundle index. Do not edit.
 */

export { ANI_ICONS, AniChevronDirective, AniCopyDirective, AniDownloadDirective, AniPlayDirective, AniProgressDirective, AniSpinnerDirective, AniStatusDirective, AniToggleIconDirective };
//# sourceMappingURL=ani-icons-angular.mjs.map
