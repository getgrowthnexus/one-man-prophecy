import { Masthead } from '@/components/Masthead'
import { Seal } from '@/components/Seal'
import { Claim } from '@/components/movements/Claim'
import { Discipline } from '@/components/movements/Discipline'
import { Opening } from '@/components/movements/Opening'
import { Record } from '@/components/movements/Record'
import { Terms } from '@/components/movements/Terms'
import { Witness } from '@/components/movements/Witness'
import { SITE_HANDLE, SITE_NAME, SITE_URL, THESIS } from '@/content/site'

/**
 * One route. One scroll. Six movements. There is no second page; the masthead
 * is a running head, the contents list in the opening is a book's contents,
 * and the footer is a seal rather than a sitemap.
 *
 * Every component below is a server component. Nothing here ships JavaScript.
 */

/*
 * A Person node and a WebSite node, and nothing else.
 *
 * The `sameAs` edge is doing the entity-linking work: it tells a search engine
 * that this handle and that domain are the same entity, without the name
 * appearing anywhere in the markup, the copy, or this file. That is the whole
 * trick, and it is why there is no `givenName`, no `familyName`, and no
 * `author` string on the page.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      alternateName: SITE_HANDLE,
      url: SITE_URL,
      description: THESIS,
      sameAs: ['https://www.instagram.com/onemanprophecy/', 'https://www.touseefzahid.com'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: THESIS,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escaping `<` is the documented guard against a closing tag being
        // smuggled through JSON.stringify. Nothing here is user input, but the
        // habit costs nothing.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <Masthead />

      <main id="main" className="above">
        <Opening />
        <Claim />
        <Terms />
        <Record />
        <Discipline />
        <Witness />
      </main>

      <Seal />
    </>
  )
}
