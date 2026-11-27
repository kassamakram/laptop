'use client';

export default function CalculatorsSection({ onShowToast }) {
  return (
    <section className="section" id="calculators">
      <div className="container">
        <div className="section-head">
          <div className="overline">Tools and estimates</div>
          <h2>Calculators &amp; useful planning tools.</h2>
          <p>Explore what an estimate can tell you before you begin. Tools do not determine final program eligibility.</p>
        </div>
        <div className="tools-grid">
          <article className="tool-card card lift reveal">
            <div className="tool-top">
              <span className="icon-square">
                <svg>
                  <use href="#i-calc" />
                </svg>
              </span>
              <span className="eyebrow-tag">Estimate only</span>
            </div>
            <h3>SNAP Benefit Estimator</h3>
            <p>Explore how household circumstances and income may affect potential SNAP benefits.</p>
            <div className="tool-steps">
              <span><i>1</i>Location</span>
              <span><i>2</i>Household</span>
              <span><i>3</i>Financial details</span>
              <span><i>4</i>Review</span>
            </div>
            <div className="tool-bottom">
              <button
                className="btn btn-primary"
                onClick={() => onShowToast && onShowToast('SNAP estimator is a UI preview; no benefit calculation is connected.')}
              >
                Start SNAP Estimate →
              </button>
            </div>
          </article>

          <article className="tool-card card lift reveal">
            <div className="tool-top">
              <span className="icon-square">
                <svg>
                  <use href="#i-heart" />
                </svg>
              </span>
              <span className="eyebrow-tag">Informational</span>
            </div>
            <h3>Health Coverage Explorer</h3>
            <p>Review common coverage pathways and which factors might matter for eligibility.</p>
            <div className="tool-steps">
              <span><i>1</i>State</span>
              <span><i>2</i>Household</span>
              <span><i>3</i>Options</span>
            </div>
            <div className="tool-bottom">
              <button
                className="btn btn-outline"
                onClick={() => onShowToast && onShowToast('Health coverage explorer is a UI preview.')}
              >
                Explore Coverage →
              </button>
            </div>
          </article>

          <article className="tool-card card lift reveal">
            <div className="tool-top">
              <span className="icon-square">
                <svg>
                  <use href="#i-file" />
                </svg>
              </span>
              <span className="eyebrow-tag">Planning tool</span>
            </div>
            <h3>Budget &amp; Benefits Planner</h3>
            <p>Organize important household expenses, questions, and potential support categories.</p>
            <div className="tool-steps">
              <span><i>1</i>Needs</span>
              <span><i>2</i>Expenses</span>
              <span><i>3</i>Plan</span>
            </div>
            <div className="tool-bottom">
              <button
                className="btn btn-outline"
                onClick={() => onShowToast && onShowToast('Budget planner is a UI preview.')}
              >
                Preview Planner →
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
