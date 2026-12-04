// ani-icons/menu: registers <ani-menu> and exports only its class (as dist/icons/menu.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-menu') is typed.
export { AniMenu } from '../index.js';
