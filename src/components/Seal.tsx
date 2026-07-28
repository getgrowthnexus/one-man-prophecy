import { Mark } from '@/components/Mark'
import { Rule } from '@/components/Rule'
import { SITE_HANDLE } from '@/content/site'
import styles from './seal.module.css'

/**
 * The footer, which is a seal and not a sitemap. One hairline, the eclipse, one
 * mono line. No copyright block, no navigation, no "built with".
 */
export function Seal() {
  return (
    <footer className={styles.seal}>
      <Rule bleed />
      <div className={styles.row}>
        <Mark size={22} />
        <p className={styles.line}>
          {/*
            Lowercase in the DOM. The CSS uppercases it, but a screen reader and
            a scraper both read the source, and the handle is lowercase
            everywhere else on the page.
          */}
          {`${SITE_HANDLE} `}
          <span className={styles.dot} aria-hidden="true">
            ·
          </span>
          {' Ongoing '}
          <span className={styles.dot} aria-hidden="true">
            ·
          </span>
          {' MMXXVI'}
        </p>
      </div>
    </footer>
  )
}
