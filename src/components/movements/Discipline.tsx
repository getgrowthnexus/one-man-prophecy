import { Index } from '@/components/Index'
import { laws } from '@/content/discipline'
import styles from './discipline.module.css'

/**
 * V — THE DISCIPLINE
 * Mechanic: inversion. The only light block on the site. Ground flips to bone,
 * type to void, full bleed, sharp edges, no transition ramp — the flip is
 * abrupt on purpose and it should land like a page turn.
 *
 * The section raises itself above the fixed vignette (see --z-invert) so the
 * bone ground is not dirtied at its corners. The grain sits above it and keeps
 * running across the join, which is the only thing tying the two grounds
 * together.
 */
export function Discipline() {
  return (
    <section className={styles.discipline} aria-labelledby="discipline-index">
      <div className={styles.inner}>
        <Index numeral="V" label="The Discipline" id="discipline-index" inverted />

        <ol className={styles.laws}>
          {laws.map((law) => (
            <li key={law.numeral} className={styles.law}>
              <span className={styles.numeral}>{`${law.numeral}. `}</span>
              <span className={styles.text}>{law.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
