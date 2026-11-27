'use client';

export default function ApplicationSection({ onSearch }) {
  return (
    <section className="section" id="application">
      <div className="container">
        <div className="section-head">
          <div className="overline">Simple next steps</div>
          <h2>Application help, without the guesswork.</h2>
          <p>Short explanations for preparing, applying, renewing, or resolving common problems.</p>
        </div>
        <div className="steps-grid">
          <a
            href="#results"
            className="step-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('documents');
            }}
          >
            <span className="num">01</span>
            <span className="icon-square">
              <svg>
                <use href="#i-file" />
              </svg>
            </span>
            <h3>Prepare Documents</h3>
            <p>See what information and paperwork programs may request.</p>
            <span className="arrow">Document guide →</span>
          </a>

          <a
            href="#results"
            className="step-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('application help');
            }}
          >
            <span className="num">02</span>
            <span className="icon-square">
              <svg>
                <use href="#i-edit" />
              </svg>
            </span>
            <h3>Apply</h3>
            <p>Learn common application stages and how to find official links.</p>
            <span className="arrow">Application guide →</span>
          </a>

          <a
            href="#results"
            className="step-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('renewal');
            }}
          >
            <span className="num">03</span>
            <span className="icon-square">
              <svg>
                <use href="#i-refresh" />
              </svg>
            </span>
            <h3>Renew</h3>
            <p>Understand renewals, reporting changes, and keeping benefits active.</p>
            <span className="arrow">Renewal guide →</span>
          </a>

          <a
            href="#results"
            className="step-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('problems');
            }}
          >
            <span className="num">04</span>
            <span className="icon-square">
              <svg>
                <use href="#i-heart" />
              </svg>
            </span>
            <h3>Resolve Problems</h3>
            <p>Explore what to do when a notice, issue, or question comes up.</p>
            <span className="arrow">Troubleshooting →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
