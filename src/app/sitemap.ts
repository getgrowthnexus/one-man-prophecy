import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/content/site'

/**
 * One route, so one entry. The URL comes from the same constant as
 * `metadataBase`, the JSON-LD and robots.ts, which is the only way to be sure
 * they never disagree about apex versus www.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date('2026-07-28'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
