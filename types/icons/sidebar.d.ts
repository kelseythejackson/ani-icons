// ani-icons/sidebar: registers <ani-sidebar> and exports only its class (as dist/icons/sidebar.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-sidebar') is typed.
export { AniSidebar } from '../index.js';
