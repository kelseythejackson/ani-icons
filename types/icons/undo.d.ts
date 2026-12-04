// ani-icons/undo: registers <ani-undo> and exports only its class (as dist/icons/undo.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-undo') is typed.
export { AniUndo } from '../index.js';
