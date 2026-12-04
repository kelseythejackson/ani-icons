// ani-icons/thumbs: registers <ani-thumbs> and exports only its class (as dist/icons/thumbs.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-thumbs') is typed.
export { AniThumbs } from '../index.js';
