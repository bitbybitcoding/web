import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { OPEN_COOKIE_SETTINGS } from '../lib/cookieSettings';
import { cn } from '../lib/utils';

// Same keys as the previous site, so returning visitors aren't asked again.
const CONSENT_KEY = 'bbb_cookie_consent';
const PREFERENCES_KEY = 'bbb_cookie_preferences';

function hasChosen() {
  try {
    return localStorage.getItem(CONSENT_KEY) !== null;
  } catch {
    return false;
  }
}

/** Saved analytics choice, or null if there isn't a readable one. Older entries also hold an unused `marketing` flag. */
function readAnalyticsChoice(): boolean | null {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(PREFERENCES_KEY) ?? 'null');
    if (typeof saved !== 'object' || saved === null || !('analytics' in saved)) return null;
    return saved.analytics === true;
  } catch {
    return null;
  }
}

function saveChoice(analytics: boolean) {
  try {
    localStorage.setItem(CONSENT_KEY, 'true');
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ analytics }));
  } catch {
    // Storage is blocked: the choice still applies until the page is closed.
  }
}

/** index.html denies everything by default; this updates Google Analytics to match the visitor's choice. */
function applyConsent(analytics: boolean) {
  window.gtag?.('consent', 'update', { analytics_storage: analytics ? 'granted' : 'denied' });
}

const buttonClass =
  'flex-1 font-label font-bold text-[13px] md:text-[14px] px-3 py-2.5 wiggly-border hard-shadow-sm hover-wiggle transition-all';

export function CookieConsent() {
  const [visible, setVisible] = useState(() => !hasChosen());
  const [managing, setManaging] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const panelHeadingRef = useRef<HTMLHeadingElement>(null);

  // Re-apply a returning visitor's saved choice.
  useEffect(() => {
    const saved = hasChosen() ? readAnalyticsChoice() : null;
    if (saved !== null) applyConsent(saved);
  }, []);

  // "Cookie settings" in the footer reopens the panel, so a choice can be changed later.
  useEffect(() => {
    const open = () => {
      setAnalytics(readAnalyticsChoice() ?? false);
      setManaging(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
  }, []);

  // The button that opened the panel is gone, so move focus into the panel.
  useEffect(() => {
    if (managing) panelHeadingRef.current?.focus();
  }, [managing]);

  const choose = (allowAnalytics: boolean) => {
    saveChoice(allowAnalytics);
    applyConsent(allowAnalytics);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <section
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-5 md:bottom-6 md:left-auto md:right-6 md:w-[440px] z-[60] bg-surface wiggly-border hard-shadow overflow-hidden"
    >
      <div className="max-h-[42vh] md:max-h-[80vh] overflow-y-auto p-4 md:p-6">
        {!managing ? (
          <>
            <div className="flex items-start gap-3 mb-3 md:mb-4">
              <Cookie className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display font-bold text-ink-black text-[16px] md:text-[18px] mb-1">
                  But first, cookies...
                </h2>
                <p className="text-on-surface-variant text-[13px] md:text-[14px] leading-relaxed">
                  We&apos;d like to use Google Analytics cookies to see how the site is used. They stay off unless you
                  accept.{' '}
                  <Link to="/privacy" className="text-primary underline hover:text-tertiary">
                    Read our Privacy Policy
                  </Link>
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => choose(false)} className={cn(buttonClass, 'bg-primary text-on-primary')}>
                Reject non-essential
              </button>
              <button type="button" onClick={() => choose(true)} className={cn(buttonClass, 'bg-primary text-on-primary')}>
                Accept all
              </button>
            </div>
            <button
              type="button"
              onClick={() => setManaging(true)}
              className="block mx-auto mt-3 py-1 font-label font-bold text-[13px] text-primary underline hover:text-tertiary"
            >
              Manage preferences
            </button>
          </>
        ) : (
          <>
            <h2
              ref={panelHeadingRef}
              tabIndex={-1}
              className="font-display font-bold text-ink-black text-[16px] md:text-[18px] mb-2 px-1 outline-none"
            >
              Cookie preferences
            </h2>
            <div className="flex items-start justify-between gap-4 px-1 py-3 border-b-2 border-ink-black/10">
              <div>
                <h3 className="font-label font-bold text-ink-black text-[14px]">Essential</h3>
                <p className="text-on-surface-variant text-[13px] leading-snug">
                  Needed for the site to work, such as remembering this choice.
                </p>
              </div>
              <span className="flex-shrink-0 bg-bit-green text-ink-black font-label font-bold text-[12px] px-2 py-0.5 wiggly-border-thin">
                Always on
              </span>
            </div>
            <div className="flex items-start justify-between gap-4 px-1 py-3 mb-2">
              <div>
                <h3 id="cookie-analytics-label" className="font-label font-bold text-ink-black text-[14px]">
                  Analytics
                </h3>
                <p id="cookie-analytics-description" className="text-on-surface-variant text-[13px] leading-snug">
                  Google Analytics, to help us understand how visitors use the site.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={analytics}
                aria-labelledby="cookie-analytics-label"
                aria-describedby="cookie-analytics-description"
                onClick={() => setAnalytics((on) => !on)}
                className={cn(
                  'relative flex-shrink-0 w-14 h-8 rounded-full border-2 border-ink-black transition-colors',
                  analytics ? 'bg-primary' : 'bg-surface-dim',
                )}
              >
                <span
                  className={cn(
                    'absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-surface border-2 border-ink-black transition-transform',
                    analytics && 'translate-x-6',
                  )}
                />
              </button>
            </div>
            <div className="flex gap-3 pb-1 pr-1">
              <button
                type="button"
                onClick={() => setManaging(false)}
                className={cn(buttonClass, 'bg-surface text-ink-black')}
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => choose(analytics)}
                className={cn(buttonClass, 'bg-primary text-on-primary')}
              >
                Save preferences
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
