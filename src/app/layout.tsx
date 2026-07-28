import type { Metadata, Viewport } from 'next'
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import { SITE_NAME, SITE_URL, THESIS } from '@/content/site'
import './globals.css'

/*
 * Fraunces is variable. `wght` ships by default; `opsz` is requested so the
 * optical-size axis can be set honestly at display sizes, and `WONK` so the
 * wordmark — and only the wordmark — can take it. `SOFT` is deliberately not
 * requested: it is unused, and every axis costs bytes on the critical path.
 */
const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  axes: ['opsz', 'WONK'],
  variable: '--font-fraunces',
})

/*
 * Not preloaded. Nothing above the fold is set in Plex Sans — the opening is
 * the wordmark in Fraunces and one mono row — so preloading it would put ~39 KB
 * on the critical path to style copy nobody has scrolled to yet.
 */
const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-plex-sans',
})

/*
 * IBM Plex Mono has no variable cut on Google Fonts, so the weights have to be
 * named. 400 for metadata rows, 500 for indices and the seal.
 */
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-plex-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: THESIS,
  applicationName: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  keywords: ['onemanprophecy', 'one man prophecy'],
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: THESIS,
    locale: 'en',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: THESIS,
  },
  /*
   * Search Console ownership. Emitted as <meta name="google-site-verification">
   * in <head>, which is where the console looks. Leave it in place after
   * verification succeeds — removing it un-verifies the property.
   */
  verification: {
    google: 'TYGzo7nVdYfSAE51kHTf0NB7uSkTMvSvEdKcYq4SFyE',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050505',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body>
        <a href="#main" className="skip">
          Skip to the page
        </a>
        {/*
          The single bloom. One light source, off the top of the frame. The
          frame exists only to clip it: the bloom is deliberately wider than the
          viewport, and without a clipping ancestor it widens the document and
          every phone gets a sideways scroll.
        */}
        <div className="bloomFrame" aria-hidden="true">
          <div className="bloom" />
        </div>
        <div className="vignette" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
