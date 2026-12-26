// Checks that routes (App.tsx), blog posts, impact reports, page titles (routeMeta.ts) and the sitemap all agree.
// A page without a title entry is treated as a 404 and hidden from search engines.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (file) => readFile(path.join(ROOT, file), 'utf8');
const matches = (text, regex) => [...text.matchAll(regex)].map((m) => m[1]);

const [app, blog, reports, meta, sitemap] = await Promise.all(
  ['src/App.tsx', 'src/pages/BlogPostPage.tsx', 'src/data/reports/index.ts', 'src/lib/routeMeta.ts', 'public/sitemap.xml'].map(read),
);

const blogSlugs = matches(blog, /^ {2}'?([a-z0-9-]+)'?: \{$/gm);
// Report pages come from the registry, for the /reports/:slug route
const reportSlugs = matches(reports, /^ {4}slug: '([a-z0-9-]+)',$/gm);
const pages = new Set([
  ...matches(app, /<Route path="(\/[^":]*)"/g),
  ...blogSlugs.map((slug) => `/blog/${slug}`),
  ...reportSlugs.map((slug) => `/reports/${slug}`),
]);
const titles = new Set(['/', ...matches(meta, /^ {2}'(\/[^']+)':/gm)]);
const urls = matches(sitemap, /<loc>([^<]+)<\/loc>/g);
const listed = new Set(urls.map((url) => url.replace(/^https:\/\/www\.bbbcoding\.org(?=\/)/, '')));

const problems = [];
if (!reportSlugs.length) problems.push('Found no reports in src/data/reports/index.ts: update the pattern in this script');
if (!blogSlugs.length) problems.push('Found no blog posts in BlogPostPage.tsx: update the pattern in this script');
for (const page of pages) {
  if (!titles.has(page)) problems.push(`${page} has no title in src/lib/routeMeta.ts`);
  if (!listed.has(page)) problems.push(`${page} is missing from public/sitemap.xml`);
}
for (const page of titles) if (!pages.has(page)) problems.push(`routeMeta.ts lists ${page}, which is not a page`);
for (const page of listed) if (!pages.has(page)) problems.push(`sitemap.xml lists ${page}, which is not a page`);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${pages.size} pages have a title and a sitemap entry.`);
