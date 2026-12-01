/** Prefix a site path with the configured base, e.g. href('icons/heart/'). */
export const href = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
