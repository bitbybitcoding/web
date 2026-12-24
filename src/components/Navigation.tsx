import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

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
                    current ? 'here font-bold' : 'group-hover:underline',
                  )}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/apply" className="btn btn-solid min-h-11 px-5 py-2 text-base hidden sm:inline-flex">
            Apply
          </Link>
          <button
            type="button"
            className="lg:hidden flex w-11 h-11 -mr-2 items-center justify-center"
            onClick={() => setMenuOpenedAt(mobileOpen ? null : location.key)}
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
          className="lg:hidden absolute left-0 right-0 top-full bg-surface border-y border-ink-black/15 max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain"
        >
          <div className="max-w-container mx-auto flex flex-col px-5 sm:px-8 pt-1 pb-6">
            {navLinks.map((link) => {
              const current = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={current ? 'page' : undefined}
                  className="flex min-h-14 shrink-0 items-center border-b border-ink-black/10 font-display font-semibold text-[1.375rem]"
                >
                  <span className={cn('px-0.5', current && 'here')}>{link.label}</span>
                </Link>
              );
            })}
            <Link to="/apply" className="btn btn-solid shrink-0 mt-5 sm:hidden">
              Apply
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
