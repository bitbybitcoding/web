import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Sparkles } from 'lucide-react';
import { currentTerm, nextTerm, isRegistrationOpen } from '../data/currentTerm';

// Re-show the bar whenever the term or its registration status changes.
const DISMISS_KEY = `bbb-announcement-dismissed:${currentTerm.name}:${currentTerm.registration}`;

function announcement() {
  if (isRegistrationOpen) {
    return {
      text: `🎉 Sign-ups are open for ${currentTerm.name}: our ${currentTerm.weeks}-week ${currentTerm.course} course!`,
      cta: 'Register now →',
    };
  }
  const status =
    currentTerm.registration === 'full'
      ? `${currentTerm.name} is full and underway!`
      : `Registration for ${currentTerm.name} has closed.`;
  const next = nextTerm ? ` ${nextTerm.name} is expected in ${nextTerm.expected}.` : '';
  return { text: `${status}${next}`, cta: 'Get notified →' };
}

export function AnnouncementBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(DISMISS_KEY);
      if (!dismissed) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const handleClose = () => {
    try {
      localStorage.setItem(DISMISS_KEY, Date.now().toString());
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;
  const { text, cta } = announcement();

  return (
    <div className="bg-primary text-on-primary relative z-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 py-2.5 md:py-3 flex items-center justify-center gap-2 md:gap-3 text-[12px] md:text-[14px] font-label font-bold">
        <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4 text-bit-green flex-shrink-0" />
        <span className="text-center">
          {text}{' '}
          <Link to="/apply" className="underline text-bit-green hover:text-bit-green/80 ml-1 whitespace-nowrap">
            {cta}
          </Link>
        </span>
        <button
          onClick={handleClose}
          className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-on-primary/70 hover:text-on-primary transition-colors"
          aria-label="Close announcement"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
