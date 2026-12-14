'use client';

export default function TechnologySection({ onSearch }) {
  return (
    <section className="section soft" id="technology">
      <div className="container">
        <div className="section-head">
          <div className="overline">Internet &amp; Digital Access</div>
          <h2>Get Connected Without Overlooking the Costs</h2>
          <p>Access to a phone, reliable internet, or a computer can make everyday tasks easier. Here is the type of support you can expect from the benefits.</p>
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
            <h3>Phone Service &amp; Assistance</h3>
            <p>Lifeline, discounted wireless plans and phone assistance options offer this. Learn about eligibility requirements, participating providers and available device offers.</p>
            <span className="arrow link-arrow">Phone Service &amp; Assistance →</span>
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
            <h3>Internet Access &amp; Connectivity</h3>
            <p>Discover affordable internet plans, connectivity resources and programs that may help reduce your monthly internet costs.</p>
            <span className="arrow link-arrow">Internet Access &amp; Connectivity →</span>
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
            <h3>Laptops Assistance</h3>
            <p>Find nonprofit organizations, community programs, refurbished devices and other resources offering free or low cost laptops and computers.</p>
            <span className="arrow link-arrow">Laptops Assistance →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
