// ani-icons/camera: registers <ani-camera> and exports only its class (as dist/icons/camera.js does).
// Importing it loads the package's global types too, so document.querySelector('ani-camera') is typed.
export { AniCamera } from '../index.js';
