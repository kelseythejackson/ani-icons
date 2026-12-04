// For `npm run lint:types` only (tsconfig.check.json); not shipped. Tells the checker about what
// src/ adds at runtime, where a declaration in the code would cost bytes:
//   - properties generated with Object.defineProperty below the AnimatedIcon class
//   - optional statics that icons declare and the base reads (undefined = false)
//   - the add-on hook and methods that ani-icons/playback and ani-icons/status attach
//   - private fields that icons cache on the element
// The public typings are types/*.d.ts; this file describes the source, not the API.
import type { AnimatedIcon as Base } from '../src/base.js';

declare global {
  interface Element {
    // The DOM turns any value into a string; src/ passes numbers to save a String() call
    setAttribute(qualifiedName: string, value: string | number): void;
  }
}

declare module '../src/base.js' {
  interface AnimatedIcon {
    // Statics read through this.constructor, which TypeScript types as Function
    constructor: typeof Base;
    get active(): boolean;
    set active(v: boolean);
    get disabled(): boolean;
    set disabled(v: boolean);
    size: string | null;
    color: string | null;
    speed: string | null;
    motion: string | null;
    target: string | null;
    /** The wrapper, cached on first render: a <button> when interactive, else a <span> */
    _w: HTMLButtonElement | null;
    /** From ani-icons/playback */
    play?(): Promise<void>;
    /** From ani-icons/status */
    track?(work: unknown, opts?: object): Promise<unknown>;
    status?: string | null;
  }
  namespace AnimatedIcon {
    /** Connect/disconnect hook, chained by the add-ons */
    let h: ((el: Base) => void) | undefined;
    let momentary: boolean | undefined;
    let action: boolean | undefined;
    let announceWhenActive: boolean | undefined;
  }
}

declare module '../src/icons/copy.js' {
  interface AniCopy {
    /** The live region beside the button */
    _l?: HTMLSpanElement;
    /** The revert timer */
    _t?: ReturnType<typeof setTimeout>;
  }
}
