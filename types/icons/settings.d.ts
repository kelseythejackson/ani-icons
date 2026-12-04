// ani-icons/settings: registers <ani-settings> and exports only its class (as dist/icons/settings.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-settings') is typed.
export { AniSettings } from '../index.js';
