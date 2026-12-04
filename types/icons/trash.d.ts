// ani-icons/trash: registers <ani-trash> and exports only its class (as dist/icons/trash.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-trash') is typed.
export { AniTrash } from '../index.js';
