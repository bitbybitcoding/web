import { Link } from 'react-router-dom';
import { OPEN_COOKIE_SETTINGS } from '../lib/cookieSettings';

const footerLinks = [
  {
    title: 'Programmes',
    links: [
      { label: 'Pathways', path: '/pathways' },
      { label: 'Apply', path: '/apply' },
      { label: 'Tutor', path: '/tutor' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'About', path: '/about' },
      { label: 'Team', path: '/team' },
      { label: 'Partners', path: '/partners' },
      { label: 'Blog', path: '/blog' },
      { label: 'Gallery', path: '/gallery' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQ', path: '/faq' },
      { label: 'Press', path: '/press' },
      { label: 'Contact', path: '/contact' },
      { label: 'Impact', path: '/impact' },
      { label: 'Impact reports', path: '/reports' },
    ],
  },
];

// Legal pages: linked quietly in the footer's bottom bar only.
const legalLinks = [
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
  { label: 'Consent', path: '/consent' },
  { label: 'Child Protection', path: '/child-policy' },
  { label: 'Code of Conduct', path: '/conduct' },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/bbbcoding' },
  { label: 'GitHub', href: 'https://github.com/bitbybitcoding' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/bbbcoding' },
];

const columnLink = 'link font-normal no-underline hover:underline inline-flex min-h-11 md:min-h-9 items-center';
const smallLink = 'link font-normal no-underline hover:underline inline-flex min-h-11 items-center';

export function Footer() {
  return (
    <footer className="bg-ink-black text-white on-dark mt-auto">
      <div className="max-w-container mx-auto px-5 sm:px-8 pt-16 pb-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex min-h-11 items-center gap-3 font-display font-semibold text-[1.375rem]">
              <img src="/assets/logo.webp" alt="" width={500} height={500} className="w-14 h-14 -ml-3 -mr-2" />
              Bit by Bit Coding
            </Link>
            <p className="type-lead muted mt-4 max-w-[28ch]">
              Opening the doors to coding education for every youth, bit by bit.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10">
            {footerLinks.map((col) => (
              <div key={col.title}>
                <h2 className="font-bold mb-2">{col.title}</h2>
                <ul className="muted">
                  {col.links.map((link) => (
                    <li key={link.path}>
                      <Link to={link.path} className={columnLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="font-bold mb-2">Follow</h2>
              <ul className="muted">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-label={`Bit by Bit Coding on ${link.label}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={columnLink}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/20 type-small muted flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Bit by Bit Coding, a student-led non-profit in Singapore. Built bit by bit.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
            {legalLinks.map((link) => (
              <Link key={link.path} to={link.path} className={smallLink}>
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
              className={smallLink}
            >
              Cookie settings
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
