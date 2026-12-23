'use client';

import { useEffect, useState } from 'react';

const CONSENT_KEY = 'fbi-cookie-consent';

export default function SiteUtilities() {
  const [showConsent, setShowConsent] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    try {
      const savedConsent = window.localStorage.getItem(CONSENT_KEY);
      if (!savedConsent) setShowConsent(true);
      else {
        const consent = JSON.parse(savedConsent);
        setAnalytics(Boolean(consent.analytics));
        setAdvertising(Boolean(consent.advertising));
      }
    } catch {
      setShowConsent(true);
    }

    const handleScroll = () => setShowTopButton(window.scrollY > 320);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const saveConsent = (preferences) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify({
        ...preferences,
        essential: true,
        updatedAt: new Date().toISOString(),
      }));
    } catch {}
    setShowConsent(false);
    setShowPreferences(false);
  };

  const acceptAll = () => saveConsent({ analytics: true, advertising: true });
  const rejectOptional = () => saveConsent({ analytics: false, advertising: false });

  return (
    <>
      {showConsent && (
        <section className="cookie-consent" aria-label="Cookie consent">
          <div className="cookie-consent-main">
            <div className="cookie-consent-copy">
              <div className="cookie-consent-title">
                <span aria-hidden="true">🍪</span>
                <strong>Your privacy, your choice</strong>
              </div>
              <p>
                Choose whether we may use optional analytics, functional and advertising cookies.
                Essential cookies remain enabled.
              </p>
            </div>

            <div className="cookie-consent-actions">
              <button type="button" className="cookie-button cookie-button-outline" onClick={rejectOptional}>
                Reject Optional
              </button>
              <button
                type="button"
                className="cookie-button cookie-button-outline"
                onClick={() => setShowPreferences((open) => !open)}
                aria-expanded={showPreferences}
              >
                Customize
              </button>
              <button type="button" className="cookie-button cookie-button-primary" onClick={acceptAll}>
                Accept All
              </button>
            </div>
          </div>

          {showPreferences && (
            <div className="cookie-preferences">
              <label>
                <span>
                  <strong>Essential</strong>
                  <small>Required for core website functionality.</small>
                </span>
                <input type="checkbox" checked disabled aria-label="Essential cookies" />
              </label>
              <label>
                <span>
                  <strong>Analytics</strong>
                  <small>Help us understand how visitors use our website.</small>
                </span>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(event) => setAnalytics(event.target.checked)}
                  aria-label="Analytics cookies"
                />
              </label>
              <label>
                <span>
                  <strong>Advertising</strong>
                  <small>Allow optional advertising and measurement cookies.</small>
                </span>
                <input
                  type="checkbox"
                  checked={advertising}
                  onChange={(event) => setAdvertising(event.target.checked)}
                  aria-label="Advertising cookies"
                />
              </label>
              <button
                type="button"
                className="cookie-button cookie-button-primary cookie-save"
                onClick={() => saveConsent({ analytics, advertising })}
              >
                Save preferences
              </button>
            </div>
          )}
        </section>
      )}

      <button
        type="button"
        className={`back-to-top ${showTopButton ? 'show' : ''}`}
        aria-label="Back to top"
        title="Back to top"
        onClick={() => window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
        </svg>
      </button>
    </>
  );
}
