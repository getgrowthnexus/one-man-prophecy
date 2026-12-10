import type { NextConfig } from 'next'
import { SITE_URL } from './src/content/site'

const isDev = process.env.NODE_ENV === 'development'

/**
 * STATIC_EXPORT=1 (npm run build:static) emits a plain static site into out/
 * for Hostinger's static web hosting. Next cannot send response headers from a
 * static export, so the same CSP and security headers ship in
 * public/.htaccess instead; keep the two in sync.
 */
const isStaticExport = process.env.STATIC_EXPORT === '1'

/**
 * Static CSP, set from next.config rather than a nonce-generating proxy.
 *
 * A nonce would let us drop 'unsafe-inline' from script-src, but Next only
 * injects nonces during server-side rendering — using one opts every page into
 * dynamic rendering, which loses static generation and CDN caching. This is a
 * single prerendered page whose whole job is to paint fast, so the trade is not
 * worth it. 'unsafe-inline' here covers the Next/React hydration bootstrap
 * script and nothing else: the site loads no third-party script, no analytics,
 * and no inline script of its own.
 *
 * 'unsafe-eval' is dev-only (React uses eval to rebuild server error stacks).
 * data: in img-src is for the grain SVG, which is a CSS background data URI.
 */
const csp = [
  `default-src 'self'`,
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  // Verified against the prerendered HTML: zero inline <style> tags and zero
  // style= attributes in production, so style-src stays strict. Dev needs the
  // escape hatch because Fast Refresh injects stylesheets inline.
  `style-src 'self'${isDev ? " 'unsafe-inline'" : ''}`,
  `img-src 'self' data:`,
  `font-src 'self'`,
  `connect-src 'self'${isDev ? ' ws:' : ''}`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'none'`,
  `frame-ancestors 'none'`,
  `manifest-src 'self'`,
  `upgrade-insecure-requests`,
].join('; ')

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  ...(isStaticExport ? { output: 'export' as const } : { headers, redirects }),
}

async function headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        { key: 'Content-Security-Policy', value: csp },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        {
          key: 'Permissions-Policy',
          value:
            'accelerometer=(), camera=(), geolocation=(), gyroscope=(), interest-cohort=(), magnetometer=(), microphone=(), payment=(), usb=()',
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload',
        },
      ],
    },
  ]
}

/**
 * One canonical host: www (SITE_URL). Without this the bare domain serves the
 * same page and search engines have to guess which to index. The static export
 * does the same in public/.htaccess. If the host also redirects between the
 * two, it must point the same way (to www) or they loop.
 */
async function redirects() {
  return [
    {
      source: '/:path*',
      has: [{ type: 'host' as const, value: new URL(SITE_URL).hostname.replace(/^www\./, '') }],
      destination: `${SITE_URL}/:path*`,
      permanent: true,
    },
  ]
}

export default nextConfig
