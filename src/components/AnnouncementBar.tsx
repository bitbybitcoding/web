import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Sparkles } from 'lucide-react';
import { currentTerm, nextTerm } from '../data/currentTerm';

// Re-show the bar whenever the next term or its registration status changes.
const DISMISS_KEY = `bbb-announcement-dismissed:${nextTerm?.name ?? 'none'}:${nextTerm?.registration ?? 'none'}`;

function announcement(): { text: string; cta: string } {
  const cta = 'Get notified';
  if (!nextTerm) {
    return { text: `${currentTerm.name} is underway. Be the first to hear about the next term!`, cta };
  }
  const { name, course, weeks, startMonth, registration } = nextTerm;
  switch (registration) {
    case 'open':
      return {
        text: `Sign-ups are open for ${name}: our ${weeks}-week ${course} course, starting ${startMonth}!`,
        cta: 'Register now',
      };
    case 'upcoming':
      return { text: `${name}, our ${weeks}-week ${course} course, starts ${startMonth}. Sign-ups open soon!`, cta };
    case 'full':
      return { text: `${name} (starting ${startMonth}) is full. Be the first to hear about the next term!`, cta };
    default:
      return { text: `Registration for ${name} has closed. Be the first to hear about the next term!`, cta };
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
  const { text, cta } = announcement();

  return (
    <div className="bg-primary text-on-primary relative z-50">
      <div className="max-w-container mx-auto pl-4 pr-11 sm:px-12 py-2.5 md:py-3 flex items-center justify-center gap-2 md:gap-3 text-[12px] md:text-[14px] font-label font-bold">
        <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4 text-bit-green flex-shrink-0" aria-hidden="true" />
        <span className="text-center">
          {text}{' '}
          <Link to="/apply" className="underline text-bit-green hover:text-bit-green/80 ml-1 whitespace-nowrap">
            {cta} <span aria-hidden="true">→</span>
          </Link>
        </span>
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-1.5 md:right-3 top-1/2 -translate-y-1/2 p-2 text-on-primary/70 hover:text-on-primary transition-colors"
          aria-label="Close announcement"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
