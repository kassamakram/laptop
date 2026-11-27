'use client';

import { useState } from 'react';
import { US_STATES } from '../data/benefitsData';

export default function StatesSection({ onGoState }) {
  const [sideState, setSideState] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = sideState.trim();
    const matched = US_STATES.find(s => s.toLowerCase() === trimmed.toLowerCase());
    if (!matched) {
      setErrorMsg('Please choose a listed state');
      return;
    }
    setErrorMsg('');
    onGoState && onGoState(matched);
  };

  return (
    <section className="section soft" id="states">
      <div className="container state-layout">
        <div className="state-copy reveal">
          <div className="overline">Across the U.S.</div>
          <h2>Benefits by <span style={{ color: 'var(--teal)' }}>state.</span></h2>
          <p>Benefit names, application rules, and resources can vary by state. Start with a location-specific hub.</p>
          <div className="checks">
            <span><b>✓</b>Programs and resources for your state</span>
            <span><b>✓</b>Guides and official agency links</span>
            <span><b>✓</b>Helpful next steps and application guidance</span>
          </div>
        </div>

        <div className="state-feature card lift reveal">
          <div className="photo">
            <img
              src="https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800&q=85&fit=crop"
              alt="California city and palm trees"
              loading="lazy"
            />
          </div>
          <div>
            <span className="eyebrow-tag">Featured state preview</span>
            <h3>Benefits and Assistance in California</h3>
            <div className="checks">
              <span><b>✓</b>Food, health, and household support</span>
              <span><b>✓</b>Program explanations and categories</span>
            </div>
            <button
              className="btn btn-primary btn-small"
              onClick={() => onGoState && onGoState('California')}
            >
              Explore California →
            </button>
          </div>
        </div>

        <form className="state-finder card reveal" id="sideFinder" onSubmit={handleSubmit}>
          <h3>Find your state</h3>
          <div className="field">
            <label htmlFor="sideState">Select your state</label>
            <input
              id="sideState"
              list="sideStateChoices"
              required
              autoComplete="off"
              placeholder="Start typing a state"
              value={sideState}
              onChange={(e) => {
                setSideState(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
            />
            <datalist id="sideStateChoices">
              {US_STATES.map((st) => (
                <option key={st} value={st} />
              ))}
            </datalist>
            {errorMsg && (
              <p style={{ color: '#dc2626', fontSize: '12px', marginTop: '6px' }}>{errorMsg}</p>
            )}
          </div>
          <button className="btn btn-outline" type="submit">
            Open State Resources →
          </button>
          <p className="prototype-note">Preview hub currently demonstrates California only.</p>
        </form>
      </div>
    </section>
  );
}
