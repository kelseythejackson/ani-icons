// ani-icons/external: registers <ani-external> and exports only its class (as dist/icons/external.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-external') is typed.
export { AniExternal } from '../index.js';
