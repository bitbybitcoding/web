import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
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

const buttonClass = 'btn flex-1 min-h-11 px-2 py-2 text-[0.9375rem] whitespace-nowrap';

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
      className="fixed bottom-3 left-3 right-3 md:bottom-6 md:left-auto md:right-6 md:w-[440px] z-[60] bg-white text-ink-black border-2 border-ink-black"
    >
      <div className="max-h-[70dvh] md:max-h-[80vh] overflow-y-auto p-4 md:p-6">
        {!managing ? (
          <>
            <h2 className="type-item">But first, cookies...</h2>
            <p className="type-small muted mt-2 mb-4">
              We&apos;d like to use Google Analytics cookies to see how the site is used. They stay off unless you
              accept.{' '}
              <Link to="/privacy" className="link">
                Read our Privacy Policy
              </Link>
            </p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => choose(false)} className={cn(buttonClass, 'btn-solid')}>
                Reject non-essential
              </button>
              <button type="button" onClick={() => choose(true)} className={cn(buttonClass, 'btn-solid')}>
                Accept all
              </button>
            </div>
            <button type="button" onClick={() => setManaging(true)} className="link type-small mt-2 min-h-11">
              Manage preferences
            </button>
          </>
        ) : (
          <>
            <h2 ref={panelHeadingRef} tabIndex={-1} className="type-item mb-2 outline-none">
              Cookie preferences
            </h2>
            <div className="flex items-start justify-between gap-4 py-3 border-b border-ink-black/15">
              <div>
                <h3 className="font-bold text-base">Essential</h3>
                <p className="type-small muted">Needed for the site to work, such as remembering this choice.</p>
              </div>
              <span className="shrink-0 type-small font-bold">Always on</span>
            </div>
            <div className="flex items-start justify-between gap-4 py-3 mb-3">
              <div>
                <h3 id="cookie-analytics-label" className="font-bold text-base">
                  Analytics
                </h3>
                <p id="cookie-analytics-description" className="type-small muted">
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
                className="flex shrink-0 min-h-11 items-center"
              >
                <span
                  className={cn(
                    'flex w-14 h-8 p-1 border-2 border-ink-black transition-colors',
                    analytics ? 'bg-primary' : 'bg-white',
                  )}
                >
                  <span
                    className={cn(
                      'cut-square w-5 h-5 transition-transform',
                      analytics ? 'translate-x-6 bg-bit-green' : 'bg-ink-black',
                    )}
                  />
                </span>
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => setManaging(false)} className={cn(buttonClass, 'btn-outline')}>
                Back
              </button>
              <button type="button" onClick={() => choose(analytics)} className={cn(buttonClass, 'btn-solid')}>
                Save preferences
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
