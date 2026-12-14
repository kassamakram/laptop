'use client';

import { useState } from 'react';
import { EDITORIAL_CONTENT } from '../data/benefitsData';

export default function EditorialSection() {
  const stepKeys = ['sources', 'review', 'updates', 'corrections'];
  const [currentIdx, setCurrentIdx] = useState(0);

  const activeKey = stepKeys[currentIdx];
  const activeData = EDITORIAL_CONTENT[activeKey];

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % stepKeys.length);
  };

  return (
    <section className="section editorial-reimagined" id="editorial" aria-labelledby="editorialHeading">
      <div className="container ed-container">
        <div className="ed-top reveal">
          <div>
            <div className="overline">Our Editorial Approach</div>
            <h2 id="editorialHeading">
              How We Keep Our Information <span>Reliable</span>
            </h2>
          </div>
          <p>
            Understand how we research, explain, review and correct benefits information. Our approach
            connects clear guidance with identifiable sources, meaningful updates and reader feedback.
          </p>
        </div>

        <div className="ed-layout">
          <div className="ed-rail reveal" aria-label="Editorial workflow">
            <div className="ed-rail-label">OUR EDITORIAL APPROACH <span>01 — 04</span></div>
            <div className="ed-rail-steps" role="tablist" aria-label="Explore our editorial process" aria-orientation="vertical">
              <button
                className={`ed-step ${currentIdx === 0 ? 'active' : ''}`}
                type="button"
                id="ed-tab-sources"
                role="tab"
                aria-selected={currentIdx === 0}
                aria-controls="ed-panel"
                onClick={() => setCurrentIdx(0)}
              >
                <span className="ed-num">01</span>
                <span className="ed-step-copy">
                  <strong>Start with trusted sources</strong>
                  <small>Know where the information comes from</small>
                </span>
                <span className="ed-step-arrow" aria-hidden="true">↗</span>
              </button>

              <button
                className={`ed-step ${currentIdx === 1 ? 'active' : ''}`}
                type="button"
                id="ed-tab-review"
                role="tab"
                aria-selected={currentIdx === 1}
                aria-controls="ed-panel"
                onClick={() => setCurrentIdx(1)}
              >
                <span className="ed-num">02</span>
                <span className="ed-step-copy">
                  <strong>Explain in plain language</strong>
                  <small>Making it Easy to Digest</small>
                </span>
                <span className="ed-step-arrow" aria-hidden="true">↗</span>
              </button>

              <button
                className={`ed-step ${currentIdx === 2 ? 'active' : ''}`}
                type="button"
                id="ed-tab-updates"
                role="tab"
                aria-selected={currentIdx === 2}
                aria-controls="ed-panel"
                onClick={() => setCurrentIdx(2)}
              >
                <span className="ed-num">03</span>
                <span className="ed-step-copy">
                  <strong>Review for changes</strong>
                  <small>Help readers understand what may have changed</small>
                </span>
                <span className="ed-step-arrow" aria-hidden="true">↗</span>
              </button>

              <button
                className={`ed-step ${currentIdx === 3 ? 'active' : ''}`}
                type="button"
                id="ed-tab-corrections"
                role="tab"
                aria-selected={currentIdx === 3}
                aria-controls="ed-panel"
                onClick={() => setCurrentIdx(3)}
              >
                <span className="ed-num">04</span>
                <span className="ed-step-copy">
                  <strong>Make corrections clear</strong>
                  <small>Give readers a way to flag incorrect information</small>
                </span>
                <span className="ed-step-arrow" aria-hidden="true">↗</span>
              </button>
            </div>

            <div className="ed-progress">
              <div className="ed-progress-track">
                <span style={{ width: `${(currentIdx + 1) * 25}%` }}></span>
              </div>
              <p>
                <strong>{activeData.num}</strong> / 04 — Explore the process
              </p>
            </div>
          </div>

          <div className="ed-feature reveal" id="ed-panel" role="tabpanel" tabIndex={0}>
            <div className="ed-feature-head">
              <span className="ed-feature-chip">
                <span className="ed-pulse"></span> Editorial standard preview
              </span>
              <span className="ed-feature-index">STEP {activeData.num} / 04</span>
            </div>

            <div className="ed-feature-body">
              <div className="ed-feature-glyph" aria-hidden="true">{activeData.icon}</div>
              <h3>{activeData.title}</h3>
              <p>{activeData.description}</p>
              <div className="ed-detail-grid">
                {activeData.points.map((point, pIdx) => (
                  <div key={pIdx}>
                    <span>✓</span> {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="ed-feature-footer">
              <span>Independent information, not an official application</span>
              <button type="button" className="ed-next" onClick={handleNext}>
                Next step <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
