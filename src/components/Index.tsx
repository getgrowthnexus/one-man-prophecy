import styles from './index.module.css'

/**
 * The roman index at the top-left of every movement. It is also the movement's
 * heading — an <h2> with a real id, so each <section> can be named by it and
 * the page has a genuine outline instead of six anonymous landmarks.
 *
 * Set in bone-dim rather than the ash the brief names: ash measures 3.58:1 on
 * void, and this renders at 12px where AA wants 4.5:1. bone-dim is 7.86:1 and
 * §5.1 already assigns it to mono metadata.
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
  /** True inside V — THE DISCIPLINE, where the ground is bone and the type is void. */
  inverted?: boolean
}) {
  return (
    <h2 id={id} className={`${styles.index} ${inverted ? styles.inverted : ''}`}>
      {/* Trailing space so the accessible name is "II The Claim", not "IIThe Claim". */}
      <span className={styles.numeral}>{`${numeral} `}</span>
      <span className={styles.dash} aria-hidden="true">
        —
      </span>
      <span>{label}</span>
    </h2>
  )
}
