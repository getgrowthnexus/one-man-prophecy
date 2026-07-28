export type Term = {
  numeral: string
  term: string
  reading: string
}

export const pronunciation = '/wʌn mæn ˈprɒfəsi/ — noun'

export const terms: readonly Term[] = [
  {
    numeral: 'i',
    term: 'one man',
    reading:
      'No committee approved this. No crowd validated it. Every decision carries one signature, including the wrong ones.',
  },
  {
    numeral: 'ii',
    term: 'prophecy',
    reading:
      'Not a prediction. A claim about the future that obligates whoever made it.',
  },
  {
    numeral: 'iii',
    term: 'onemanprophecy',
    reading:
      'The arrangement itself: the one who says it is the one who has to build it. There is no second party to blame.',
  },
]
