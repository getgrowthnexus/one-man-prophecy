import type { Metadata, Viewport } from 'next'
import { Inter, Newsreader } from 'next/font/google'
import { SITE_NAME, SITE_URL, THESIS } from '@/content/site'
import './globals.css'

/*
 * Newsreader is variable in weight and optical size, and the page uses both
 * romans and italics: the wordmark's "Prophecy", the thesis, the numerals.
 * `opsz` is requested so display sizes get the display cut rather than the
 * text cut scaled up.
 */
const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-newsreader',
})

/*
 * Body and labels. Above the fold Inter sets only the masthead line and the
 * labels, so it is not preloaded: the wordmark is the LCP and it is Newsreader.
 */
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-inter',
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
  themeColor: '#0e1424',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable}`}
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
