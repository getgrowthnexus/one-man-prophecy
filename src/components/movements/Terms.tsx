import { Index } from '@/components/Index'
import { pronunciation, terms } from '@/content/terms'
import styles from './terms.module.css'

/**
 * III — THE TERMS
 * Mechanic: the colophon. Asymmetric two columns — the word itself sits sticky
 * on the left while its three readings scroll past on the right, so the term
 * is still under your eye while you read what it costs.
 *
 * Marked up as a real <dl>: these are definitions, and a screen reader should
 * be told so rather than handed three anonymous paragraphs.
 */
export function Terms() {
  return (
    <section className={styles.terms} aria-labelledby="terms-index">
      <div className={styles.sticky}>
        <Index numeral="III" label="The Terms" id="terms-index" />
        <p className={styles.word}>onemanprophecy</p>
        <p className={styles.pronunciation}>{pronunciation}</p>
      </div>

      <dl className={styles.readings}>
        {terms.map((entry) => (
          <div key={entry.numeral} className={styles.entry}>
            <dt className={styles.term}>
              <span className={styles.numeral}>{`${entry.numeral}. `}</span>
              <span className={styles.termName}>{entry.term}</span>
            </dt>
            <dd className={styles.reading}>{entry.reading}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
