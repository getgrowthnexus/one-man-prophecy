import { Index } from '@/components/Index'
import { THESIS } from '@/content/site'
import styles from './claim.module.css'

const WORDS = THESIS.split(' ')

/**
 * II — THE CLAIM
 * Mechanic: illumination. The thesis is set word by word and each word is
 * raised to full light as it crosses the viewport centre, scroll-linked, then
 * dimmed again on the way back up.
 *
 * Two things make this work without a single byte of JavaScript:
 *
 * 1. The section names a `view-timeline`, and every word reads from it. A word
 *    is only a few pixels tall, so its own `view()` timeline would resolve in
 *    almost no scroll distance; borrowing the section's spreads the sweep over
 *    the full two-viewport pass and lets the words be staggered against each
 *    other by shifting their ranges (see claim.module.css).
 *
 * 2. The words are white the whole time and only their opacity moves. The brief
 *    permits transform and opacity and nothing else, so lifting ash to light by
 *    animating `color` was not available — but white at 40% over void resolves
 *    to #696969, which is the ash the unlit state wants, and it clears AA as
 *    large text at 3.7:1. One text node, no duplicated markup for screen
 *    readers, no banned property.
 */
export function Claim() {
  return (
    <section
      className={styles.claim}
      aria-labelledby="claim-index"
      data-thesis="true"
    >
      <div className={styles.head}>
        <Index numeral="II" label="The Claim" id="claim-index" />
      </div>

      <p className={styles.line}>
        {WORDS.map((word, i) => (
          <span key={`${word}-${i}`} className={styles.word}>
            {word}
            {i < WORDS.length - 1 ? ' ' : ''}
          </span>
        ))}
      </p>
    </section>
  )
}
