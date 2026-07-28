import { Index } from '@/components/Index'
import { Reveal } from '@/components/Reveal'
import { links } from '@/content/links'
import { witness } from '@/content/witness'
import styles from './witness.module.css'

/**
 * VI — THE WITNESS
 * Mechanic: the return. Back to void, centred, narrow measure, quiet — the
 * only movement that pulls inward instead of running to the edges.
 *
 * The first link is the entire identity of the site. It is deliberately the
 * plainest thing on the page: no label, no explanation, no "portfolio". Anyone
 * who wants the name can go and find it.
 *
 * Shipped without the optional portrait. §7 says this section is stronger empty
 * than mediocre, and no image has been treated for it.
 */
export function Witness() {
  return (
    <section className={styles.witness} aria-labelledby="witness-index">
      <div className={styles.head}>
        <Index numeral="VI" label="The Witness" id="witness-index" />
      </div>

      <Reveal className={styles.body}>
        <div className={styles.prose}>
          {witness.map((line, i) => (
            <p key={i} className={styles.paragraph}>
              {line}
            </p>
          ))}
        </div>

        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <a
                className={styles.link}
                href={link.href}
                {...(link.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <span className={styles.label}>{link.label}</span>
                <span className={styles.underline} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
