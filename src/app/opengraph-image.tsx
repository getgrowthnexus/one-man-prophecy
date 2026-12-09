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
 * - It reads static TTFs from assets/ rather than the woff2 that next/font
 *   produces. Satori cannot parse woff2 or variable fonts, so these are static
 *   instances: Newsreader Light roman and italic at the display optical size,
 *   and Inter Medium for the label line. Build-time input only; not served.
 */
export default async function OpengraphImage() {
  const [roman, italic, inter] = await Promise.all([
    readFile(join(process.cwd(), 'assets/Newsreader-Light.ttf')),
    readFile(join(process.cwd(), 'assets/Newsreader-LightItalic.ttf')),
    readFile(join(process.cwd(), 'assets/Inter-Medium.ttf')),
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
          backgroundColor: color.night,
          padding: '64px 72px',
          fontFamily: 'Newsreader',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'Inter',
            fontSize: 18,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: color.mist,
          }}
        >
          {/* The eclipse, drawn the same way it is drawn on the page. */}
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <circle
              cx="12"
              cy="12"
              r="7.25"
              stroke={color.ember}
              strokeWidth="1"
            />
            <path d="M0.75 12H23.25" stroke={color.ember} strokeWidth="1" />
          </svg>
          <div style={{ display: 'flex' }}>Ongoing · MMXXVI</div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 150,
            lineHeight: 0.9,
            letterSpacing: '-0.035em',
            color: color.stone,
          }}
        >
          <div style={{ display: 'flex' }}>One Man</div>
          <div style={{ display: 'flex', fontStyle: 'italic', color: color.ember }}>
            Prophecy
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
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
              fontStyle: 'italic',
              fontSize: 34,
              color: color.stone,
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
        { name: 'Newsreader', data: roman, style: 'normal', weight: 300 },
        { name: 'Newsreader', data: italic, style: 'italic', weight: 300 },
        { name: 'Inter', data: inter, style: 'normal', weight: 500 },
      ],
    }
  )
}
