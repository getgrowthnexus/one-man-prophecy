import { Index } from '@/components/Index'
import { formatDate, isRealDate, record } from '@/content/record'
import styles from './record.module.css'

/**
 * IV — THE RECORD
 * Mechanic: the rule that draws itself. Full-bleed hairline-separated rows, each
 * a three-part grid — date, claim, outcome. As a row enters, its hairline draws
 * from left to right and the copy lifts into place. The stagger is not a
 * delay; it falls out of the rows entering the viewport at different moments,
 * which is what a scroll timeline gives you for free.
 *
 * Prophecy without receipts is noise. The outcome column is the whole point,
 * and it tells the truth or the section is worthless.
 *
 * With no entries the section keeps its mechanic and states the terms of the
 * ledger instead. An open ledger is an honest thing for a page to show on the
 * day it goes up; a fabricated one would not be.
 */
export function Record() {
  return (
    <section className={styles.record} aria-labelledby="record-index">
      <div className={styles.head}>
        <Index numeral="IV" label="The Record" id="record-index" />
      </div>

      {record.length === 0 ? (
        <div className={styles.open}>
          <span className={styles.line} aria-hidden="true" />
          <p className={styles.openLine}>
            Nothing is entered yet. The first claim goes in dated, and it stays
            there whatever it turns out to be — KEPT, LATE, or OPEN.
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
    </section>
  )
}
