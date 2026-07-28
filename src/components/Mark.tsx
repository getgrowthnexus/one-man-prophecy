import styles from './mark.module.css'

/**
 * The eclipse. A circle crossed edge to edge by a single hairline that runs
 * past it on both sides — a sun struck out, a horizon through a disc, a sealed
 * circle. It reads as all three, and it is the only decorative element on the
 * site. Also the sole circle: `border-radius` does not exist in this codebase.
 *
 * `vectorEffect="non-scaling-stroke"` keeps the stroke at one device pixel no
 * matter what size the mark is drawn at, so the seal at 15px and the seal at
 * 96px are the same weight of line.
 */
export function Mark({ size = 24 }: { size?: number }) {
  return (
    <svg
      className={styles.mark}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="12"
        cy="12"
        r="7.25"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0.75 12H23.25"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
