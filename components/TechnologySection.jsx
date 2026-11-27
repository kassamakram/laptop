'use client';

export default function TechnologySection({ onSearch }) {
  return (
    <section className="section soft" id="technology">
      <div className="container">
        <div className="section-head">
          <div className="overline">Stay connected</div>
          <h2>Technology assistance.</h2>
          <p>Understand whether an offer is a benefit, a nonprofit service, or a paid option before you choose.</p>
        </div>
        <div className="mini-grid">
          <a
            href="#results"
            className="mini-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('phone assistance');
            }}
          >
            <span className="icon-square">
              <svg>
                <use href="#i-phone" />
              </svg>
            </span>
            <h3>Phone Service</h3>
            <p>Explore lower-cost phone service and program eligibility details.</p>
            <span className="arrow link-arrow">Explore phone support →</span>
          </a>

          <a
            href="#results"
            className="mini-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('internet assistance');
            }}
          >
            <span className="icon-square">
              <svg>
                <use href="#i-wifi" />
              </svg>
            </span>
            <h3>Internet Assistance</h3>
            <p>Compare affordable connectivity options and current assistance resources.</p>
            <span className="arrow link-arrow">Explore internet help →</span>
          </a>

          <a
            href="#results"
            className="mini-card card lift"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('laptop help');
            }}
          >
            <span className="icon-square">
              <svg>
                <use href="#i-laptop" />
              </svg>
            </span>
            <h3>Laptop &amp; Device Help</h3>
            <p>Find low-cost devices, community programs, and nonprofit resources.</p>
            <span className="arrow link-arrow">Explore device help →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
