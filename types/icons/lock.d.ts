// ani-icons/lock: registers <ani-lock> and exports only its class (as dist/icons/lock.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-lock') is typed.
export { AniLock } from '../index.js';
