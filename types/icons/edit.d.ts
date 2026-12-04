// ani-icons/edit: registers <ani-edit> and exports only its class (as dist/icons/edit.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-edit') is typed.
export { AniEdit } from '../index.js';
