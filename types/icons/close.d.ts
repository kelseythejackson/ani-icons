// ani-icons/close: registers <ani-close> and exports only its class (as dist/icons/close.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-close') is typed.
export { AniClose } from '../index.js';
