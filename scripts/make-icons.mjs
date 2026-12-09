/**
 * Generates the raster icons from the same eclipse geometry as src/app/icon.svg.
 *
 * An SVG favicon alone is not enough on a real domain. Google's favicon crawler,
 * link-preview bots and pinned tabs request `/favicon.ico` by path, and iOS
 * wants a PNG apple-touch-icon; all of those 404 against an SVG-only setup. So
 * these are committed as binaries, and this script exists so they are
 * reproducible rather than mystery files — run `node scripts/make-icons.mjs`.
 *
 * Uses only node builtins. The project's runtime dependencies are next, react
 * and react-dom, and an icon generator is not worth breaking that for.
 */
import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const APP = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'app')

// --color-night and --color-ember. Kept in sync with src/lib/tokens.ts by hand;
// a static binary cannot import the token file.
const VOID = [14, 20, 36]
const SEAL = [240, 160, 112]

/* --- geometry, in the icon.svg 24x24 coordinate space ---------------------- */

const CX = 12
const CY = 12
const R = 7.25
const HALF_STROKE = 1.25 / 2
const LINE_X0 = 1.5
const LINE_X1 = 22.5

/** True where the brass ink falls. */
function isInk(x, y) {
  const d = Math.hypot(x - CX, y - CY)
  if (Math.abs(d - R) <= HALF_STROKE) return true
  return Math.abs(y - CY) <= HALF_STROKE && x >= LINE_X0 && x <= LINE_X1
}

/**
 * Renders to a raw RGB buffer. Supersampled 4x4 per pixel — at 16px a hairline
 * that is not antialiased reads as a broken dotted ring rather than a circle.
 */
function render(size) {
  const SS = 4
  const buf = Buffer.alloc(size * size * 3)
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let hits = 0
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const x = ((px + (sx + 0.5) / SS) / size) * 24
          const y = ((py + (sy + 0.5) / SS) / size) * 24
          if (isInk(x, y)) hits++
        }
      }
      const a = hits / (SS * SS)
      const o = (py * size + px) * 3
      for (let c = 0; c < 3; c++) {
        buf[o + c] = Math.round(VOID[c] + (SEAL[c] - VOID[c]) * a)
      }
    }
  }
  return buf
}

/* --- PNG ------------------------------------------------------------------- */

const CRC_TABLE = (() => {
  const t = new Int32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c
  }
  return t
})()

function crc32(buf) {
  let c = -1
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ -1) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function png(size, rgb) {
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 2 // colour type: truecolour, no alpha — the ground is opaque
  // 10..12 stay 0: deflate, adaptive filtering, no interlace

  // Each scanline is prefixed with its filter byte. Filter 0 (None) is fine
  // here; the image is tiny and mostly flat, so filtering buys nothing.
  const raw = Buffer.alloc(size * (size * 3 + 1))
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0
    rgb.copy(raw, y * (size * 3 + 1) + 1, y * size * 3, (y + 1) * size * 3)
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

/* --- ICO ------------------------------------------------------------------- */

/** PNG-compressed ICO entries, supported everywhere that matters since Vista. */
function ico(sizes) {
  const images = sizes.map((s) => png(s, render(s)))
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(sizes.length, 4)

  let offset = 6 + sizes.length * 16
  const entries = sizes.map((s, i) => {
    const e = Buffer.alloc(16)
    e[0] = s >= 256 ? 0 : s // 0 means 256
    e[1] = s >= 256 ? 0 : s
    e[2] = 0 // palette size
    e[3] = 0 // reserved
    e.writeUInt16LE(1, 4) // colour planes
    e.writeUInt16LE(32, 6) // bits per pixel
    e.writeUInt32LE(images[i].length, 8)
    e.writeUInt32LE(offset, 12)
    offset += images[i].length
    return e
  })

  return Buffer.concat([header, ...entries, ...images])
}

/* --- write ----------------------------------------------------------------- */

// 16 and 32 for browser chrome, 48 because Google's favicon guidance asks for a
// multiple of 48 for search results.
const icoFile = ico([16, 32, 48])
writeFileSync(join(APP, 'favicon.ico'), icoFile)

// 180 is the size iOS actually uses for a home-screen tile.
const apple = png(180, render(180))
writeFileSync(join(APP, 'apple-icon.png'), apple)

console.log(`favicon.ico     ${icoFile.length} bytes (16, 32, 48)`)
console.log(`apple-icon.png  ${apple.length} bytes (180)`)
