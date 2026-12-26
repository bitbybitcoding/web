# AGENTS.md — Bit by Bit Coding Website

This file provides guidelines for AI coding agents (e.g. OpenAI Codex, GitHub Copilot, Claude Code)
working inside this repository. Read it fully before making any changes.

---

## 1. Project Overview

This is the **Bit by Bit Coding** website (https://www.bbbcoding.org) — a carefully hand-crafted website for a non-profit coding education organisation in Singapore.

**Stack:** React 19 + TypeScript + Vite + Tailwind CSS v3 + React Router v7  
**Deployment:** Vercel builds from source (configured via `vercel.json`)  
**Node version:** v22 or newer (pnpm 11 does not run on Node 20)  
**Package manager:** pnpm, version pinned by `packageManager` in `package.json` (lockfile is `pnpm-lock.yaml`)

---

## 2. Dev Workflow

```bash
corepack enable          # makes the pinned pnpm version available
pnpm install             # install dependencies
pnpm run dev             # dev server with HMR on http://localhost:5173
pnpm run lint            # ESLint
pnpm run typecheck       # TypeScript
pnpm run check:routes    # routes, page titles, blog posts and sitemap.xml agree
pnpm run build           # typecheck + production build into dist/ (gitignored)
pnpm run test            # browser tests against dist/ (build first)
pnpm run preview         # serve dist/ locally
pnpm run images          # convert .github/assets into public/assets/*.webp (accepts file names)
pnpm run brand           # rebuild logo, favicons, share image and press files from .github/assets
```

Use the dev server while iterating. Before you finish, run `pnpm run lint`, `pnpm run check:routes`,
`pnpm run build` and `pnpm run test`: CI (`.github/workflows/ci.yml`) runs the same checks on every pull request.

### Adding a dependency

Run `pnpm add <package>` (`-D` for dev dependencies) and commit `pnpm-lock.yaml` with it. Do **not** use
`npm` or `yarn`: CI and Vercel install from the pnpm lockfile.

---

## 3. Repository Structure

```
web/
├── index.html                  # Vite HTML entry point
├── vite.config.ts              # Vite config (@vitejs/plugin-react)
├── tailwind.config.js          # Design tokens (colors, fonts, shadows, etc.)
├── postcss.config.js           # PostCSS (autoprefixer)
├── tsconfig.json               # TypeScript root config
├── tsconfig.app.json           # TypeScript app config
├── vercel.json                 # Vercel SPA rewrite rules
├── package.json
├── .github/assets/             # Original images (sources for public/assets)
├── public/                     # Static files: images, favicons, sitemap.xml, robots.txt, og-image.png
├── scripts/                    # convert-images.mjs, brand-images.mjs, check-routes.mjs
└── src/
    ├── main.tsx                # React root mount
    ├── App.tsx                 # Router + layout shell (Navigation, Footer, etc.)
    ├── index.css               # Global styles, Tailwind layers, CSS utilities
    ├── vite-env.d.ts
    ├── components/             # Shared layout components
    │   ├── Navigation.tsx      # Top nav with mobile hamburger menu
    │   ├── ApplyMenu.tsx       # Apply button in the nav: student or tutor
    │   ├── Footer.tsx          # Site-wide footer
    │   ├── AnnouncementBar.tsx # Dismissible top banner for course sign-ups
    │   ├── CookieConsent.tsx   # Cookie consent banner
    │   ├── RouteMeta.tsx       # Per-route title, canonical URL and noindex
    │   ├── TallyForm.tsx       # Embedded Tally form
    │   ├── report/             # The impact report kit (see section 6)
    │   ├── LegalPage.tsx       # Layout shared by the legal pages
    │   ├── ClassField.tsx      # Home page picture: one square per visit to class
    │   ├── CountUp.tsx         # Number that counts up when first seen
    │   ├── ui.tsx              # Shared building blocks (see DESIGN.md)
    │   ├── Lightbox.tsx        # Full-screen photo viewer
    │   └── ScrollToTop.tsx     # Scroll-to-top (or to #hash) on route change
    ├── pages/                  # One file per route (lazy-loaded in App.tsx)
    │   ├── HomePage.tsx        # / — hero, stats, testimonials, pathways, partners
    │   ├── AboutPage.tsx       # /about
    │   ├── PathwaysPage.tsx    # /pathways — learning tracks
    │   ├── ApplicationPage.tsx # /apply — embeds Tally form
    │   ├── TeamPage.tsx        # /team
    │   ├── ImpactPage.tsx      # /impact — figures, survey counts, timeline
    │   ├── ReportsPage.tsx     # /reports — every impact report
    │   ├── ReportPage.tsx      # /reports/:slug — picks the report's page
    │   ├── reports/            # One bespoke page per report
    │   ├── BlogPage.tsx        # /blog
    │   ├── GalleryPage.tsx     # /gallery
    │   ├── FAQPage.tsx         # /faq — accordion
    │   ├── ContactPage.tsx     # /contact
    │   ├── PartnersPage.tsx    # /partners
    │   ├── TutorPage.tsx       # /tutor — tutor recruitment
    │   ├── PressPage.tsx       # /press — media kit
    │   └── NotFoundPage.tsx    # * (404)
    ├── data/
    │   ├── currentTerm.ts      # Current and next term, registration status, Tally form IDs
    │   ├── team.ts             # Leadership, tutors and advisors
    │   ├── attendance.ts       # Students in each class, for the home page picture
    │   ├── impactStats.ts      # Impact numbers
    │   ├── reports/            # Report registry (index.ts) and the figures of each report
    │   ├── stories.ts          # Student and community stories
    │   └── partners.ts         # Partner logos and metadata
    ├── hooks/                  # Custom React hooks
    └── lib/
        ├── routeMeta.ts        # Page titles by path
        └── utils.ts            # `cn()` utility (clsx + tailwind-merge)
```

---

## 4. Design System

Read [DESIGN.md](DESIGN.md) before changing anything visual.

---

## 5. Coding Conventions

### TypeScript

- **All new files must be `.tsx` (components) or `.ts` (utilities/data)**.
- Strict mode is active (`tsconfig.app.json`). Avoid `any` — use proper types.
- Export components as **named exports**: `export function MyComponent()` — not default exports
  (except `App.tsx` which uses default for Vite compatibility).

### Components

- Place **shared/layout components** in `src/components/`.
- Place **page-level components** in `src/pages/` — one file per route, named `<RouteName>Page.tsx`.
- Each new page component must also be:
  1. Imported (lazy) in `App.tsx`
  2. Added as a `<Route>` inside the `<Routes>` block
  3. Given a title in `src/lib/routeMeta.ts` (pages without one are marked `noindex`)
  4. Added to `public/sitemap.xml`
- New blog posts need steps 3 and 4 too. `pnpm run check:routes` catches anything missed.
- Use the `cn()` utility from `src/lib/utils.ts` for conditional class merging.

### Icons

- Use **Lucide React** only (`lucide-react` is already installed).
- Do **not** use Google Material Symbols, Heroicons, or any other icon library.
- Import icons by name: `import { ArrowRight, Heart } from 'lucide-react'`.

### Images

- All BBB event/class photos are stored locally in `public/assets/` as `.webp` files.
- Reference them using the path prefix `/assets/<filename>.webp` in `src` attributes.
- The `assetBase` constant pattern is used in page components: `const assetBase = '/assets';`
- Use `alt` attributes on every `<img>` tag.
- Resize photos to 1600px at most. In `GalleryPage.tsx`, give each photo its `width` and `height`; without them
  lazy loading stops working and all photos download at once.
- Get written photo consent before adding a photo in which a student can be identified, above all where the
  page links them to a charity or a support scheme.

### External Forms

- Student applications embed the Tally form of the next term: Term 4 is `YjOE8B` (https://tally.so/r/YjOE8B).
  The ID lives in `src/data/currentTerm.ts` (`nextTerm.registrationFormId`); never hardcode it in a page.
- When registration isn't open, the Apply page embeds the newsletter form (`newsletterFormId`, `EkPpQr`).
- The Contact page embeds `Y5Z2r5`.
- Tutor applications link to: `https://tally.so/r/rjl8lv`
- Embed forms with `src/components/TallyForm.tsx`.

### Links & Routing

- Use `<Link>` from `react-router-dom` for all **internal** navigation.
- Use a plain `<a href>` with `target="_blank" rel="noopener noreferrer"` for **external** links.
- The canonical domain is `https://www.bbbcoding.org` (the apex redirects to it) — do not hardcode `vercel.app` URLs.

---

## 6. Data & Content

- Static content data (partner organisations, team members, etc.) lives in `src/data/`.
- When adding large or repeated datasets, create a new `.ts` file in `src/data/` rather than
  inlining arrays directly inside page components.
- Do **not** create a backend or API layer — this is a fully static site.
- **Terms:** `src/data/currentTerm.ts` is the single source of truth. `currentTerm` is the term now
  running; `nextTerm` is the one people can sign up for (or `null`), with a `registration` status of
  `open`, `upcoming`, `full` or `closed`. Update it, not the individual pages, when a term opens,
  fills up or is announced.
- **Team:** `src/data/team.ts`.

### Impact reports

`src/data/reports/index.ts` is the registry, newest first. The index page, the Impact page, the route check and the tests
read it, so it holds plain data only. To add a report:

1. A data file in `src/data/reports/` with its figures. Take attendance from `src/data/attendance.ts`; don't copy it.
2. An entry in the registry, with `slug` on its own line and a `cover` drawn from the real squares.
3. A page in `src/pages/reports/`, built from `src/components/report/`. Start with `ReportCover` and `ReportBar`, end with
   `HowWeCounted` and `ReportPager`. `Year2026Report.tsx` is the reference; vary the layouts.
4. A line in `src/pages/ReportPage.tsx`.
5. A title in `src/lib/routeMeta.ts` and a URL in `public/sitemap.xml` (`pnpm run check:routes` checks both).

The kit: `ReportCover`, `ReportBar`, `Chapter`, `ScrollFigure` with `MovingSquares` (squares that re-sort as you scroll),
`SquareGrid`, `Chart` and `Legend`, `UnitRows`, `UnitColumns`, `BarRows`, `Figures`, `ReportTable`, `Quotes`, `Letter`,
`HowWeCounted`, `ReportPager`. Each file has a comment showing how to use it.

Content rules for reports:

- Counts, with who was asked, not percentages. Keep the weaknesses. No funding pitch and no claims the figures can't carry.
- No student names, schools of individuals, health details, or anything that points to one person. No square or
  number may stand for a single student in a partner programme; join small groups.
- Every chart needs a caption, its numbers in text, and categories that don't rely on colour alone.

---

## 7. Styling Rules

1. Follow DESIGN.md. Build pages from `src/components/ui.tsx` and the `type-*` classes in `src/index.css`.
2. Tailwind first. Add custom CSS to `src/index.css` only when utilities can't do it.
3. Never build a class name from pieces (`btn-${x}`): Tailwind can't see it and drops the style.
4. Inline `style` only for values computed at runtime.
5. Mobile first: check 320, 390, 768 and 1440 px.

---

## 8. Privacy and Analytics

- Google Analytics runs in Consent Mode. In `index.html` the `consent default` (denied) call must stay
  before `config`. `CookieConsent.tsx` grants `analytics_storage` only after the visitor accepts.
- Keep the storage keys `bbb_cookie_consent` and `bbb_cookie_preferences`, or everyone is asked again.
- "Cookie settings" in the footer reopens the panel. Keep it: visitors must be able to change their choice.
- Vercel Analytics and Speed Insights are mounted in `main.tsx`.

### Legal pages

Legal pages (Privacy, Terms, Conduct, Consent, Child Policy) were ported word for word from the prod
site and are linked only from the footer's bottom bar. Do not edit their wording without sign-off.

---

## 9. What NOT to Do

- ❌ Do not use `npm` or `yarn` — this project uses `pnpm`.
- ❌ Do not use Google Material Symbols or any icon library other than `lucide-react`.
- ❌ Do not add inline `style={{}}` props when Tailwind classes will suffice.
- ❌ Do not hardcode colours as hex values in JSX — always use Tailwind tokens.
- ❌ Do not create API routes or server-side logic — this is a static SPA.
- ❌ Do not rename or restructure existing files without updating all imports.
- ❌ Do not remove `RouteMeta`, `ScrollToTop`, `CookieConsent`, or `AnnouncementBar` from `App.tsx`.
- ❌ Do not put a canonical or `og:url` tag in `index.html` — every route shares that file.
- ❌ Do not change the canonical domain from `www.bbbcoding.org` to any Vercel preview URL.

---

_Last updated: December 2026. Maintained by Hongpeng Wei (President, Bit by Bit Coding)._
