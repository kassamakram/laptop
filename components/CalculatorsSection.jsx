'use client';

export default function CalculatorsSection({ onShowToast }) {
  return (
    <section className="section" id="calculators">
      <div className="container">
        <div className="section-head">
          <div className="overline">Tools &amp; Estimates</div>
          <h2>Use Calculators For Clarity</h2>
          <p>Use calculators to estimate income levels, check potential benefit eligibility and plan education expenses. These tools offer general estimates not official eligibility decisions.</p>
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
            <h3>Benefit Eligibility Checker</h3>
            <p>Explore which assistance programs you may qualify for based on your household details, income and other eligibility factors.</p>
            <div className="tool-bottom">
              <button
                className="btn btn-primary"
                onClick={() => onShowToast && onShowToast('Benefit Eligibility Checker is a UI preview; it does not make an official eligibility decision.')}
              >
                Try Eligibility Checker →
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
              <span className="eyebrow-tag">Estimate only</span>
            </div>
            <h3>Income &amp; Poverty Level Calculator</h3>
            <p>Estimate your household&apos;s income as a percentage of the Federal Poverty Level and understand how it relates to income based assistance requirements.</p>
            <div className="tool-bottom">
              <button
                className="btn btn-outline"
                onClick={() => onShowToast && onShowToast('Income calculator is a UI preview; it does not make an official eligibility decision.')}
              >
                Calculate Income Level →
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
              <span className="eyebrow-tag">Estimate only</span>
            </div>
            <h3>Education Cost Calculator</h3>
            <p>Estimate your education expenses, account for grants and scholarships and understand how much funding you may still need.</p>
            <div className="tool-bottom">
              <button
                className="btn btn-outline"
                onClick={() => onShowToast && onShowToast('Education cost calculator is a UI preview; it does not make an official eligibility decision.')}
              >
                Estimate Education Costs →
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
