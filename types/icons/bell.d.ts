// ani-icons/bell: registers <ani-bell> and exports only its class (as dist/icons/bell.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-bell') is typed.
export { AniBell } from '../index.js';
