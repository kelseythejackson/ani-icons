// ani-icons/react, /vue and /svelte are type-only: they ship no JavaScript. This empty module
// is their runtime target, so a plain `import 'ani-icons/react'` (instead of `import type {}`)
// resolves in a bundler instead of failing with a confusing "can't resolve" error.
export {};
