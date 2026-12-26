import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { ApplyMenu, type ApplyMode } from './ApplyMenu';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/team', label: 'Team' },
  { path: '/impact', label: 'Impact' },
  { path: '/pathways', label: 'Pathways' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/blog', label: 'Blog' },
  { path: '/faq', label: 'FAQ' },
  { path: '/contact', label: 'Contact' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 10);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // Remember which history entry the menu was opened on, so any navigation closes it.
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null);
  const mobileOpen = menuOpenedAt === location.key;
  const [apply, setApply] = useState<{ mode: ApplyMode; at: string }>({ mode: 'closed', at: location.key });
  // Any navigation closes the Apply menu for good, so going back doesn't reopen it.
  if (apply.at !== location.key) setApply({ mode: 'closed', at: location.key });
  const applyMode = apply.at === location.key ? apply.mode : 'closed';

  const changeApply = useCallback(
    (mode: ApplyMode) => {
      setApply({ mode, at: location.key });
      if (mode !== 'closed') setMenuOpenedAt(null);
    },
    [location.key],
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpenedAt(null);
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  // Impact also looks current on the reports, which belong to it
  const inSection = (path: string) => path === '/impact' && /^\/reports(\/|$)/i.test(location.pathname);

  return (
    <nav
      className={cn(
        'sticky top-0 z-50 bg-surface border-b',
        scrolled || mobileOpen ? 'border-ink-black/15' : 'border-transparent',
      )}
    >
      <div className="max-w-container mx-auto px-5 sm:px-8 h-[4.5rem] flex items-center justify-between gap-4">
        <Link to="/" className="flex min-h-11 items-center gap-1.5 shrink-0 whitespace-nowrap font-display font-semibold text-[1.1875rem] xl:text-[1.375rem]">
          <img src="/assets/logo.webp" alt="" width={500} height={500} className="w-11 h-11 -ml-2" />
          Bit by Bit Coding
        </Link>

        <div className="hidden lg:flex items-center gap-4 xl:gap-7 ml-auto mr-1 xl:mr-4 whitespace-nowrap text-[0.9375rem] xl:text-base">
          {navLinks.map((link) => {
            const current = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={current ? 'page' : undefined}
                className="group inline-flex min-h-11 items-center"
              >
                <span
                  className={cn(
                    'px-0.5 underline-offset-[0.3em] decoration-2 decoration-primary',
                    current || inSection(link.path) ? 'here font-bold' : 'group-hover:underline',
                  )}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ApplyMenu mode={applyMode} onChange={changeApply} />
          <button
            type="button"
            className="lg:hidden flex w-11 h-11 -mr-2 items-center justify-center"
            onClick={() => {
              changeApply('closed');
              setMenuOpenedAt(mobileOpen ? null : location.key);
            }}
            ref={menuButtonRef}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden absolute left-0 right-0 top-full bg-surface border-y border-ink-black/15 max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain scroll-pb-36 sm:scroll-pb-0"
        >
          <div className="max-w-container mx-auto flex flex-col px-5 sm:px-8 pt-1 sm:pb-6">
            {navLinks.map((link) => {
              const current = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={current ? 'page' : undefined}
                  className="flex min-h-12 shrink-0 items-center border-b border-ink-black/10 last-of-type:border-b-0 font-display font-semibold text-[1.25rem]"
                >
                  <span className={cn('px-0.5', (current || inSection(link.path)) && 'here')}>{link.label}</span>
                </Link>
              );
            })}
            {/* Stuck to the bottom of the menu, so both are in view without scrolling. */}
            <div className="sticky bottom-0 flex flex-col gap-3 bg-surface pt-4 pb-5 sm:hidden">
              <Link to="/apply" aria-current={location.pathname === '/apply' ? 'page' : undefined} className="btn btn-solid">
                Apply as Student
              </Link>
              <Link to="/tutor" aria-current={location.pathname === '/tutor' ? 'page' : undefined} className="btn btn-outline">
                Apply as Tutor
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
