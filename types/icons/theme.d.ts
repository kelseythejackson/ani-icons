// ani-icons/theme: registers <ani-theme> and exports only its class (as dist/icons/theme.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-theme') is typed.
export { AniTheme } from '../index.js';
