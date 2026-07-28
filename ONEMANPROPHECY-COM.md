# onemanprophecy.com — Build Brief

**Owner:** the same person behind touseefzahid.com. **His name never appears on this site.**
**Domain:** onemanprophecy.com
**Repo:** new, standalone. Shares *discipline* with touseefzahid.com, shares *nothing* else — not the palette, not the fonts, not the components.
**Written:** 28 July 2026

---

## 0. Read this first (for the AI building it)

This document is the source of truth. Four rules override everything else:

1. **This Next.js is not the Next.js in your training data.** Before writing any routing, metadata, image, font, caching, or CSS-driven animation code, read the relevant guide in `node_modules/next/dist/docs/`. Heed deprecation notices. Never assume an API from memory.
2. **No name. Ever.** The owner's legal name does not appear in visible copy, in alt text, in a filename, or in JSON-LD. The site is written in the first person by an unnamed person. Section 3 explains exactly how identity is handled.
3. **This is a single page.** One route. One scroll. If you find yourself proposing a second page, you have misunderstood the brief — the whole point is that it is *one* of everything.
4. **Restraint is the aesthetic.** The subject matter (prophecy, conviction, solitude) is one bad adjective away from embarrassing. Every abstract line must be paid for by a concrete one. Section 4 is not optional.

---

## 1. What this site is

A landing page for a persona that is already live: **@onemanprophecy** — the handle the owner posts under. This is that handle's home on the open web.

It is **not** a portfolio (that's touseefzahid.com), not an agency, not a newsletter funnel, not a personal brand deck. It has no services, no packages, no testimonials, no lead capture, and no form.

It is a **statement of intent with receipts attached** — the closest print analogue is a broadsheet manifesto or a colophon page: one sheet, set beautifully, meant to be read once and remembered.

### What the name means — build to this reading

Three readings, all of which appear on the page (section 6, `III — THE TERMS`):

| Reading | Meaning |
|---|---|
| **one man** | No committee approved it. No crowd validated it. Every decision carries one signature — including the wrong ones. |
| **prophecy** | Not a prediction. A claim about the future that obligates the person who made it. |
| **onemanprophecy** | The arrangement itself: the one who says it is the one who has to build it. There is no second party to blame. |

The emotional register is **obligation, not mysticism.** Not "I foresee." — *"I said it, so now I owe it."* The page should feel like a vow that is being audited in public.

**The thesis line of the entire site** (it appears once, alone, at full viewport):

> **A prophecy with an audience of one still has to come true.**

---

## 2. Sibling, not twin — the relationship to touseefzahid.com

touseefzahid.com is **daylight**: warm paper, near-black ink, brass, editorial, calm.
onemanprophecy.com is **night**: void black, bone type, one emitted light, monolithic, still.

They are recognisably by the same hand — same typographic seriousness, same hairline rules, same mono metadata, same zero-radius rule, same slow motion — and are never mistaken for the same site.

| Dimension | touseefzahid.com | onemanprophecy.com |
|---|---|---|
| Ground | Warm paper `#f7f5f0` | Void `#050505` |
| Type | Instrument Serif + Inter Tight + JetBrains Mono | **Fraunces** + IBM Plex Sans + IBM Plex Mono |
| Index marks | `01 —` `02 —` arabic | `I —` `II —` `III —` roman |
| Accent | Brass on paper | White **as light** — plus the same brass, used only as a seal |
| Texture | Paper grain | Grain + vignette + a single low bloom |
| Structure | 4 pages, nav, footer | **1 page. No nav.** Footer is a seal, not a sitemap |
| Content | Work, career, contact | A claim, its terms, its record, its discipline |
| Density | Quiet | **Emptier.** Whitespace here is darkness, and there is more of it |

**Carry over the engineering, retype the code.** Strict CSP, real `metadata`, `sitemap.ts`, `robots.ts`, JSON-LD, one token file, `prefers-reduced-motion` from the first commit. Do not copy a single component file across.

---

## 3. Identity — how to reference the owner without naming him

This is the most delicate requirement in the brief. Get it exactly right.

**Rules:**

- Visible copy is **first person singular** — "I", "my", "me". This is deliberate: it removes the need for third-person pronouns entirely. **Never write about the owner in the third person.** If a sentence needs "he" or "they", rewrite it in the first person.
- The legal name appears **nowhere**: not in copy, headings, alt text, image filenames, `<title>`, OG tags, JSON-LD, or code comments.
- Identity is established by **one discreet outbound link**, in `VI — THE WITNESS`, labelled as understatement:

  > `the work has a name of its own →` → `https://touseefzahid.com`

  That's the whole reveal. No "portfolio", no "my other site", no explanation.
- The other two links: `@onemanprophecy` on Instagram, and the email. That is the complete link set. No LinkedIn, no X, no GitHub — this persona doesn't have a résumé.
- **JSON-LD:** a single `Person` node whose `name` is `"One Man Prophecy"`, `alternateName: "onemanprophecy"`, `url: "https://onemanprophecy.com"`, and `sameAs: ["https://www.instagram.com/onemanprophecy/", "https://touseefzahid.com"]`. The `sameAs` edge does the entity-linking work for search engines without printing the name. Plus a `WebSite` node. Nothing else.

---

## 4. Voice — the hardest part of this build

Austere. First person. Declarative. Present tense. Short sentences with hard stops. The authority comes from **specificity and consequence**, never from volume or mystique.

**The paired-line rule (non-negotiable):** every abstract or elevated line must sit next to a concrete, checkable one. Abstraction alone reads as a fortune cookie.

> ✅ "A claim without a date is a wish. Mine are dated."
> ❌ "I manifest my destiny through relentless vision."

**Banned outright** — if any of these appear, the copy is rewritten:

> manifest · destiny · empire · grind · hustle · alpha · sigma · king · chosen · warrior · "built different" · "they laughed" · "most people won't" · visionary · disrupt · unlock · level up · game-changer · "the universe" · "trust the process" · any emoji · any exclamation mark · any Bible-cosplay ("thou", "verily", "and so it was written") · any quote attributed to someone else · fake numbers · anything that sounds like a LinkedIn post

**Also banned:** self-pity, grievance, and anything addressed to doubters. The page is not arguing with anyone. It is stating terms. The confidence of a page that never mentions its critics is the entire effect.

Line length: most lines under 12 words. The page should be readable aloud without the reader running out of breath.

---

## 5. Design system

### 5.1 Palette — void, bone, light, seal

Declared **once** in `@theme` in `globals.css`, mirrored in `src/lib/tokens.ts` for TS-side use. Nothing else in the codebase declares a colour.

```
--color-void:     #050505   /* the ground. Not #000 — pure black kills the grain */
--color-void-2:   #0d0d0c   /* raised blocks, the record rows */
--color-bone:     #e8e4dc   /* primary type */
--color-bone-dim: #a5a09a   /* secondary type, mono metadata */
--color-ash:      #6a6660   /* tertiary — indices, timestamps */
--color-rule:     #23221f   /* hairlines. 1px, and they must be visible but never loud */
--color-light:    #ffffff   /* LIGHT, not a colour. Used for the thesis line, the bloom, hover states */
--color-seal:     #b4924c   /* the same brass as touseefzahid.com. Focus rings, the mark, one rule. Nothing else */
```

Rules:
- `--color-light` is used sparingly enough that it *reads* as illumination. If more than ~5% of the page is pure white, the effect is dead.
- `--color-seal` never carries body copy (contrast). Focus rings, the eclipse mark, and at most one hairline.
- `color-scheme: dark`. There is no light mode. Do not build a theme toggle.
- Contrast: bone on void is ~15:1. `--color-ash` is for large or bold-mono text only — verify every use passes AA at its rendered size.

### 5.2 Type

| Role | Face | Notes |
|---|---|---|
| Display | **Fraunces** (variable, `next/font/google`) | The voice of the page. Use the optical-size axis honestly: large sizes want low `opsz` softness. Consider a modest `WONK` for one word only — the wordmark — and nowhere else |
| Text | **IBM Plex Sans** | Body, at weight **450–500**, not 400 |
| Mono | **IBM Plex Mono** | Roman indices, timestamps, links, the seal. `uppercase`, `letter-spacing: 0.14em` |

**Dark-ground typography — read this before setting anything:**

- Light type on a dark ground optically *thins*. Body copy at 400 weight will look weak. Set body at 450–500, and **do not** use `-webkit-font-smoothing: antialiased` here — on dark backgrounds it makes text thinner and greyer. Leave the default, or test both and keep what holds up.
- Avoid high-contrast didone hairlines at small sizes; they vanish on black. Fraunces is chosen partly because its thins survive.
- Fluid scale, `clamp()` throughout:
  ```
  --text-display-xl: clamp(3.5rem, 15vw, 15rem)   /* the wordmark */
  --text-display-l:  clamp(2.25rem, 6vw, 5.5rem)  /* the thesis line */
  --text-display-m:  clamp(1.75rem, 3.5vw, 3rem)  /* section openers */
  --text-body-l:     clamp(1.125rem, 1.5vw, 1.375rem)
  --text-body:       1.0625rem   /* line-height 1.7 — more air than the daylight site */
  --text-meta:       0.75rem     /* mono, 0.14em tracking, uppercase */
  ```
- Measure: body copy caps at **58ch**. On this ground, long lines are punishing.

### 5.3 Texture & depth — no shadows, ever

Depth comes from four things and nothing else:

1. **Grain** — a fixed, full-viewport SVG `feTurbulence` overlay at ~3–4% opacity, `pointer-events: none`, `mix-blend-mode: overlay`. Static. Inline as a data URI or a tiny SVG file; it must not animate (that's a battery fire) and must not exceed ~1 KB.
2. **Vignette** — one fixed radial gradient darkening the edges. Very subtle; if you can see where it starts, it's too strong.
3. **One bloom** — a single large, very low-opacity radial gradient behind the wordmark, as if one light source is off-frame. **One per page.** Not per section.
4. **Hairlines** — 1px `--color-rule` rules do all the structural work. Full-bleed rules separate sections.

Zero `box-shadow`. Zero `border-radius` (the eclipse mark is the sole circle on the site, and it's an SVG). Zero gradients other than the vignette and the bloom.

### 5.4 The mark — an eclipse

One glyph, drawn as inline SVG, reused as favicon, OG mark, and the footer seal:

> A perfect circle, 1px stroke in `--color-seal`, with a single horizontal hairline crossing it edge to edge and extending slightly past it on both sides.

A sun crossed out; a horizon through a disc; a sealed circle. It reads as all three. 24×24 base, scales cleanly. It is the only decorative element permitted on the site.

### 5.5 Motion — slow, weighted, few

- **CSS only.** No animation library, ever. A ~40-line `useInView` hook is the only JS motion primitive permitted.
- `transform` and `opacity` only. Nothing animates `filter`, `width`, `top`, or `background`.
- Durations run **longer** than the daylight site: base `600ms`, slow `1400ms`. This page is patient. Nothing bounces, nothing springs, nothing "pops".
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` for entrances, `cubic-bezier(0.65, 0, 0.35, 1)` for anything reversible.
- **Scroll-linked work:** prefer native `animation-timeline: view()` inside an `@supports (animation-timeline: view())` block, with an `IntersectionObserver` class-toggle fallback. Check `node_modules/next/dist/docs/` and current browser support before committing; native costs zero JS, which is the point.
- `prefers-reduced-motion: reduce` is implemented **in the first commit**, not retrofitted: all entrances become instant-visible, all scroll-linked reveals resolve to their final state. The page must be completely readable and complete with motion off.
- No parallax. No custom cursor. No scroll hijacking. No smooth-scroll library. Those are the tells of a template.

### 5.6 Interaction

Almost nothing is interactive — that's deliberate. The interactive set is: three links, one email, and the scroll cue.

Links: bone → `--color-light` on hover, with a 1px underline that **draws from the left over 400ms**. Focus-visible is a 2px `--color-seal` outline at 3px offset, never removed. Touch targets ≥ 44px.

---

## 6. The page — six movements

One route, one scroll. Every movement has its own layout mechanic; **no two may share one.** Roman index + label in mono at the top-left of each, in `--color-ash`.

### `I — THE OPENING`
Full viewport, void. The wordmark set edge to edge on two lines: **ONE MAN** / **PROPHECY**, display-xl, uppercase, tight tracking, `PROPHECY` deliberately larger so it nearly touches both margins.

**Mechanic — dawn.** The page loads black. Over ~1.4s the single off-frame bloom rises behind the wordmark and the letters resolve from `--color-void-2` to `--color-bone` via opacity only (no blur — blur is expensive and looks like a template). The two lines stagger by 140ms. Below: a full-bleed rule, then one mono row:

> `SOLE WITNESS · NO COMMITTEE · ONGOING`

Bottom-centre: a 1px vertical rule that grows and recedes on a slow loop as the scroll cue. Server component, zero JS.

### `II — THE CLAIM`
Full viewport, nothing else on screen. The thesis line, display-l, centred, max 20ch measure:

> **A prophecy with an audience of one still has to come true.**

**Mechanic — illumination.** The sentence is set word by word in `--color-ash` and each word lifts to `--color-light` as it crosses the viewport centre, scroll-linked. When the section is fully in view the whole line is lit. Scrolling back dims it again. This is the single most memorable moment on the page — build it first after the scaffold, and if it isn't beautiful, keep working on it.

### `III — THE TERMS`
The dictionary/colophon movement. Asymmetric two-column: the term sits **sticky** on the left while its three readings scroll past on the right.

Left: `onemanprophecy` set in display-m, lowercase, with a mono pronunciation-style line under it (`/wʌn mæn ˈprɒfəsi/ — noun`).
Right: the three readings from section 1, each as a numbered entry — a mono roman numeral, the term in bold, then 1–2 sentences. Hairline rule between entries.

Copy (editable, but this is the register):

> **i. one man** — No committee approved this. No crowd validated it. Every decision carries one signature, including the wrong ones.
> **ii. prophecy** — Not a prediction. A claim about the future that obligates whoever made it.
> **iii. onemanprophecy** — The arrangement itself: the one who says it is the one who has to build it. There is no second party to blame.

### `IV — THE RECORD`
Prophecy without receipts is noise. A ledger of claims and what happened to them.

**Mechanic — the rule that draws itself.** Rows are full-bleed, hairline-separated. Each row is a three-part grid: `mono date · the claim (text) · outcome (mono, right-aligned)`. As a row enters view, its hairline draws from left to right over 900ms and the row's copy lifts 12px into place. Rows stagger by 80ms. On hover, the row's background lifts to `--color-void-2` and the outcome shifts to `--color-light`.

Outcomes are one of exactly three mono words: `KEPT` · `LATE` · `OPEN`. **At least one entry must be `LATE`.** A ledger with no failures is a brochure, and the whole page collapses if this section isn't honest.

> **TODO(owner):** 5–8 real entries. Ask for them before building this section. Required shape per entry: the date the claim was made, the claim in ≤ 12 words, and the honest outcome. Until they arrive, use clearly-labelled placeholder rows — do not invent plausible-sounding fake ones, they will end up shipped.

### `V — THE DISCIPLINE`
**Mechanic — inversion.** The only light block on the site: ground flips to `--color-bone`, type to `--color-void`. Full-bleed, sharp edges, no transition ramp — the flip is abrupt on purpose, and it lands like a page turn. Grain stays; vignette is suppressed here.

Five laws, each a single line, mono roman numeral + display-m text, generously spaced, hairline between each:

> **I.** Say it before it is safe to say.
> **II.** Date it. A claim without a date is a wish.
> **III.** Ship the smallest thing that proves it.
> **IV.** Keep the receipts, including the ones that embarrass you.
> **V.** Outlast the people who were certain.

### `VI — THE WITNESS`
Return to void. Centred, narrow measure, quiet. The closing paragraph — three or four short first-person sentences, no name, no pronouns for the owner. Register:

> One person writes this. One person is accountable for it. Nothing here was approved by anyone, which is the risk and also the point. If a claim on this page goes unkept, the fault has exactly one address.

Then the link set, as mono rows with the hover treatment from 5.6:

| Label | Target |
|---|---|
| `the work has a name of its own →` | `https://touseefzahid.com` |
| `@onemanprophecy` | `https://www.instagram.com/onemanprophecy/` |
| `hello@onemanprophecy.com` | `mailto:` — **TODO(owner): confirm the address before shipping** |

**Optional image (see section 7):** a single heavily-treated portrait, low-key, cropped so it's a presence rather than a headshot — set behind or beside the paragraph at very low luminance. It must never look like an "About me" photo. If in doubt, ship without it; this section is stronger empty than mediocre.

### Footer — the seal
Not a sitemap. One hairline, then a single centred row: the eclipse mark, and one mono line:

> `ONEMANPROPHECY · ONGOING · MMXXVI`

Nothing else. No copyright block, no nav, no "built with".

---

## 7. Assets

**Reuse is expected.** The touseefzahid.com repo has usable raw material in `assets/` and `public/img/` — `portrait.jpg`, `offclock-1.jpg`, `offclock-2.jpg`, `home-band.jpg`, `career-band.jpg`. Any of them may be pulled across, but **only through the treatment below.** An untreated image will destroy the page instantly.

**The treatment (apply once, bake into the file — do not do this in CSS `filter`, it costs paint):**

1. Desaturate fully.
2. Crush the blacks — the darkest 20% of the histogram collapses to `--color-void`, so the image bleeds into the ground with no visible edge.
3. Cap the highlights at ~65% luminance. Nothing in an image may be brighter than the thesis line.
4. Raise contrast in the midtones; the result should read as one or two shapes, not as detail.
5. Export AVIF + WebP, serve via `next/image` with explicit `sizes` and dimensions. `priority` on nothing (there is no above-fold image).

If the treated image still reads as a photograph rather than as a shape in the dark, it is wrong for this page.

**Owner must provide:** the record entries (§6 `IV`), the email address to publish, and confirmation of whether the portrait appears at all.

---

## 8. Stack & budget

| Layer | Choice |
|---|---|
| Framework | **Next.js 16.2.9**, App Router, `src/app`. Read `node_modules/next/dist/docs/` before using any API |
| Runtime | React 19.2.4, Node 22.x |
| Language | TypeScript `strict`, alias `@/* → ./src/*` |
| Styling | **Tailwind v4** CSS-first `@theme` for rhythm/layout + **CSS Modules** per movement for bespoke mechanics. No inline `style={{}}` token objects |
| Content | Typed TS in `src/content/*.ts`. No CMS, no database |
| Motion | Hand-rolled CSS + one `useInView` hook |
| Fonts | `next/font/google`, subset `latin`, `display: "swap"` |
| Icons | One inline SVG (the mark). No icon library |
| Forms | **None.** No Resend, no Turnstile, no Zod, no server actions |
| Analytics | **None.** No GA, no Clarity, no cookie banner |
| Deploy | Vercel |

**Dependency budget: `next`, `react`, `react-dom`. That is the entire runtime dependency list.** Any addition must be argued for in writing first.

**JS budget — be honest about this.** On Next 16.2.9 / React 19 the framework baseline is roughly **165 KB gzipped** for a first load; that floor is not reachable-below, and chasing a "< 90 KB total" number will only produce a wrecked build. The real target is:

> **framework floor + under 10 KB gzipped of app code.** Build with `next build --webpack` (set it in the `build` script), report first-load JS after every movement, and if a movement blows the delta, propose the cheaper version rather than shipping it quietly.

Almost everything here is a server component. Client components should be needed for at most two movements (`II — THE CLAIM` and `IV — THE RECORD`), and only if the native scroll-timeline path isn't viable.

| Metric | Target |
|---|---|
| LCP (mobile, 4G) | < 1.5s |
| CLS | < 0.01 |
| Lighthouse | 100 / 100 / 100 / 100 mobile |
| Third-party requests | 0 |

**Also non-negotiable:** semantic landmarks, exactly one `<h1>`, real `<a>` elements, visible focus everywhere, AA contrast verified at rendered sizes, `prefers-reduced-motion` from commit one, and a strict CSP in `next.config.ts` (no `unsafe-eval`; `unsafe-inline` only where Next hydration genuinely requires it) plus `Referrer-Policy`, `X-Content-Type-Options`, `Permissions-Policy`, HSTS.

**Deploy pitfall, learned the hard way on the sibling site:** pick **one** canonical host (apex or `www`) and make `metadataBase`, `sitemap.ts`, JSON-LD `url`, and the Vercel domain redirect all agree with it. Redirecting apex→www while something else redirects www→apex produces an infinite loop that only shows up in production.

---

## 9. File layout

```
src/
  app/
    layout.tsx          fonts, <html lang>, grain + vignette overlays, skip link
    page.tsx            the single route — server component, owns metadata + JSON-LD
    globals.css         @theme tokens, base, the one keyframe set
    sitemap.ts  robots.ts  opengraph-image.tsx  not-found.tsx  icon.svg
  components/
    Mark.tsx            the eclipse, inline SVG
    Rule.tsx  Index.tsx  Reveal.tsx  Seal.tsx
    movements/
      Opening.tsx  Claim.tsx  Terms.tsx  Record.tsx  Discipline.tsx  Witness.tsx
      *.module.css      bespoke mechanics live beside their movement
  content/
    terms.ts  record.ts  discipline.ts  witness.ts  links.ts
  lib/
    tokens.ts           THE single token source. Nothing else declares a colour
    useInView.ts
```

One token file. If a second colour object ever appears, delete it and import.

---

## 10. Build order

1. Scaffold, fonts, tokens, `globals.css`, grain, vignette, bloom, CSP, reduced-motion base. **Stop. Show a black page with the wordmark unstyled.** The ground, the type scale and the grain get approved before any movement is built.
2. `I — THE OPENING` alone. Approve.
3. `II — THE CLAIM` — the hardest and most important mechanic. Build it second so there is time to get it right.
4. `III` → `VI` in order, one at a time.
5. Metadata, JSON-LD, sitemap, robots, OG image, favicon from the mark.
6. Audit: Lighthouse mobile, reduced-motion, keyboard-only, 320px wide, and a read-aloud pass on every line of copy.

**Show work movement by movement.** Never build the whole page and then reveal it.

---

## 11. The prompt to give Claude Code

Save this file at the root of the new empty repo as `ONEMANPROPHECY-COM.md`, then paste this into a fresh Claude Code session:

```text
Read ONEMANPROPHECY-COM.md in full before doing anything else. It is the complete
brief for onemanprophecy.com, and it is the source of truth — where your instincts
conflict with it, the brief wins.

Four things before you write a line of code:

1. This project uses Next.js 16.2.9. It is NOT the Next.js in your training data.
   Read the relevant guide in node_modules/next/dist/docs/ before you use any
   routing, metadata, font, image, or CSS-animation API. Do not assume an API
   from memory. Heed deprecation notices.

2. My name never appears on this site — not in copy, headings, alt text,
   filenames, metadata, JSON-LD, or comments. All copy is first person singular
   ("I", "my"), which also means you never need a third-person pronoun for me.
   Identity is established by exactly one discreet link to touseefzahid.com,
   labelled "the work has a name of its own". Section 3 of the brief is exact
   about this.

3. It is ONE page. One route, one scroll, six movements. If you find yourself
   proposing a second page or a nav bar, you have misread the brief.

4. The subject is prophecy and solitude, which is one bad adjective away from
   embarrassing. Section 4 of the brief has the banned-words list and the
   paired-line rule: every abstract line must sit next to a concrete, checkable
   one. If a line would fit on LinkedIn, delete it. The page never argues with
   doubters and never mentions them.

Visual direction, in short: night, not daylight. Void black ground, bone type,
white used as emitted light and almost nowhere else, one brass seal. Fraunces +
IBM Plex Sans + IBM Plex Mono. Zero border-radius, zero box-shadow — depth comes
from hairline rules, film grain, a vignette, and a single off-frame bloom.
Motion is slow (600-1400ms), CSS-only, transform/opacity only, with
prefers-reduced-motion implemented in the first commit. Each of the six
movements has its own layout mechanic and no two may share one — section 6
specifies each; where the brief leaves room, be more inventive, not less.

How I want you to work:

- Start with step 1 of section 10: scaffold, tokens, fonts, globals, grain,
  vignette, CSP, reduced-motion base — then STOP and show me a black page with
  the wordmark. I approve the ground, the grain and the type scale before any
  movement is built.
- Then build ONE movement at a time in the order in section 10, starting with
  I — THE OPENING, then II — THE CLAIM. Show me each and wait. Never build the
  whole page and then reveal it.
- Runtime dependencies are next, react, react-dom. Nothing else without asking.
  No animation library, no CMS, no analytics, no form, no cookie banner.
- Report first-load JS after every movement. Real target is the Next 16 /
  React 19 framework floor (~165 KB gz) plus under 10 KB gz of app code — do
  not chase a lower total, it isn't reachable. Build with next build --webpack.
- Ask me for the section 6 IV record entries and the email address before you
  build those parts. Do NOT invent plausible-sounding placeholder claims —
  use obviously-labelled placeholders instead, or they will end up shipped.
- One token file (src/lib/tokens.ts). No inline style={{}} token objects.

Start now with step 1. Before you begin, tell me in five lines what you
understood the mood and the meaning of "onemanprophecy" to be, so I can
correct you cheaply.
```

---

## 12. Held in reserve

Only after the six movements ship and hold up:

- **`/record`** — the ledger as its own long page, every claim ever made, with the kept/late/open tally at the top. This is the one second route that would be justified, because it's the receipt drawer.
- **An RSS or JSON feed of claims** — machine-readable prophecy is a genuinely good joke that also happens to be useful.
- **A print stylesheet** that sets the page as a single broadsheet, inverted to ink-on-paper.
- **View Transitions** between the movements — check `node_modules/next/dist/docs/` for current support first, and only if it costs no JS.

Do not build any of these until section 10 is complete and shipped.
