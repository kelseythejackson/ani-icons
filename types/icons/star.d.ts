// ani-icons/star: registers <ani-star> and exports only its class (as dist/icons/star.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-star') is typed.
export { AniStar } from '../index.js';
