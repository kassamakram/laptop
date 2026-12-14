'use client';

export default function ApplicationSection({ onSearch }) {
  return (
    <section className="section" id="application">
      <div className="container">
        <div className="section-head">
          <div className="overline">4 Steps Checklist</div>
          <h2>Your Next Steps to Getting Benefits</h2>
          <p>Understand what to do before, during and after applying for benefits. Follow simple steps to prepare your information, submit an application and keep your benefits on track.</p>
        </div>
        <div className="steps-grid">
          <a
            href="#results"
            className="step-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('eligibility requirements');
            }}
          >
            <span className="num">01</span>
            <span className="icon-square">
              <svg>
                <use href="#i-file" />
              </svg>
            </span>
            <h3>Check the Requirements</h3>
            <p>Review the eligibility rules, income limits and other conditions for the benefit you want to apply for.</p>
            <span className="arrow">Check the Requirements →</span>
          </a>

          <a
            href="#results"
            className="step-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('documents');
            }}
          >
            <span className="num">02</span>
            <span className="icon-square">
              <svg>
                <use href="#i-edit" />
              </svg>
            </span>
            <h3>Gather Your Documents</h3>
            <p>Prepare the required details and documents such as proof of income, identity, address or household information.</p>
            <span className="arrow">Gather Your Documents →</span>
          </a>

          <a
            href="#results"
            className="step-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('application help');
            }}
          >
            <span className="num">03</span>
            <span className="icon-square">
              <svg>
                <use href="#i-refresh" />
              </svg>
            </span>
            <h3>Submit Your Application</h3>
            <p>Learn where to apply, how to complete the form and how to submit it through the correct official channel.</p>
            <span className="arrow">Submit Your Application →</span>
          </a>

          <a
            href="#results"
            className="step-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('track application');
            }}
          >
            <span className="num">04</span>
            <span className="icon-square">
              <svg>
                <use href="#i-heart" />
              </svg>
            </span>
            <h3>Track &amp; Follow Up</h3>
            <p>Check your application status, respond to requests for more information and learn how to renew or appeal if needed.</p>
            <span className="arrow">Track &amp; Follow Up →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
