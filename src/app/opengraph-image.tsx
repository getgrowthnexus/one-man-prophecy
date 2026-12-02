import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { color } from '@/lib/tokens'
import { THESIS } from '@/content/site'

// Rendered once at build time (also required by the static export).
export const dynamic = 'force-static'

export const alt = 'One Man Prophecy'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/**
 * The share card. Generated at build time, so it costs nothing at runtime.
 *
 * Two notes on why this file breaks the house rules and is allowed to:
 *
 * - It uses inline style objects. Satori, which renders this, has no stylesheet
 *   and no class support — inline styles are the only styling that exists here.
 *   The ban on `style={{}}` is about token objects leaking into the page, and
 *   this never reaches the page.
 * - It reads TTFs from assets/ rather than using the woff2 that next/font
 *   produces. Satori cannot parse woff2, and it cannot parse a variable font
 *   either — handed the 4-axis Fraunces it throws on a missing glyph table.
 *   The file here is a static instance pinned at opsz 144 / wght 500, which is
 *   the display cut the wordmark uses anyway. These two files are build-time
 *   input only; they are not served and not in the runtime dependency list.
 */
export default async function OpengraphImage() {
  const [fraunces, mono] = await Promise.all([
    readFile(join(process.cwd(), 'assets/Fraunces-Display.ttf')),
    readFile(join(process.cwd(), 'assets/IBMPlexMono-Regular.ttf')),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: color.void,
          padding: '68px 72px',
          fontFamily: 'Fraunces',
        }}
      >
        {/* The eclipse, drawn the same way it is drawn on the page. */}
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="7.25"
            stroke={color.seal}
            strokeWidth="1"
          />
          <path d="M0.75 12H23.25" stroke={color.seal} strokeWidth="1" />
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 96,
              letterSpacing: '-0.035em',
              color: color.bone,
              textTransform: 'uppercase',
              lineHeight: 1,
            }}
          >
            One Man
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 124,
              letterSpacing: '-0.048em',
              color: color.bone,
              textTransform: 'uppercase',
              lineHeight: 1,
            }}
          >
            Prophecy
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div
            style={{
              display: 'flex',
              width: '100%',
              height: 1,
              backgroundColor: color.rule,
            }}
          />
          <div
            style={{
              display: 'flex',
              fontFamily: 'IBM Plex Mono',
              fontSize: 21,
              letterSpacing: '0.02em',
              color: color.boneDim,
            }}
          >
            {THESIS}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Fraunces', data: fraunces, style: 'normal', weight: 400 },
        { name: 'IBM Plex Mono', data: mono, style: 'normal', weight: 400 },
      ],
    }
  )
}
