export type ContentsEntry = {
  numeral: string
  label: string
  href: string
}

/**
 * The contents list in the opening. A book's contents, not a site nav: every
 * entry is an anchor to a section further down this same page.
 */
export const contents: readonly ContentsEntry[] = [
  { numeral: 'II', label: 'The Claim', href: '#claim' },
  { numeral: 'III', label: 'The Terms', href: '#terms' },
  { numeral: 'IV', label: 'The Record', href: '#record' },
  { numeral: 'V', label: 'The Discipline', href: '#discipline' },
  { numeral: 'VI', label: 'The Witness', href: '#witness' },
]
