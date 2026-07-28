import { Rule } from '@/components/Rule'
import styles from './opening.module.css'

/**
 * I — THE OPENING
 * Mechanic: dawn. Full viewport, void, the wordmark edge to edge on two lines.
 * The bloom rises from the layout behind it while the letters resolve out of
 * the ground by opacity alone, staggered by 140ms. Zero JS.
 */
export function Opening() {
  return (
    <section className={styles.opening} aria-labelledby="opening-title">
      <p className={styles.index}>
        <span className={styles.numeral}>{'I '}</span>
        <span className={styles.dash} aria-hidden="true">
          —
        </span>
        <span>The Opening</span>
      </p>

      {/*
        The trailing space in "One Man " is deliberate. Without it the accessible
        name of the heading is "One ManProphecy" in engines that do not insert a
        separator between blockified children. A trailing space at the end of a
        line hangs and is not measured, so it costs nothing visually.
      */}
      <h1 id="opening-title" className={styles.wordmark}>
        <span className={styles.one}>{'One Man '}</span>
        <span className={styles.two}>Prophecy</span>
      </h1>

      <div className={styles.foot}>
        <Rule bleed />
        {/*
          The separators are decoration and are hidden, so the spaces around them
          have to be real text or the row is announced as one run-on word.
        */}
        <p className={styles.terms}>
          {'Sole witness '}
          <span className={styles.dot} aria-hidden="true">
            ·
          </span>
          {' No committee '}
          <span className={styles.dot} aria-hidden="true">
            ·
          </span>
          {' Ongoing'}
        </p>
      </div>

      {/* The scroll cue. A hairline that grows and recedes, slowly. */}
      <div className={styles.cue} aria-hidden="true">
        <span className={styles.cueLine} />
      </div>
    </section>
  )
}
