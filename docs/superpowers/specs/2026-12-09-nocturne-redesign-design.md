# Nocturne — visual redesign of onemanprophecy.com

**Status:** approved by the owner, 2026-12-09 ("yes go" on the refined B board).
**Reference mockups:** the design canvas *onemanprophecy — redesign*, page "B — refined"
(`B2-Nocturne` desktop, `B2-Phone`).

## Intent

The owner is happy with the content and the clean, quiet register of the current
site. What they want changed is the **look and the organisation**: layout,
colour, type. The current page (void black, bone, brass, Fraunces + IBM Plex,
six movements each with its own layout mechanic) is replaced by **Nocturne**:
midnight blue, warm stone type, one ember accent, a book serif, and one
consistent grid.

## Goals

- Same words, word for word. Every string in `src/content/*.ts` and every
  literal in the components stays as it is.
- A page that reads as *organised*: every section built on one grid — a margin
  column (big italic ember numeral + label) and a content column.
- New palette and type, declared once (`@theme` + `src/lib/tokens.ts`).
- Works from 320px to wide desktop; on phones the margin collapses to a
  numeral-and-label row above the content.

## Non-goals

- No copy changes, no new sections, no second route.
- No new runtime dependency. Still `next`, `react`, `react-dom`.
- No client JavaScript. Every component stays a server component.

## Anti-goals (would be a failure even if it "works")

- Anything that names the owner, anywhere.
- A busier page: decoration beyond the eclipse mark, gradients beyond the
  single bloom, shadows, rounded corners.
- Motion that only works with JS, or content that is unreadable with motion off.

## Constraints kept from the existing build

Strict CSP and security headers (`next.config.ts`), static prerender, one
token source, zero `border-radius` and `box-shadow`, CSS-only motion on
`transform`/`opacity`, `prefers-reduced-motion` honoured, one `<h1>`, real
`<a>` elements, visible focus, AA contrast, touch targets ≥ 44px, the canonical
`www` host.

## Approaches considered

1. **A — Broadsheet:** cool paper, black ink, one red; condensed grotesque;
   newspaper grid. Rejected by the owner.
2. **B — Nocturne:** midnight blue, stone, ember; Newsreader + Inter. First as
   a left/right zig-zag, then **refined to one consistent margin grid with a
   contents list**. **Chosen.**
3. **C — Monument:** stone grey, charcoal, cobalt; Bodoni capitals; centred
   with a vertical spine. Rejected by the owner.

## The design

### Tokens

| Token | Value | Use |
|---|---|---|
| `night` | `#0e1424` | the ground |
| `night-2` | `#131b30` | raised panel (the record) |
| `rule` | `#26304a` | hairlines on night |
| `stone` | `#e6e1d3` | primary type; ground of the light block |
| `stone-dim` | `#c9c5b8` | secondary prose (readings) |
| `mist` | `#9aa0b4` | labels, metadata |
| `ember` | `#f0a070` | the one accent: numerals, *Prophecy*, "come true.", the mark, arrows, focus ring |
| `ember-deep` | `#b5562a` | ember on the stone block |
| `ink-dim` | `#4a5270` | labels on the stone block |
| `rule-light` | `#c4bfb1` | hairlines on the stone block |

All type pairs measured ≥ 4.5:1 where text is small (mist on night ≈ 7:1;
ember on night ≈ 8:1; ember-deep on stone ≈ 4.6:1; ink-dim on stone ≈ 6.3:1).

Type: **Newsreader** (variable, `opsz` + `wght`, roman + italic) for display and
the wordmark; **Inter** for body and labels. Labels: Inter 500, 12px, uppercase,
0.18em tracking. Both via `next/font/google`, `latin`, `display: swap`.

### Structure (top to bottom)

- **Header** (new, a `<header>`): the eclipse + italic *onemanprophecy* left;
  "Ongoing · MMXXVI" right; hairline below.
- **I — The Opening:** label; the wordmark *One Man* / ***Prophecy*** (italic,
  ember) in light Newsreader at hero size; a hairline; then a two-part row —
  the three words (Sole witness / No committee / Ongoing) stacked on the left,
  and a **contents list** (II–VI, in-page anchor links) in two columns on the
  right. The contents list is a deliberate change: the brief said "no nav"; the
  owner approved this as a book's contents, not a site nav.
- **II–IV, VI:** each section is the 12-column grid — margin cols 1–3, content
  cols 4–12, a hairline on top.
  - **II The Claim:** the thesis in light italic, max ~17ch; "come true." in ember.
  - **III The Terms:** headword + pronunciation, then the three readings in
    three columns (one column on narrow screens), each with an ember italic
    numeral and a hairline above.
  - **IV The Record:** a framed `night-2` panel with a Date / Claim / Outcome
    header row; the empty state is the existing sentence in italic serif. Rows,
    when there are entries, use the same three columns.
  - **VI The Witness:** the paragraph in cols 4–9; the two links in cols 10–12
    as full-width rows with a hairline and an ember arrow.
- **V The Discipline:** full-bleed stone block (the one inversion, abrupt), the
  same margin grid inside; the five laws as rows with an italic ember-deep numeral.
- **Footer (seal):** hairline, eclipse, "Onemanprophecy · Ongoing · MMXXVI".

### Texture and motion

- Keep the static grain (lower opacity on blue) and the single bloom, now a
  faint cool-white; drop the vignette's strength to suit the lighter ground.
- Opening: the wordmark fades in on load (existing `emerge`), the rest follows.
- Claim: the word-by-word scroll illumination stays (opacity on stone type);
  "come true." ends in ember.
- Terms: the sticky column is removed (it does not fit the grid); the
  readings use the existing `Reveal` fade-in.
- Record: the hairline still draws itself; the copy lifts.
- Discipline: the abrupt flip stays.
- Links: colour to ember on hover, the underline-draw becomes the arrow nudge
  (transform only).
- Reduced motion: unchanged global rule.

### Also changes

- `src/app/icon.svg`, `scripts/make-icons.mjs` (+ regenerated `favicon.ico`,
  `apple-icon.png`), `opengraph-image.tsx` (night ground, ember mark,
  Newsreader TTF in `assets/`), `layout.tsx` `themeColor`, `not-found`.
- `ONEMANPROPHECY-COM.md` §2 and §5–§6: updated so the brief describes Nocturne,
  otherwise a later session would "correct" the site back.

## Left to the builder

Exact `clamp()` values, breakpoints (one at ~56rem for the grid collapse),
and per-section vertical rhythm, matched to the mockup.
