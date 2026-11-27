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
            <div className="overline">Behind every guide</div>
            <h2 id="editorialHeading">
              Clarity you can <span>trace.</span><br />
              Information you can <span>understand.</span>
            </h2>
          </div>
          <p>
            Discover how a benefits guide should connect plain-language explanations with identifiable sources,
            meaningful reviews, and a clear way to request corrections.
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
                  <strong>Start with sources</strong>
                  <small>Identify official program details</small>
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
                  <strong>Explain with care</strong>
                  <small>Make details easy to follow</small>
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
                  <small>Check dates and limitations</small>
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
                  <small>Invite and address feedback</small>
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

        <div className="ed-bottom reveal">
          <div className="ed-bottom-intro">
            <span className="ed-mini-kicker">TRANSPARENT BY DESIGN</span>
            <h3>
              People and accountability,<br />
              <em>not anonymous claims.</em>
            </h3>
          </div>
          <div className="ed-bottom-card">
            <span className="ed-bottom-icon" aria-hidden="true">◎</span>
            <div>
              <h4>Contributor profiles</h4>
              <p>Published guides should identify real writers and qualified reviewers, including their roles and experience.</p>
              <span className="ed-pending">Contributor directory — awaiting verified profiles</span>
            </div>
          </div>
          <div className="ed-bottom-card">
            <span className="ed-bottom-icon" aria-hidden="true">✎</span>
            <div>
              <h4>Corrections &amp; feedback</h4>
              <p>Spot an issue? A clear corrections pathway lets visitors point us to information that needs another look.</p>
              <a href="mailto:hello@example.com?subject=Guide%20correction">
                How corrections work <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
