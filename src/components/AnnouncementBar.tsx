import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { currentTerm, nextTerm } from '../data/currentTerm';

// Re-show the bar whenever the next term, its registration status or its interest form changes.
const DISMISS_KEY = `bbb-announcement-dismissed:${nextTerm?.name ?? 'none'}:${nextTerm?.registration ?? 'none'}:${nextTerm?.interestFormId ?? 'none'}`;

interface Announcement {
  text: string;
  cta: string;
  /** External link; without it the link goes to the Apply page. */
  href?: string;
}

function announcement(): Announcement {
  const later = 'Hear about the next term';
  if (!nextTerm) return { text: `${currentTerm.name} is underway.`, cta: later };

  const { name, startMonth, registration, interestFormId } = nextTerm;
  if (interestFormId && (registration === 'open' || registration === 'upcoming')) {
    return {
      text: `${name} ${registration === 'open' ? 'starts' : 'is expected'} in ${startMonth}.`,
      cta: 'Register your interest',
      href: `https://tally.so/r/${interestFormId}`,
    };
  }
  switch (registration) {
    case 'open':
      return { text: `Sign-ups for ${name} are open.`, cta: `Apply for ${name}` };
    case 'upcoming':
      return { text: `${name} is expected in ${startMonth}.`, cta: 'Get notified' };
    case 'full':
      return { text: `${name} is full.`, cta: later };
    default:
      return { text: `Sign-ups for ${name} have closed.`, cta: later };
  }
}

function isDismissed() {
  try {
    return localStorage.getItem(DISMISS_KEY) !== null;
  } catch {
    return false;
  }
}

export function AnnouncementBar() {
  const [visible, setVisible] = useState(() => !isDismissed());

  const handleClose = () => {
    try {
      localStorage.setItem(DISMISS_KEY, Date.now().toString());
    } catch {
      // Storage is blocked: the bar just comes back on the next visit.
    }
    setVisible(false);
  };

  if (!visible) return null;
  const { text, cta, href } = announcement();
  const linkClass = 'link text-bit-green inline-block py-1';

  return (
    <div className="bg-ink-black text-white on-dark">
      <div className="max-w-container mx-auto pl-5 sm:pl-8 pr-2 sm:pr-5 flex items-center gap-3">
        <p className="type-small flex-1 py-2">
          {text}{' '}
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {cta}
            </a>
          ) : (
            <Link to="/apply" className={linkClass}>
              {cta}
            </Link>
          )}
        </p>
        <button
          type="button"
          onClick={handleClose}
          className="flex w-11 h-11 shrink-0 items-center justify-center text-white/80 hover:text-white"
          aria-label="Close announcement"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
