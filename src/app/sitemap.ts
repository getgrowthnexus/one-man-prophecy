import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/content/site'

// Rendered once at build time (also required by the static export).
export const dynamic = 'force-static'

/**
 * One route, so one entry. The URL comes from the same constant as
 * `metadataBase`, the JSON-LD and robots.ts, which is the only way to be sure
 * they never disagree about apex versus www.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      /*
       * A fixed date, bumped by hand when the copy materially changes —
       * deliberately not `new Date()`, which would move on every deploy and
       * tell Google the page churns when it does not. Bump this when a
       * movement's copy changes or a claim lands in the ledger.
       */
      lastModified: new Date('2026-07-28'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
