// ani-icons/play: registers <ani-play> and exports only its class (as dist/icons/play.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-play') is typed.
export { AniPlay } from '../index.js';
