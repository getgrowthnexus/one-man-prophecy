import styles from './index.module.css'

/**
 * A section's name, set in the margin column: a large italic numeral over a
 * small uppercase label. It is also the section's heading — an <h2> with a real
 * id, so each <section> can be named by it and the page has a genuine outline.
 *
 * On narrow screens the margin folds away and the numeral and label sit on one
 * line above the content.
 */
export function Index({
  numeral,
  label,
  id,
  inverted = false,
}: {
  numeral: string
  label: string
  id: string
  /** True inside V — THE DISCIPLINE, where the ground is stone. */
  inverted?: boolean
}) {
  return (
    <h2 id={id} className={`${styles.index} ${inverted ? styles.inverted : ''}`}>
      {/* Trailing space so the accessible name is "II The Claim", not "IIThe Claim". */}
      <span className={styles.numeral}>{`${numeral} `}</span>
      <span className={styles.label}>{label}</span>
    </h2>
  )
}
