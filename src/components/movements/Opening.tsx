import { contents } from '@/content/contents'
import styles from './opening.module.css'

/**
 * I — THE OPENING
 * The wordmark at full size — "One Man" in stone, "Prophecy" in ember italic —
 * resolving out of the ground by opacity alone, the two lines staggered by
 * 140ms. Under a hairline: the three standing terms on one side and the page's
 * contents on the other, so the whole page is laid out before you scroll.
 */
export function Opening() {
  return (
    <section className={`page ${styles.opening}`} aria-labelledby="opening-title">
      <p className={styles.index}>
        {'I '}
        <span className={styles.dot} aria-hidden="true">
          ·
        </span>
        {' The Opening'}
      </p>

      {/*
        The trailing space in "One Man " is deliberate. Without it the accessible
        name of the heading is "One ManProphecy" in engines that do not insert a
        separator between blockified children.
      */}
      <h1 id="opening-title" className={styles.wordmark}>
        <span className={styles.one}>{'One Man '}</span>
        <span className={styles.two}>Prophecy</span>
      </h1>

      <div className={`grid ${styles.foot}`}>
        <p className={styles.terms}>
          <span>Sole witness</span> <span>No committee</span> <span>Ongoing</span>
        </p>

        <nav className={styles.contents} aria-label="Contents">
          <ol className={styles.list}>
            {contents.map((entry) => (
              <li key={entry.href}>
                <a className={styles.link} href={entry.href}>
                  <span className={styles.num}>{`${entry.numeral} `}</span>
                  <span>{entry.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
