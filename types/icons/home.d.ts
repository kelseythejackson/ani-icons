// ani-icons/home: registers <ani-home> and exports only its class (as dist/icons/home.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-home') is typed.
export { AniHome } from '../index.js';
