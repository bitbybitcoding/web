export const SITE_URL = 'https://www.bbbcoding.org';
export const SITE_NAME = 'Bit by Bit Coding';

const HOME_TITLE = `${SITE_NAME} - Opening the doors to coding education for every youth`;

/**
 * Page titles by path. Anything not listed is treated as a 404 and marked noindex,
 * so every route in App.tsx and every blog post needs an entry here.
 * `pnpm run check:routes` (also run in CI) fails if one is missing.
 */
const pageTitles: Record<string, string> = {
  '/about': 'About Us',
  '/pathways': 'Pathways',
  '/apply': 'Apply',
  '/team': 'Our Team',
  '/impact': 'Our Impact',
  '/reports': 'Impact Reports',
  '/reports/2026': '2026 Impact Report',
  '/reports/term-2': 'Term 2 Impact Report',
  '/reports/term-1': 'Term 1 Impact Report',
  '/reports/bootcamp-2026': 'Bootcamp Report, March 2026',
  '/blog': 'Blog',
  '/blog/why-we-founded-bit-by-bit': 'Why We Founded Bit by Bit Coding',
  '/blog/march-2026-bootcamp-recap': 'March 2026 Bootcamp Recap',
  '/blog/teaching-python-to-beginners': 'Teaching Python to Complete Beginners',
  '/gallery': 'Gallery',
  '/faq': 'FAQ',
  '/contact': 'Contact Us',
  '/partners': 'Our Partners',
  '/tutor': 'Become a Tutor',
  '/press': 'Press & Media Kit',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms of Service',
  '/consent': 'Consent Form',
  '/child-policy': 'Child Protection Policy',
  '/conduct': 'Code of Conduct',
};

export interface RouteMetaInfo {
  title: string;
  /** Canonical URL, or null when the page doesn't exist */
  canonical: string | null;
}

export function getRouteMeta(pathname: string): RouteMetaInfo {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { title: HOME_TITLE, canonical: `${SITE_URL}/` };
  // The router ignores case in routes, but blog slugs are looked up exactly.
  const key = path.toLowerCase().startsWith('/blog/') ? '/blog/' + path.slice(6) : path.toLowerCase();
  const title: string | undefined = pageTitles[key];
  if (!title) return { title: `Page Not Found | ${SITE_NAME}`, canonical: null };
  return { title: `${title} | ${SITE_NAME}`, canonical: `${SITE_URL}${key}` };
}
