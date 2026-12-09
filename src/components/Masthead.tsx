import { Mark } from '@/components/Mark'
import { SITE_HANDLE } from '@/content/site'
import styles from './masthead.module.css'

/**
 * The masthead. Not a nav bar: the eclipse and the handle on one side, the
 * standing date line on the other. It names the page the way a book's running
 * head does, and it is the only thing above the opening.
 */
export function Masthead() {
  return (
    <header className={styles.masthead}>
      <div className="page">
        <div className={styles.bar}>
          <p className={styles.sign}>
            <Mark size={22} />
            <span className={styles.handle}>{SITE_HANDLE}</span>
          </p>
          <p className={styles.meta}>
            {/* On the narrowest phones only the year stays, as in the phone mockup. */}
            <span className={styles.long}>
              {'Ongoing '}
              <span className={styles.dot} aria-hidden="true">
                ·
              </span>{' '}
            </span>
            MMXXVI
          </p>
        </div>
      </div>
    </header>
  )
}
