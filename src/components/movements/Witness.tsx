import { Index } from '@/components/Index'
import { Reveal } from '@/components/Reveal'
import { links } from '@/content/links'
import { witness } from '@/content/witness'
import styles from './witness.module.css'

/** A trailing arrow in a label is drawn as its own ember glyph, not as text. */
function split(label: string): { text: string; arrow: string } {
  return label.endsWith(' →')
    ? { text: label.slice(0, -2), arrow: '→' }
    : { text: label, arrow: '↗' }
}

/**
 * VI — THE WITNESS
 * The closing paragraph in the content column and, beside it, the two links as
 * ruled rows — the only way off the page.
 *
 * The first link is the entire identity of the site. It is deliberately the
 * plainest thing on the page: no label, no explanation, no "portfolio".
 */
export function Witness() {
  return (
    <section id="witness" className={`page ${styles.witness}`} aria-labelledby="witness-index">
      <div className={`grid ${styles.inner}`}>
        <div className="margin">
          <Index numeral="VI" label="The Witness" id="witness-index" />
        </div>

        <Reveal className={styles.prose}>
          <p className={styles.paragraph}>{witness.join(' ')}</p>
        </Reveal>

        <ul className={styles.links}>
          {links.map((link) => {
            const { text, arrow } = split(link.label)
            return (
              <li key={link.href}>
                <a
                  className={styles.link}
                  href={link.href}
                  {...(link.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <span>{text}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    {arrow}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
