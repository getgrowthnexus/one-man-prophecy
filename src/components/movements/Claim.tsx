import { Index } from '@/components/Index'
import { THESIS } from '@/content/site'
import styles from './claim.module.css'

const WORDS = THESIS.split(' ')
/** "come true." — the last two words are the obligation, and they carry the ember. */
const EMBER_FROM = WORDS.length - 2

/**
 * II — THE CLAIM
 * The thesis, alone in the content column, in light italic. Each word is
 * raised to full strength as the section crosses the viewport, scroll-linked,
 * and dimmed again on the way back up.
 *
 * Zero JavaScript: the section publishes a `view-timeline` and every word
 * animates against it (a word's own box is too short to spread the sweep), and
 * only opacity moves — the words are their final colour throughout.
 */
export function Claim() {
  return (
    <section
      id="claim"
      className={`page ${styles.claim}`}
      aria-labelledby="claim-index"
      data-thesis="true"
    >
      <div className={`grid ${styles.inner}`}>
        <div className="margin">
          <Index numeral="II" label="The Claim" id="claim-index" />
        </div>

        <p className={`content ${styles.line}`}>
          {WORDS.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className={`${styles.word} ${i >= EMBER_FROM ? styles.ember : ''}`}
            >
              {word}
              {i < WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
