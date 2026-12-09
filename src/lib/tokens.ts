/**
 * THE single token source.
 *
 * These values are declared for CSS in the `@theme` block of `globals.css` and
 * mirrored here for anything that has to reach them from TypeScript — the OG
 * image and the icon. Nothing else in the codebase declares a
 * colour. If a second colour object ever appears, delete it and import this.
 *
 * Keep the two in sync by hand: `@theme` is the runtime, this file is the
 * record. `npm run check` fails if a colour is in one and not the other.
 */

/** Night, stone, mist, ember. */
export const color = {
  /** The ground. Midnight, not black: the blue carries its own depth. */
  night: '#0e1424',
  /** Raised panels — the record. */
  night2: '#131b30',
  /** Hairlines on night. Visible, never loud. */
  rule: '#26304a',
  /** Primary type, and the ground of the one light block. */
  stone: '#e6e1d3',
  /** Secondary prose — the readings. */
  stoneDim: '#c9c5b8',
  /** Labels and metadata. ~7:1 on night. */
  mist: '#9aa0b4',
  /** The one accent: numerals, the mark, "Prophecy", "come true.", focus. */
  ember: '#f0a070',
  /** Ember on the stone block, where the light ember would not hold contrast. */
  emberDeep: '#b5562a',
  /** Labels on the stone block. */
  inkDim: '#4a5270',
  /** Hairlines on the stone block. */
  ruleLight: '#c4bfb1',
} as const

/** Fluid scale. Every size on the page is one of these. */
export const text = {
  displayXl: 'clamp(4.5rem, 12.5vw, 12.25rem)',
  displayL: 'clamp(2.5rem, 5.2vw, 4.5rem)',
  displayM: 'clamp(1.75rem, 3.4vw, 2.875rem)',
  bodyL: 'clamp(1.375rem, 2.3vw, 1.875rem)',
  body: '1.0625rem',
  meta: '0.75rem',
} as const

/** Slow, weighted, few. Durations in ms. */
export const motion = {
  base: 600,
  slow: 1400,
  /** Entrances — decelerating, never springy. */
  enter: 'cubic-bezier(0.16, 1, 0.3, 1)',
  /** Anything reversible. */
  reverse: 'cubic-bezier(0.65, 0, 0.35, 1)',
} as const

/** Measure caps. On this ground, long lines are punishing. */
export const measure = {
  body: '58ch',
  thesis: '17ch',
} as const

export type ColorToken = keyof typeof color
