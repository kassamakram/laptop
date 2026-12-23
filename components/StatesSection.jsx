'use client';

import { useState } from 'react';
import { US_STATES } from '../data/benefitsData';
import { sendWebsiteForm } from '../lib/emailjs';

export default function StatesSection({ onGoState }) {
  const [sideState, setSideState] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = sideState.trim();
    const matched = US_STATES.find(s => s.toLowerCase() === trimmed.toLowerCase());
    if (!matched) {
      setErrorMsg('Please choose a listed state');
      return;
    }
    setErrorMsg('');
    await sendWebsiteForm('State Finder', e.currentTarget).catch((error) => console.error('EmailJS submission failed:', error));
    window.location.href = `/state/?state=${encodeURIComponent(matched)}`;
  };

  return (
    <section className="section soft" id="states">
      <div className="container state-layout">
        <div className="state-copy reveal">
          <div className="overline">Start Local</div>
          <h2>See What Assistance Is Available in <span style={{ color: 'var(--teal)' }}>Your State</span></h2>
          <p>Look into the benefits, assistance programs and helpful resources based on where you live.</p>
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
            <span className="eyebrow-tag">Select Your State</span>
            <h3>Assistance programs based on where you live</h3>
            <p>See benefits, assistance programs and helpful resources for your state.</p>
            <button
              className="btn btn-primary btn-small"
              type="button"
              onClick={() => {
                const input = document.getElementById('sideState');
                if (input) input.focus();
              }}
            >
              Select Your State →
            </button>
          </div>
        </div>

        <form className="state-finder card reveal" id="sideFinder" onSubmit={handleSubmit}>
          <h3>Select Your State</h3>
          <div className="field">
            <label htmlFor="sideState">Select your state</label>
            <input
              id="sideState"
              name="state"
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
            Select Your State →
          </button>
        </form>
      </div>
    </section>
  );
}
