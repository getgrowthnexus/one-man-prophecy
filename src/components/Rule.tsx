import styles from './rule.module.css'

/**
 * A hairline. These do all the structural work on this page — there is no
 * box-shadow, no border-radius and no card anywhere in the build, so the rules
 * are the only thing separating one thing from another.
 */
export function Rule({
  bleed = false,
  inverted = false,
}: {
  /** Runs the full width of the viewport, ignoring the page gutter. */
  bleed?: boolean
  inverted?: boolean
}) {
  return (
    <hr
      className={[
        styles.rule,
        bleed ? styles.bleed : '',
        inverted ? styles.inverted : '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}
