'use client';

import { useState } from 'react';
import { US_STATES } from '../data/benefitsData';

export default function Hero({ onGoState, onSearch, onGoHome }) {
  const [selectedState, setSelectedState] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = selectedState.trim();
    const matchedState = US_STATES.find(s => s.toLowerCase() === trimmed.toLowerCase());

    if (!matchedState) {
      setValidationError('Please choose a listed state');
      return;
    }
    setValidationError('');

    if (selectedCategory) {
      onSearch && onSearch('', selectedCategory, matchedState);
    } else {
      onGoState && onGoState(matchedState);
    }
  };

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="reveal">
          <div className="overline">Explore resources with confidence</div>
          <h1>
            Find Benefits and Assistance <span style={{ color: 'var(--teal-deep)' }}>That Fit Your Needs.</span>
          </h1>
          <p>
            Explore food assistance, health coverage, education funding, utility help, and affordable technology
            resources — with clear explanations and useful next steps.
          </p>
          <div className="hero-action">
            <a
              href="#categories"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onGoHome && onGoHome('categories');
              }}
            >
              Explore Benefits <span>→</span>
            </a>
            <a
              href="#states"
              className="btn btn-outline"
              onClick={(e) => {
                e.preventDefault();
                onGoHome && onGoHome('states');
              }}
            >
              Browse by State ↗
            </a>
          </div>
          <div className="trustmini">
            <span>
              <svg>
                <use href="#i-shield" />
              </svg>
              Independent guidance
            </span>
            <span>
              <svg>
                <use href="#i-file" />
              </svg>
              Clearly labeled resources
            </span>
            <span>
              <svg>
                <use href="#i-heart" />
              </svg>
              No account required
            </span>
          </div>
        </div>

        <div className="finder-shell reveal">
          <div className="finder-orbit" aria-hidden="true"></div>
          <div className="finder-chip">
            <svg className="icon-inline">
              <use href="#i-pin" />
            </svg>
            Start with your location
          </div>
          <form className="finder-card" id="heroFinder" onSubmit={handleSubmit}>
            <span className="overline">Your starting point</span>
            <h2>Where would you like to start?</h2>
            <p>Get a more useful starting list by telling us where you live.</p>

            <div className="field">
              <label htmlFor="heroState">Your state</label>
              <input
                id="heroState"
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
                id="heroCategory"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All assistance categories</option>
                <option value="Food">Food &amp; grocery</option>
                <option value="Health">Health coverage</option>
                <option value="Cash">Cash &amp; disability</option>
                <option value="Energy">Utility &amp; energy</option>
                <option value="Education">Education funding</option>
                <option value="Technology">Technology assistance</option>
              </select>
            </div>

            <button className="btn btn-primary" type="submit">
              Find Resources <span>→</span>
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
