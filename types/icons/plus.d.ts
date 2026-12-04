// ani-icons/plus: registers <ani-plus> and exports only its class (as dist/icons/plus.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-plus') is typed.
export { AniPlus } from '../index.js';
