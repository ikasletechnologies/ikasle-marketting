let buildOrigin = '';

/** Set once by the build-time renderer (src/entry-prerender.tsx), where there is no window. */
export const setBuildOrigin = (origin: string) => { buildOrigin = origin; };

/** Site origin for absolute URLs, in the browser and while pages are rendered at build time. */
export const siteOrigin = (): string => (typeof window === 'undefined' ? buildOrigin : window.location.origin);
