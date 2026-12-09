import { Index } from '@/components/Index'
import { laws } from '@/content/discipline'
import styles from './discipline.module.css'

/**
 * V — THE DISCIPLINE
 * The one inversion: full bleed, the ground flips to stone and the type to
 * night, with no ramp — the flip is abrupt on purpose and lands like a page
 * turn. Inside, the same margin grid as every other section, so the laws line
 * up with everything above them.
 *
 * The section raises itself above the fixed vignette (see --z-invert) so the
 * stone ground is not dirtied at its corners.
 */
export function Discipline() {
  return (
    <section id="discipline" className={styles.discipline} aria-labelledby="discipline-index">
      <div className={`page grid ${styles.inner}`}>
        <div className="margin">
          <Index numeral="V" label="The Discipline" id="discipline-index" inverted />
        </div>

        <ol className={`content ${styles.laws}`}>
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
