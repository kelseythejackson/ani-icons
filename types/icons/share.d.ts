// ani-icons/share: registers <ani-share> and exports only its class (as dist/icons/share.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-share') is typed.
export { AniShare } from '../index.js';
