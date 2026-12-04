// ani-icons/upload: registers <ani-upload> and exports only its class (as dist/icons/upload.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-upload') is typed.
export { AniUpload } from '../index.js';
