// ani-icons/search: registers <ani-search> and exports only its class (as dist/icons/search.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-search') is typed.
export { AniSearch } from '../index.js';
