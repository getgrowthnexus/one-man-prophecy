/**
 * ============================================================================
 * PLACEHOLDER DATA — NOT SHIPPABLE
 * ============================================================================
 *
 * The brief is explicit that invented claims must never appear here, because
 * plausible-sounding fakes are the ones that survive to production. So these
 * rows say what they are, loudly, in the rendered output. Anyone who deploys
 * this without replacing them will see it on the page immediately.
 *
 * Replace with 5–8 real entries. Required shape per entry:
 *   date     the date the claim was MADE, not the date it resolved
 *   claim    the claim itself, 12 words or fewer
 *   outcome  the honest one: KEPT, LATE, or OPEN
 *
 * At least one entry must be LATE. A ledger with no failures is a brochure,
 * and the page collapses if this section is not honest.
 *
 * Then set PLACEHOLDER to false.
 * ============================================================================
 */

export type Outcome = 'KEPT' | 'LATE' | 'OPEN'

export type Entry = {
  /** ISO date the claim was made. Rendered as YYYY.MM.DD. */
  date: string
  claim: string
  outcome: Outcome
}

/** Flipped to false once real entries land. Guards the build — see scripts/check-content.mjs. */
export const PLACEHOLDER = true

export const record: readonly Entry[] = [
  { date: '0000-00-00', claim: 'PLACEHOLDER ROW 1 — REPLACE BEFORE SHIPPING', outcome: 'KEPT' },
  { date: '0000-00-00', claim: 'PLACEHOLDER ROW 2 — REPLACE BEFORE SHIPPING', outcome: 'LATE' },
  { date: '0000-00-00', claim: 'PLACEHOLDER ROW 3 — REPLACE BEFORE SHIPPING', outcome: 'KEPT' },
  { date: '0000-00-00', claim: 'PLACEHOLDER ROW 4 — REPLACE BEFORE SHIPPING', outcome: 'OPEN' },
  { date: '0000-00-00', claim: 'PLACEHOLDER ROW 5 — REPLACE BEFORE SHIPPING', outcome: 'KEPT' },
  { date: '0000-00-00', claim: 'PLACEHOLDER ROW 6 — REPLACE BEFORE SHIPPING', outcome: 'LATE' },
]

/** Renders `2026-07-28` as `2026.07.28` without pulling in a date library. */
export function formatDate(iso: string): string {
  return iso.replaceAll('-', '.')
}

/**
 * `<time datetime>` must hold a valid date or it is worse than no attribute at
 * all — a machine reads it and believes it. The placeholder rows deliberately
 * carry `0000-00-00`, which is not one, so they get no attribute.
 */
export function isRealDate(iso: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN(Date.parse(iso))
}
