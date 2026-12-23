'use client';

import { useState } from 'react';
import { US_STATES } from '../data/benefitsData';
import { sendWebsiteForm } from '../lib/emailjs';

export default function Hero({ onGoState, onSearch, onGoHome }) {
  const [selectedState, setSelectedState] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = selectedState.trim();
    const matchedState = US_STATES.find(s => s.toLowerCase() === trimmed.toLowerCase());

    if (!matchedState) {
      setValidationError('Please choose a listed state');
      return;
    }
    setValidationError('');
    await sendWebsiteForm('State and Benefits Finder', e.currentTarget).catch((error) => console.error('EmailJS submission failed:', error));

    const stateParam = encodeURIComponent(matchedState);
    if (selectedCategory) {
      window.location.href = `/programs/?category=${encodeURIComponent(selectedCategory)}&state=${stateParam}`;
      return;
    }
    window.location.href = `/state/?state=${stateParam}`;
  };

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="reveal">
          <div className="overline">Benefits Made Clear</div>
          <h1>
            Find Benefits That Match <span style={{ color: 'var(--teal-deep)' }}>Your Needs</span>
          </h1>
          <p>
            Stay updated with government benefits, food assistance, healthcare support, education
            programs and technology resources. Understand basic requirements, compare available
            options and find useful next steps.
          </p>
          <div className="hero-action">
            <a
              href="/find-benefits-you-may-qualify/"
              className="btn btn-primary"
            >
              Available Benefits <span>→</span>
            </a>
            <a
              href="/state/"
              className="btn btn-outline"
            >
              Browse By State ↗
            </a>
          </div>
        </div>

        <div className="finder-shell reveal">
          <div className="finder-orbit" aria-hidden="true"></div>
          <div className="finder-chip">
            <svg className="icon-inline">
              <use href="#i-pin" />
            </svg>
            Start Local
          </div>
          <form className="finder-card" id="heroFinder" onSubmit={handleSubmit}>
            <span className="overline">Start Local</span>
            <h2>See What Assistance Is Available in Your State</h2>
            <p>Look into the benefits, assistance programs and helpful resources based on where you live.</p>

            <div className="field">
              <label htmlFor="heroState">Your state</label>
              <input
                id="heroState"
                name="state"
                list="heroStateChoices"
                required
                autoComplete="off"
                placeholder="Search or select a state"
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  if (validationError) setValidationError('');
                }}
              />
              <datalist id="heroStateChoices">
                {US_STATES.map((st) => (
                  <option key={st} value={st} />
                ))}
              </datalist>
              {validationError && (
                <p style={{ color: '#dc2626', fontSize: '12px', marginTop: '6px' }}>{validationError}</p>
              )}
            </div>

            <div className="field">
              <label htmlFor="heroCategory">
                What do you need help with? <span className="muted" style={{ fontWeight: 400 }}>(optional)</span>
              </label>
              <select
                name="category"
                id="heroCategory"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All assistance categories</option>
                <option value="Food">Food &amp; grocery</option>
                <option value="Health">Health coverage</option>
                <option value="Cash">Cash &amp; disability</option>
                <option value="Energy">Utility &amp; energy</option>
                <option value="Technology">Technology assistance</option>
              </select>
            </div>

            <button className="btn btn-primary" type="submit">
              Select Your State <span>→</span>
            </button>

            <div className="disclaimer">
              <svg>
                <use href="#i-shield" />
              </svg>
              <span>Explore information for your location. This is not an application or eligibility decision.</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
