// ani-icons/progress: registers <ani-progress> and exports only its class (as dist/icons/progress.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-progress') is typed.
export { AniProgress } from '../index.js';
