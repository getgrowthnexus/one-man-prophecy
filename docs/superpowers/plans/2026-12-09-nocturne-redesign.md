# Nocturne Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin and re-structure onemanprophecy.com as "Nocturne" (midnight / stone / ember, Newsreader + Inter, one margin grid) with every word unchanged.

**Architecture:** Same single static route and server components. Tokens swap in `globals.css` `@theme` + `src/lib/tokens.ts`; a shared `.grid` / `.margin` / `.content` layout lives in `globals.css`; each movement's CSS module is rewritten onto it. A new `Masthead` component and an in-page contents list are added. A zero-dependency node script checks the prerendered HTML.

**Tech Stack:** Next.js 16.2.9 (webpack build), React 19.2.4, Tailwind v4 `@theme`, CSS Modules, `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-12-09-nocturne-redesign-design.md`

## Global Constraints

- Runtime deps stay exactly `next`, `react`, `react-dom`. No client components (`'use client'` appears nowhere).
- Copy is unchanged, word for word (`src/content/*.ts`, component literals).
- The owner's legal name appears nowhere.
- No `border-radius`, no `box-shadow`, no inline `style=` in the prerendered HTML (CSP `style-src 'self'`).
- Motion: CSS only, `transform`/`opacity` only; the global reduced-motion rule stays.
- Exactly one `<h1>`; focus ring 2px ember at 3px offset; touch targets ≥ 44px; small text ≥ 4.5:1.
- Tokens (exact): night `#0e1424`, night-2 `#131b30`, rule `#26304a`, stone `#e6e1d3`, stone-dim `#c9c5b8`, mist `#9aa0b4`, ember `#f0a070`, ember-deep `#b5562a`, ink-dim `#4a5270`, rule-light `#c4bfb1`.
- Fonts: Newsreader (variable, `opsz`, roman + italic) display; Inter body/labels.

## Review Focus

- 320px-wide phone: wordmark, contents list and record header must not overflow horizontally → check script asserts no fixed widths wider than 320px are introduced; manual screenshot at 320px in Task 6.
- Contents links must land on real ids → check script asserts every `href="#x"` has a matching `id="x"`.
- Record with entries (not only the empty state) must still render the 3-column rows → check script runs against current empty state; Task 4 also renders a temporary entry locally and screenshots, then reverts.
- Reduced motion: every animated element ends visible → screenshot with `reducedMotion: 'reduce'` in Task 6.
- Light block focus/contrast: ember focus ring on stone is weak → focus ring inside `.discipline` uses ember-deep.

---

### Task 1: Page check script (the test)

**Files:**
- Create: `scripts/check-page.mjs`
- Modify: `package.json` (add `"check": "node scripts/check-page.mjs"`)

**Interfaces:**
- Produces: `npm run check` — reads `.next/server/app/index.html`, `src/app/globals.css`, `src/lib/tokens.ts`; exits 1 listing failures.

- [ ] **Step 1: Write the script** with these assertions: every string in `THESIS`, `terms`, `laws`, `witness`, the empty-record sentence, `Sole witness`, `No committee`, both link labels is present in the HTML (read from the content files by regex, not hardcoded); exactly one `<h1`; no ` style="`; every `href="#id"` has `id="id"`; HTML contains a `<header` and a `nav` with `aria-label="Contents"`; every token in Global Constraints appears in both `globals.css` and `tokens.ts` (case-insensitive); neither file contains `#050505` or `#b4924c`; no `'use client'` under `src/`.
- [ ] **Step 2: Build and run — expect FAIL** (`npm run build && npm run check`): missing header/contents and token failures.
- [ ] **Step 3: Commit** `test: add prerendered page check`.

### Task 2: Tokens, fonts, ground

**Files:** Modify `src/app/globals.css`, `src/lib/tokens.ts`, `src/app/layout.tsx`.

**Interfaces:**
- Produces CSS vars: `--color-night|night-2|rule|stone|stone-dim|mist|ember|ember-deep|ink-dim|rule-light`; `--font-display` (Newsreader), `--font-sans` (Inter); classes `.grid`, `.margin`, `.content`, `.label` (Inter 500 12px uppercase .18em mist), `.numeral` (Newsreader italic 300, ember, clamp(2.5rem,5vw,4rem)); `color` export in tokens.ts with keys `night, night2, rule, stone, stoneDim, mist, ember, emberDeep, inkDim, ruleLight`.
- [ ] **Step 1:** Replace palette/type tokens; `body` stone on night, Inter 400 17px/1.7; grain opacity 0.04; vignette softened; bloom cool-white low; focus ring ember. `.grid` = 12 cols, `column-gap: clamp(1.25rem,3vw,2rem)`, `max-width: 77.5rem`, centred, gutter `--pad`; `.margin` cols 1–3; `.content` cols 4–12; below 56rem both span 1/-1 and `.margin` becomes a baseline row.
- [ ] **Step 2:** `layout.tsx`: Newsreader (`axes: ['opsz']`, `style: ['normal','italic']`), Inter (`preload: false`); `themeColor: '#0e1424'`.
- [ ] **Step 3:** `npm run typecheck` passes. Commit `style: nocturne tokens and type`.

### Task 3: Shared pieces — Index, Mark, Rule, Masthead, Seal

**Files:** Modify `src/components/Index.tsx` + css, `mark.module.css`, `rule.module.css`, `Seal.tsx` + css. Create `src/components/Masthead.tsx`, `masthead.module.css`. Modify `src/app/page.tsx` (render `<Masthead />` before `<main>`).

**Interfaces:**
- `Index({ numeral, label, id, inverted? })` keeps its signature; renders `<h2 id>` with the numeral as `.numeral` and label as `.label`, stacked (row on mobile).
- `Masthead()` → `<header>` with Mark + italic `SITE_HANDLE`, and "Ongoing · MMXXVI".
- [ ] **Step 1:** Implement; Mark colour ember; Rule colour `--color-rule`, inverted `--color-rule-light`.
- [ ] **Step 2:** typecheck; commit `style: shared pieces and masthead`.

### Task 4: Movements on the grid

**Files:** Modify every `src/components/movements/*.tsx` and `*.module.css`; add `src/content/contents.ts`.

**Interfaces:**
- `contents: readonly { numeral: string; label: string; href: string }[]` = II #claim, III #terms, IV #record, V #discipline, VI #witness (labels "The Claim" … "The Witness").
- Each movement `<section id=…>` uses `.grid`, `<Index>` in `.margin`, body in `.content`.
- [ ] **Step 1: Opening** — label, wordmark "One Man " / italic ember "Prophecy" (Newsreader 300, `min(12.5vw, 12rem)`), hairline, row: three words stacked left (span 4), contents `<nav aria-label="Contents">` two columns (cols 7–12) of anchor rows ≥ 44px. Keep `emerge`/`dawn`; drop the scroll cue.
- [ ] **Step 2: Claim** — italic 300, `clamp(2.5rem,5.2vw,4.5rem)`, max 17ch, left-aligned in content; keep word illumination; last two words get `.ember`.
- [ ] **Step 3: Terms** — remove sticky; headword + pronunciation; `<dl>` as 3-col grid (1 col < 56rem), ember italic numerals, hairline above each; readings `stone-dim`; wrap in `Reveal`.
- [ ] **Step 4: Record** — framed panel (1px rule border, night-2), header row Date/Claim/Outcome (`aria-hidden` labels), empty line italic Newsreader 24px; rows keep draw/lift.
- [ ] **Step 5: Discipline** — stone full-bleed, grid inside, rows `numeral 4rem | text`, ember-deep italic numerals, rule-light hairlines, focus ring ember-deep.
- [ ] **Step 6: Witness** — paragraph cols 4–9 (Newsreader 300 clamp 1.5–1.9rem); links cols 10–12 as hairline rows with ember arrow that nudges `translateX(4px)` on hover; arrow is `aria-hidden`, so drop the trailing " →" from the visible label only if the label contains it — the content string stays unchanged in `links.ts` and is rendered as-is.
- [ ] **Step 7:** `npm run build && npm run check` → PASS. Commit `style: movements on the nocturne grid`.

### Task 5: Brand assets

**Files:** `src/app/icon.svg`, `scripts/make-icons.mjs` (VOID→night, SEAL→ember), regenerated `src/app/favicon.ico` + `apple-icon.png`, `src/app/opengraph-image.tsx` (night ground, ember mark, Newsreader static TTF `assets/Newsreader-Display.ttf`, Inter or existing mono for the thesis), `src/app/not-found.module.css`.
- [ ] **Step 1:** Implement; obtain a static Newsreader TTF (Google Fonts static instance) into `assets/`; delete `Fraunces-Display.ttf` if unused.
- [ ] **Step 2:** `node scripts/make-icons.mjs && npm run build && npm run check` PASS; open `/opengraph-image` output visually. Commit `style: nocturne icons, share card, 404`.

### Task 6: Brief + verification

**Files:** `ONEMANPROPHECY-COM.md` (§2 table, §5.1–5.4, §5.6, §6 layout notes, §9 Masthead/contents), `public/llms.txt` unchanged unless it mentions colours.
- [ ] **Step 1:** Update brief.
- [ ] **Step 2:** `npm start`; Playwright screenshots at 1440, 768, 390, 320 widths and with `reducedMotion: 'reduce'`; confirm no horizontal overflow (`scrollWidth <= innerWidth`), compare against the canvas board B2.
- [ ] **Step 3:** Commit `docs: brief describes nocturne`; push; open draft PR.
