import type { Metadata } from 'next'
import { Mark } from '@/components/Mark'
import styles from './not-found.module.css'

export const metadata: Metadata = {
  title: 'Not here',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main id="main" className={`${styles.page} above`}>
      <Mark size={26} />
      <p className={styles.code}>404</p>
      <p className={styles.line}>There is one page. This is not it.</p>
      <a className={styles.back} href="/">
        <span>the page →</span>
        <span className={styles.underline} aria-hidden="true" />
      </a>
    </main>
  )
}
