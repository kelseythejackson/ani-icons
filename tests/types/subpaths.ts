// Each icon's subpath exports only its own class, like its dist/icons/*.js module
import { AniHeart } from 'ani-icons/heart';
// @ts-expect-error: ani-icons/heart doesn't export AniMenu (it would be undefined at runtime)
import { AniMenu } from 'ani-icons/heart';
// The icon import still loads the global tag map
const heart: AniHeart | null = document.querySelector('ani-heart');
export { heart, AniMenu };
