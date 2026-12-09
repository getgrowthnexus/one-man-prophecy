import { Index } from '@/components/Index'
import { Reveal } from '@/components/Reveal'
import { pronunciation, terms } from '@/content/terms'
import styles from './terms.module.css'

/**
 * III — THE TERMS
 * A dictionary entry: the headword and its pronunciation, then its three
 * readings side by side, each under its own hairline.
 *
 * Marked up as a real <dl>: these are definitions, and a screen reader should
 * be told so rather than handed three anonymous paragraphs.
 */
export function Terms() {
  return (
    <section id="terms" className={`page ${styles.terms}`} aria-labelledby="terms-index">
      <div className={`grid ${styles.inner}`}>
        <div className="margin">
          <Index numeral="III" label="The Terms" id="terms-index" />
        </div>

        <div className="content">
          <p className={styles.head}>
            <span className={styles.word}>onemanprophecy</span>{' '}
            <span className={styles.pronunciation}>{pronunciation}</span>
          </p>

          <Reveal>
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
          </Reveal>
        </div>
      </div>
    </section>
  )
}
