/**
 * THE single token source.
 *
 * These values are declared for CSS in the `@theme` block of `globals.css` and
 * mirrored here for anything that has to reach them from TypeScript — the OG
 * image, the icon, the eclipse mark. Nothing else in the codebase declares a
 * colour. If a second colour object ever appears, delete it and import this.
 *
 * Keep the two in sync by hand: `@theme` is the runtime, this file is the
 * record. They are checked against each other by `tokens.test` in the audit
 * pass of section 10.6.
 */

/** Void, bone, light, seal. */
export const color = {
  /** The ground. Not #000 — pure black kills the grain. */
  void: '#050505',
  /** Raised blocks, the record rows. */
  void2: '#0d0d0c',
  /** Primary type. ~15:1 on void. */
  bone: '#e8e4dc',
  /** Secondary type, mono metadata. */
  boneDim: '#a5a09a',
  /** Tertiary — indices, timestamps. Large or bold mono only. */
  ash: '#6a6660',
  /** Hairlines. Visible, never loud. */
  rule: '#23221f',
  /** LIGHT, not a colour. The thesis line, the bloom, hover. Under ~5% of the page. */
  light: '#ffffff',
  /** Focus rings, the eclipse mark, one hairline. Never body copy. */
  seal: '#b4924c',
} as const

/** Fluid scale. Every size on the page is one of these. */
export const text = {
  displayXl: 'clamp(3.5rem, 15vw, 15rem)',
  displayL: 'clamp(2.25rem, 6vw, 5.5rem)',
  displayM: 'clamp(1.75rem, 3.5vw, 3rem)',
  bodyL: 'clamp(1.125rem, 1.5vw, 1.375rem)',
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
  thesis: '20ch',
} as const

export type ColorToken = keyof typeof color
