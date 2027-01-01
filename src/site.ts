/** Path of the site on its domain, for files Next.js does not prefix by itself. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Origin used in link previews and the sitemap. Set SITE_ORIGIN when the site moves to another domain. */
export const SITE_ORIGIN = process.env.SITE_ORIGIN ?? 'https://goribco.github.io';
