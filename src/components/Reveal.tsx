import styles from './reveal.module.css'

/**
 * The one motion primitive, and it is not a hook.
 *
 * The brief allows a ~40-line `useInView` as the only permitted JS motion
 * primitive, "only if the native scroll-timeline path isn't viable". It is
 * viable, so there is no hook and no client component: this is a server
 * component that attaches a `view()` scroll timeline in CSS. It costs zero
 * bytes of JavaScript.
 *
 * Where the timeline is unsupported, the `@supports` block never applies and
 * the content is simply present and legible — the same place reduced motion
 * lands. Nothing on this page is only readable because it moved.
 */
export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={[styles.reveal, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
}
