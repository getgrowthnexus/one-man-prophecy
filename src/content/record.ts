/**
 * The ledger.
 *
 * It is empty, and empty is a true statement — the page went up before any
 * claim on it had resolved. That is different from unfinished. `IV — THE
 * RECORD` renders an open ledger in that case and rows the moment there are
 * rows; nothing else needs changing.
 *
 * To add an entry, append to the array below. Required shape:
 *   date     the date the claim was MADE, not the date it resolved
 *   claim    the claim itself, 12 words or fewer
 *   outcome  the honest one: KEPT, LATE, or OPEN
 *
 * Once entries exist, at least one must eventually be LATE. A ledger with no
 * failures is a brochure, and this section is the only thing on the page that
 * can be checked, so it is the only thing worth being strict about.
 *
 * Never add a claim here that was not actually made on the date given. The
 * whole page is a bet on this file being true.
 */

export type Outcome = 'KEPT' | 'LATE' | 'OPEN'

export type Entry = {
  /** ISO date the claim was made. Rendered as YYYY.MM.DD. */
  date: string
  claim: string
  outcome: Outcome
}

export const record: readonly Entry[] = []

/** Renders `2026-07-28` as `2026.07.28` without pulling in a date library. */
export function formatDate(iso: string): string {
  return iso.replaceAll('-', '.')
}

/**
 * `<time datetime>` must hold a valid date or it is worse than no attribute at
 * all — a machine reads it and believes it. Entries get typed in by hand, so
 * this guards against a transposed digit shipping as structured data.
 */
export function isRealDate(iso: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN(Date.parse(iso))
}
