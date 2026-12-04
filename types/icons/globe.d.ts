// ani-icons/globe: registers <ani-globe> and exports only its class (as dist/icons/globe.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-globe') is typed.
export { AniGlobe } from '../index.js';
