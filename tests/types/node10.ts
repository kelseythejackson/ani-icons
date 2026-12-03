// Older setups (Webpack 4, Jest, CommonJS TypeScript) resolve with moduleResolution "node10",
// which ignores package.json "exports" and reads "typesVersions" instead. Every documented
// import must still find its types there.
import 'ani-icons/send';
import { AnimatedIcon, type AniSend } from 'ani-icons';
import type { AnimatedIcon as Base } from 'ani-icons/base';
import 'ani-icons/status';
import 'ani-icons/playback';
import { renderIcon } from 'ani-icons/ssr';
import { toSVG } from 'ani-icons/export';
import type {} from 'ani-icons/react';

// A side-effect icon import loads the tag map, so querySelector is typed
const send = document.querySelector('ani-send');
const typed: AniSend | null = send;
// The status augmentation from 'ani-icons/status'
send?.track(Promise.resolve());
const html: string = renderIcon('heart');
const svg: string = toSVG(document.createElement('ani-heart'));
const base: typeof Base = AnimatedIcon;
export { typed, html, svg, base };
