# Blog rewrite: "Energy is AI's binding constraint", with margin notes

Date: 2026-11-27
Status: approved design (title, ending, panel behaviour and errata box chosen by the author)
Source material: `~/Downloads/Energy_Compute_Ecosystem_Report.docx` (research synthesis, current to November 2026)

## Problem

The February post argues the right direction with the wrong units and stale numbers.

- It argues "energy" but its evidence is about power at a place and time. Data centres used ~485 TWh in 2025, ~1.7% of world electricity. What binds is firm megawatts at specific nodes (Virginia ~25% data centres; ERCOT large-load requests ~5× its record peak).
- Its headline gap, ~500 MW of off-grid clean power against 120–220 GW of demand, compares a niche supply with total demand, much of it pipeline.
- It ignores the economics: electricity is ~10% of TCO and ~3–5% of a GPU-hour; scarcity is ~64% of the price. That is why speed to power wins.
- Errors: "PJM +833% to $329.17" (the 833% jump was to $269.92); a 2,300 GW queue (now 2,061 GW).
- Overclaims ("efficiency never reduces consumption"), tweets as sources, links to homepages.
- At ~4,500 words, it is a wall of text. Its close pitches an "OS for AI energy infrastructure", which no longer matches the site.

## Decisions

| Question | Decision |
|---|---|
| Title | Keep "Energy is AI's binding constraint"; the dek carries the refinement (firm megawatts at a node, delivered on time). Same URL. |
| Ending | Implications for builders, then why Matrix starts from energy: compute that brings its own solar and storage and can flex. Links to `/node`. |
| Note panel | Card in the right rail, level with the term, joined by a hairline leader. Scrolls with the text. |
| Errata | Short "What we got wrong in February" box near the top. |
| Byline | Siddhant Saxena (@sidgraph), as on the atlas. |
| Date | `date: 2026-11-27`, `first_published: 2026-02-10`. |
| Scope exclusions | The report's Functor-specific advice; the two historical photos (files stay in `public/`). |
| Sources | Named as the report names them. No invented deep links. Report caveats carried into a short method note. |

## Content

Main text about 1,900 words, about 50 notes, 7 interactive figures. Every number comes from the report; arithmetic on reported inputs is tagged Derived.

| Section | Claim | Figure |
|---|---|---|
| (lede) | Thesis, five claims, errata box | — |
| Two scales | 1.7% of world power, ~25% of Virginia's | `scales`: data-centre share of electricity by scale, 2025 bar and 2030 range |
| From joule to token | The slowest layer sets the pace; in 2026 that is delivering power | `stack`: when each layer binds and eases, 2026–2035 |
| The wait | Equipment and the right to connect bind, not generation technology | — |
| Where it already binds | PJM at the cap and short; ERCOT flooded with requests | `binds`: tabs PJM / ERCOT |
| Pipeline is not load | Announced ≠ energised; forecasts drift | `pipeline`: tabs campuses / forecasts |
| Waiting costs more than power | Electricity ~10% of TCO; idle capital dominates | `speed`: calculator |
| A GPU-hour is priced on scarcity | 64% scarcity premium; Jevons | `gpuhour`: segmented $3.99 hour + price points |
| What the crunch looks like | Rationing by other means; counterpoint; scenarios | `scenarios`: 2030 US load ranges with probabilities |
| What follows | Builders; Matrix | — |
| What we're watching | Leading indicators | — |
| Sources and method | Sources, caveats | — |

## Interaction

- Note terms: dotted ember-deep underline. External links: solid underline plus ↗.
- Desktop (≥1080 px): hovering a term for 90 ms opens its card at the term's height. Moving onto the card keeps it open. Leaving both closes it after 350 ms. Click pins; click again, ×, Esc or a click outside closes. Keyboard focus previews; Enter pins.
- When no note is open, the rail shows a sticky section index with the current section marked. It hides while a note is open.
- Below 1080 px: tapping a term opens a bottom sheet with the same content.
- Figures: each mark is a hover and focus target. A readout line under the plot carries the detail, so values never depend on hover alone. Every figure has a "Show the data" table.

## Architecture

The post stays in markdown.

- Note reference: `[text](#note-id)`.
- Notes: after a `<!-- notes -->` line, blocks of the form

  ```
  ## note: id
  tag: Reported | Derived | Projection | Definition | Correction
  title: Card title
  source: Source line
  figure: optional mini-figure id

  Body markdown.
  ```
- Figures: a fenced block with language `figure` whose body is the figure id. Asides: language `aside`, body is markdown.

| File | Responsibility |
|---|---|
| `src/lib/blog.ts` | Splits notes from content, parses them, builds the TOC from `##` headings, computes reading time, warns about missing note ids. Adds `firstPublished`, `authorUrl`. |
| `src/lib/slug.ts` | Heading slugify shared by server and client. |
| `src/app/blog/[slug]/page.tsx` | Header (title, dek, byline, dates, reading time) and `<Article>`. |
| `src/app/blog/layout.tsx` | Imports `blog.css`. |
| `src/app/blog/blog.css` | Post layout, prose, note terms, card, sheet, TOC, figure shell. Scoped under `.post`. |
| `src/components/blog/Article.tsx` | Client. Grid (prose + rail), note state, positioning, rail TOC, panel and sheet. |
| `src/components/blog/Markdown.tsx` | react-markdown with the component map: note refs, links, figure and aside fences, heading ids. |
| `src/components/blog/notes.ts` | Note context and types. |
| `src/components/blog/figures/*` | Figure shell, chart helpers, the 7 figures, the mini-bar component and mini data. |

`src/components/MarkdownRenderer.tsx` becomes unused and is removed. Posts without notes or figures render as before, in the same column.

## Visual

- Page: paper `#f3efe7`, ink `#191714`, ember-deep `#b8461b` for note terms and leader lines.
- Figures: sand plate `#ebe5d9`; blue `#2f66d0` for the tracked quantity, warm `#d9481c` for stress, teal `#1f8a70` for new supply, soft blue `#a9c1ee` for announced or ghost values. Validated with the dataviz validator on `#ebe5d9`: all checks pass.
- Type: Newsreader for title, headings and card titles; Geist for body and figure text; Geist Mono only for in-figure callouts and tabular data.
- Marks: bars ≤24 px with 4 px rounded data ends, 2 px surface gaps, hairline solid grids. Charts are laid out at the measured pixel width, so text stays 12 px on phones.
- Light only, matching the site's `color-scheme: light`.

## Verification

- `tsc --noEmit` and `eslint` clean.
- Headless screenshots at 1440, 1100 and 390 px widths.
- Scripted checks: every `#note-` reference resolves; hover opens a card near the term; click pins; Esc closes; a tap at 390 px opens the sheet; figure controls change the readout.
