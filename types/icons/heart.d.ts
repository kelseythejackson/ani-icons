// ani-icons/heart: registers <ani-heart> and exports only its class (as dist/icons/heart.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-heart') is typed.
export { AniHeart } from '../index.js';
