export type Link = {
  label: string
  href: string
  /** Set on outbound links to other hosts. */
  external: boolean
}

/**
 * The complete link set. Two links, and no third.
 *
 * The first one is the entire identity reveal — understated on purpose. It does
 * not say "portfolio" and it does not say "my other site". It says what it
 * says, and anyone who follows it works the rest out for themselves.
 *
 * §3 of the brief specifies a third link, an email address. The owner removed
 * it: no contact route on this page. That is a coherent choice rather than an
 * omission — a page whose argument is sole accountability does not also need an
 * inbox, and the outbound link already leads somewhere reachable.
 */
export const links: readonly Link[] = [
  {
    label: 'the work has a name of its own →',
    href: 'https://www.touseefzahid.com',
    external: true,
  },
  {
    label: '@onemanprophecy',
    href: 'https://www.instagram.com/onemanprophecy/',
    external: true,
  },
]
