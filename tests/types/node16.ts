// Node's own ESM resolution (moduleResolution "node16" / "nodenext", as in a typed Node or
// SSR project): relative imports inside the package's .d.ts files need their extensions, or
// the add-ons' augmentations and the framework typings silently stop applying.
import 'ani-icons/send';
import type { AniSend } from 'ani-icons';
import 'ani-icons/status';
import 'ani-icons/playback';
import type { AniToggleIconProps } from 'ani-icons/react';
import type { AniToggleIconVueProps } from 'ani-icons/vue';
import type { AniToggleIconSvelteProps } from 'ani-icons/svelte';

const send: AniSend | null = document.querySelector('ani-send');
// ani-icons/status adds track() to the action icons
send?.track(Promise.resolve());
// ani-icons/playback adds play() to every icon
send?.play();
// @ts-expect-error not a status value
if (send) send.status = 'done';
const react: AniToggleIconProps<AniSend> = { active: true };
const vue: AniToggleIconVueProps = { active: true };
const svelte: AniToggleIconSvelteProps<AniSend> = { active: true };
export { react, vue, svelte };
