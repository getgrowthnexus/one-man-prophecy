import { Index } from '@/components/Index'
import { formatDate, isRealDate, record } from '@/content/record'
import styles from './record.module.css'

/**
 * IV — THE RECORD
 * A framed ledger: a header row — date, claim, outcome — and the entries under
 * it. As each entry enters, its hairline draws from left to right and the copy
 * lifts into place.
 *
 * Prophecy without receipts is noise. The outcome column is the whole point,
 * and it tells the truth or the section is worthless.
 *
 * With no entries the ledger keeps its frame and states its terms instead. An
 * open ledger is an honest thing for a page to show on the day it goes up; a
 * fabricated one would not be.
 */
export function Record() {
  return (
    <section id="record" className={`page ${styles.record}`} aria-labelledby="record-index">
      <div className={`grid ${styles.inner}`}>
        <div className="margin">
          <Index numeral="IV" label="The Record" id="record-index" />
        </div>

        <div className={`content ${styles.panel}`}>
          {/* Column names for sighted readers; each cell is self-evident to a screen reader. */}
          <div className={styles.columns} aria-hidden="true">
            <span>Date</span>
            <span>Claim</span>
            <span className={styles.right}>Outcome</span>
          </div>

          {record.length === 0 ? (
            <div className={styles.open}>
              <span className={styles.line} aria-hidden="true" />
              <p className={styles.openLine}>
                Nothing is entered yet. The first claim goes in dated, and it
                stays there whatever it turns out to be — KEPT, LATE, or OPEN.
              </p>
            </div>
          ) : (
            <ol className={styles.rows}>
              {record.map((entry, i) => (
                <li key={`${entry.date}-${i}`} className={styles.row}>
                  <span className={styles.line} aria-hidden="true" />
                  <time
                    className={styles.date}
                    {...(isRealDate(entry.date) ? { dateTime: entry.date } : {})}
                  >
                    {formatDate(entry.date)}
                  </time>
                  <p className={styles.claim}>{entry.claim}</p>
                  <span className={styles.outcome}>{entry.outcome}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
