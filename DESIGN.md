# Design

Careful, hand-crafted, sleek. The site shares its identity with BbB's printed impact reports: plain Playfair
titles, brand purple, and squares.

## The idea

**A bit is a square, and every square is one student in one class.** The home page opens with one square for
each visit to class in 2026 (`ClassField`, data in `src/data/attendance.ts`). That picture is the one loud thing
on the site. Everything else is quiet: generous space, left-aligned text, real photos, few colours at a time.

The hand-crafted part is in the edges. Squares, photos and buttons look cut from paper with scissors, a few
pixels off true. Nothing is tilted, wiggly, blobby or given a drop shadow.

## Colour (Tailwind names, values in `tailwind.config.js`)

| Name | Use |
| --- | --- |
| `primary` #6f2de1 | Home hero, one feature band per page at most, main buttons, filled squares |
| `bit-green` #C5FF52 | Highlighter: buttons on purple, current page in the menu, link hover. Never as text on a light background |
| `ink-black` #1A1A1A | Text, footer |
| `bit-teal` #009688 | Term 2 marks in reports. Never as text |
| `surface` #fbf9f5, `white`, `tint` #f3ecff | Page and section backgrounds |
| `primary-fixed-dim` #d1bcff, `tertiary-fixed-dim` #ffb2b8 | Squares only |
| `on-surface-variant` #4a4455 (`.muted`) | Secondary text |

## Type

Playfair Display 600 for titles, 500 for quotations. Atkinson Hyperlegible Next for all else, 17px or larger for
reading, never below 15px. Use the classes in `src/index.css`: `type-hero` (home only), `type-page`,
`type-section`, `type-item`, `type-quote`, `type-lead`, `type-body`, `type-small`. No `text-[13px]` one-offs.
Lines of reading text stay under about 65 characters.

## Building blocks (`src/components/ui.tsx`)

`Container`, `PageHeader`, `Section`, `ButtonLink`, `Photo`, `BitCount`. Text links use `.link`. Put `on-dark` on
any dark area so links, focus rings and muted text adapt (`Section` and `PageHeader` do this).

## Rules

- Left-align. Centre only a short closing call to action, if at all.
- Don't wrap everything in cards. Prefer columns, space and a single 1px `ink-black/15` rule. A tinted panel is
  for something set apart, such as a form.
- Vary layouts: a wide photo beside a narrow text column, uneven column widths, one large quotation then small ones.
- No small labels above titles, no all-caps text, no pills, no arrows after link text, no strings joined by middle
  dots, no single coloured word in a title, no decorative icons beside every heading. An icon must do a job.
- Numbers from small groups are counts ("45 of 47"), with who was asked. Percentages mislead at this size.
- Numbered steps only for real sequences.
- Motion: only data moves. Squares land on the home and Impact pages, the large figures count up and bars grow, each
  once, when first seen. No fading or sliding in of text or sections. Everything else answers a click, tap, hover or
  scroll.
- In reports, the same squares are re-sorted as the reader scrolls (`ScrollFigure`), by transform and opacity only,
  within 1.2 seconds. With reduced motion, without IntersectionObserver and in print, show the finished, complete
  state.
- Programme colours: bootcamp `tertiary-container`, Term 1 `primary`, partner sessions `ink-black`, Term 2
  `bit-teal`, Term 3 white with an ink outline. "No" and "never came" are outlines.
- Copy is plain, specific and in sentence case. A button says what happens: "Apply for Term 4".
