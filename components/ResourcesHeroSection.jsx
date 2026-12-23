'use client';

import { useState } from 'react';
import { US_STATES } from '../data/benefitsData';
import { sendWebsiteForm } from '../lib/emailjs';

export default function ResourcesHeroSection({ onGoState }) {
  const [stateInput, setStateInput] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = stateInput.trim();
    const matched = US_STATES.find(s => s.toLowerCase() === trimmed.toLowerCase());
    if (matched) {
      onGoState && onGoState(matched);
    } else if (trimmed) {
      onGoState && onGoState(trimmed);
    } else {
      onGoState && onGoState('California');
    }
    await sendWebsiteForm('Resources State Finder', e.currentTarget).catch((error) => console.error('EmailJS submission failed:', error));
  };

  return (
    <section className="resources-hero">
      <div className="hero-content">
        {/* Left Content */}
        <div className="hero-left">
          <div className="eyebrow">
            <span className="dot"></span>
            YOUR NEXT STEP, MADE SIMPLE
          </div>

          <h1>
            Helpful resources start
            <span>with your state.</span>
          </h1>

          <p className="hero-description">
            Find clearer information on food, healthcare, housing, education
            and other assistance in your area — all in one place.
          </p>

          <div className="features">
            <div><span>✓</span> No account required</div>
            <div><span>✓</span> State-specific guides</div>
            <div><span>✓</span> Independent information</div>
          </div>
        </div>

        {/* Right Search Card */}
        <div className="hero-right">
          <form className="resource-card" onSubmit={handleSubmit}>
            <div className="card-heading">
              <div className="location-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 10C20 15 12 22 12 22S4 15 4 10a8 8 0 1 1 16 0Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>

              <div>
                <h3>Find resources near you</h3>
                <p>Choose a state to explore your options</p>
              </div>
            </div>

            <label htmlFor="resource-state-input">Your state</label>

            <div className="search-box">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" />
              </svg>

              <input
                type="text"
                id="resource-state-input"
                name="state"
                placeholder="Search your state..."
                value={stateInput}
                onChange={(e) => setStateInput(e.target.value)}
              />
            </div>

            <button className="explore-btn" type="submit">
              Explore State Resources
              <span>↗</span>
            </button>

            <p className="disclaimer">
              Informational resources only — not an application or eligibility determination.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
