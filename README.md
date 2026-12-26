# Bit by Bit Coding website

Source of [www.bbbcoding.org](https://www.bbbcoding.org), the website of Bit by Bit Coding, a student-led non-profit
offering free coding education to youth in Singapore.

It is a static single-page app: React 19, TypeScript, Vite, Tailwind CSS v3 and React Router 7. There is no backend;
forms are [Tally](https://tally.so) embeds.

## Development

You need Node 22 or newer. The pnpm version is pinned in `package.json`.

```bash
corepack enable
pnpm install
pnpm run dev        # http://localhost:5173
```

Before opening a pull request:

```bash
pnpm run lint
pnpm run check:routes
pnpm run build      # includes the typecheck
pnpm run test       # browser tests, against the build
```

The first time you run the tests, install their browser with `pnpm exec playwright install chromium`. CI runs the same
checks on every pull request.

Read [DESIGN.md](DESIGN.md) before changing how something looks. Code conventions, and guidance for AI coding agents, are
in [AGENTS.md](AGENTS.md).

## Common updates

**A new term, or registration opens or fills up:** edit `src/data/currentTerm.ts`. `currentTerm` is the term now
running, and `nextTerm` is the one people can sign up for. Set `nextTerm.registration` to `upcoming`, `open`, `full` or
`closed`, and `registrationFormId` to the ID at the end of the Tally form's link. The announcement bar and the Apply
page follow. The comment at the top of the file walks through each stage of a term.

**Team members:** edit `src/data/team.ts`. For a new photo, add the original to `.github/assets` and run
`pnpm run images "name_profile.jpeg"`, which writes `public/assets/name_profile.webp`.

**After each class:** add a line to `src/data/attendance.ts` and update `countedTo`. The squares on the home page are
drawn from it. Record head counts only, never names.

**Impact numbers:** edit `src/data/impactStats.ts`. The large figures on the Impact page count up to these values, and the
squares below them are drawn from the counts.

**Logo and wordmark:** replace `logo.png` or `wordmark.png` in `.github/assets` with a square, transparent PNG and run
`pnpm run brand`. It rebuilds the page logo, the favicons, the share image and the Press page downloads.

**A new impact report:** add its figures to `src/data/reports/`, an entry to `src/data/reports/index.ts`, a page to
`src/pages/reports/`, a line to `src/pages/ReportPage.tsx`, its title to `src/lib/routeMeta.ts` and its URL to
`public/sitemap.xml`. The steps and the building blocks are described in [AGENTS.md](AGENTS.md).

**A new blog post:** add it to `src/pages/BlogPostPage.tsx` and `src/pages/BlogPage.tsx`, its title to
`src/lib/routeMeta.ts` and its URL to `public/sitemap.xml`. `pnpm run check:routes` reports a missing title or sitemap entry.

## Where things live

| What | Where |
| --- | --- |
| Terms, registration status, form IDs | `src/data/currentTerm.ts` |
| Team, partners, stories, impact numbers | `src/data/` |
| Impact reports: figures / pages / building blocks | `src/data/reports/` / `src/pages/reports/` / `src/components/report/` |
| Pages, one file per route | `src/pages/` |
| Navigation, Apply menu, footer, announcement bar, cookie banner | `src/components/` |
| Page titles | `src/lib/routeMeta.ts` |
| Browser tests | `tests/` |
| Original images / the versions served | `.github/assets/` / `public/assets/` |

## Routes

`/`, `/about`, `/pathways`, `/apply`, `/tutor`, `/team`, `/impact`, `/reports`, `/reports/:slug`,
`/partners`, `/gallery`, `/press`, `/blog`,
`/blog/:slug`, `/faq`, `/contact`, `/privacy`, `/terms`, `/consent`, `/child-policy`, `/conduct`

Old `/#/page` and `/#about` links still work.

## Deployment

Merging to `main` releases the site: Vercel builds from source and serves `www.bbbcoding.org`. Every pull request gets its
own preview. `vercel.json` sends every path to `index.html`. To undo a bad release, promote the previous production
deployment in Vercel.
