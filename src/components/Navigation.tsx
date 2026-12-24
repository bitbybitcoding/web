import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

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
  const [scrolled, setScrolled] = useState(false);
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
      className={`sticky top-0 left-0 right-0 z-50 bg-surface border-b-2 border-ink-black transition-shadow duration-300 ${
        scrolled ? 'shadow-hard-sm' : 'shadow-none'
      }`}
    >
      <div className="flex justify-between items-center px-4 sm:px-6 py-4 max-w-container mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0 whitespace-nowrap font-display text-[18px] sm:text-headline-md font-bold text-ink-black hover-wiggle">
          <img src="/assets/logo.webp" alt="" width={40} height={40} className="w-10 h-10 -my-2 -ml-1.5" />
          <span className="hidden sm:inline lg:hidden xl:inline">Bit by Bit Coding</span>
          <span className="sm:hidden lg:inline xl:hidden">BbB Coding</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-8 mx-6 whitespace-nowrap font-label text-[14px] font-bold">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`transition-colors hover:text-primary ${
                location.pathname === link.path
                  ? 'text-primary border-b-2 border-primary font-bold'
                  : 'text-ink-black'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3 md:gap-4">
          <Link
            to="/apply"
            className="bg-primary text-on-primary font-label font-bold text-[13px] md:text-[14px] px-4 md:px-6 py-2 whitespace-nowrap wiggly-border hard-shadow hover-wiggle hidden sm:block"
          >
            Apply Now
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden text-ink-black hover:text-primary transition-colors p-1"
            onClick={() => setMenuOpenedAt(mobileOpen ? null : location.key)}
            ref={menuButtonRef}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-menu" className="lg:hidden bg-surface border-t-2 border-ink-black absolute left-0 right-0 shadow-hard-sm max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain">
          <div className="flex flex-col px-4 sm:px-6 py-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-label text-[15px] md:text-[16px] font-bold py-3 border-b border-ink-black/10 last:border-0 ${
                  location.pathname === link.path ? 'text-primary' : 'text-ink-black'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/apply"
              className="bg-primary text-on-primary font-label font-bold text-[14px] px-6 py-3 wiggly-border text-center mt-3"
            >
              Apply Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
