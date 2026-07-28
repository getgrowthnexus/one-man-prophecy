/**
 * The canonical host, declared once.
 *
 * `metadataBase`, `sitemap.ts`, `robots.ts`, the JSON-LD `url`, and the Vercel
 * domain redirect must all agree with this value. Apex is canonical here:
 * point `www.onemanprophecy.com` at `onemanprophecy.com` in Vercel and nowhere
 * else. Two redirects pointing at each other is an infinite loop that only
 * shows up in production.
 */
export const SITE_URL = 'https://onemanprophecy.com'

export const SITE_NAME = 'One Man Prophecy'
export const SITE_HANDLE = 'onemanprophecy'

/** The thesis. It is also the description, because there is nothing truer to say. */
export const THESIS = 'A prophecy with an audience of one still has to come true.'
