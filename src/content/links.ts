export type Link = {
  label: string
  href: string
  /** Set on outbound links to other hosts. */
  external: boolean
}

/**
 * The complete link set. Three links, and no fourth.
 *
 * The first one is the entire identity reveal — understated on purpose. It does
 * not say "portfolio" and it does not say "my other site". It says what it
 * says, and anyone who follows it works the rest out for themselves.
 *
 * TODO(owner): confirm the published address before the domain goes live. It is
 * taken from §6 of the brief and has not been verified as deliverable.
 */
export const links: readonly Link[] = [
  {
    label: 'the work has a name of its own →',
    href: 'https://touseefzahid.com',
    external: true,
  },
  {
    label: '@onemanprophecy',
    href: 'https://www.instagram.com/onemanprophecy/',
    external: true,
  },
  {
    label: 'hello@onemanprophecy.com',
    href: 'mailto:hello@onemanprophecy.com',
    external: false,
  },
]
