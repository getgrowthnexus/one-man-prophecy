/**
 * The canonical host, declared once.
 *
 * `metadataBase`, `sitemap.ts`, `robots.ts` and the JSON-LD `url` all derive
 * from this, so they cannot drift apart. The one thing that can drift is
 * Vercel: whichever host is primary there MUST be the one written here.
 *
 * `www` is primary. The apex 308s to it, and nothing must ever redirect the
 * other way — two redirects pointing at each other is an infinite loop that
 * only shows up in production.
 *
 * The cost of getting this wrong is silent rather than loud: every page still
 * serves 200, but the canonical names a URL that redirects elsewhere, and
 * search engines quietly decline to index it.
 */
export const SITE_URL = 'https://www.onemanprophecy.com'

export const SITE_NAME = 'One Man Prophecy'
export const SITE_HANDLE = 'onemanprophecy'

/** The thesis. It is also the description, because there is nothing truer to say. */
export const THESIS = 'A prophecy with an audience of one still has to come true.'
