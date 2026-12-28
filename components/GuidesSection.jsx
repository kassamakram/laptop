'use client';

export default function GuidesSection({ onSearch }) {
  return (
    <section className="section soft" id="guides">
      <div className="container">
        <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', alignItems: 'flex-end' }}>
          <div>
            <div className="overline">Guides to Read</div>
            <h2>Helping You At Every Step</h2>
            <p>We have written these useful guides about every benefit that helps at every step from finding the program to applying.</p>
          </div>
          <a
            href="/blog/"
            className="arrow link-arrow"
          >
            View guides →
          </a>
        </div>

        <div className="guides-grid">
          <a
            className="guide-card card lift"
            href="/medicaid-explained-eligibility-coverage/"
          >
            <div className="cover">
              <img
                src="/assets/medicaid-explained-eligibility-coverage.webp"
                alt="Medicaid eligibility and coverage guide"
                loading="lazy"
              />
            </div>
            <div className="inside">
              <span className="tag">Health Coverage</span>
              <h3>Medicaid Eligibility: Income Limits & How to Apply</h3>
              <p style={{ fontSize: '13px' }}>Learn who qualifies for Medicaid in 2026, including income limits, MAGI and non-MAGI rules, covered benefits, asset limits, and how to apply</p>
              <span className="review">Review date: December 2026</span>
            </div>
          </a>

          <a
            className="guide-card card lift"
            href="/snap-ebt-what-it-is/"
          >
            <div className="cover">
              <img
                src="/assets/snap-ebt-what-it-is.webp"
                alt="SNAP EBT food assistance guide"
                loading="lazy"
              />
            </div>
            <div className="inside">
              <span className="tag">Food assistance</span>
              <h3>SNAP EBT: What It Is, Who Qualifies &amp; How to Use It in 2027</h3>
              <p style={{ fontSize: '13px' }}>Learn what SNAP EBT is, who qualifies in 2027, income and asset limits, maximum monthly benefits, what you can buy, and how to apply for food assistance.</p>
              <span className="review">Review date: December 2026</span>
            </div>
          </a>

          <a
            className="guide-card card lift"
            href="/blog/"
          >
            <div className="cover">
              <img
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=85&fit=crop"
                alt="Student researching study notes"
                loading="lazy"
              />
            </div>
            <div className="inside">
              <span className="tag">Education</span>
              <h3>College Grants and Student Funding Resources</h3>
              <p style={{ fontSize: '13px' }}>How to compare financial aid and identify common application steps.</p>
              <span className="review">Review date: add verified date</span>
            </div>
          </a>

          <a
            className="guide-card card lift"
            href="/blog/"
          >
            <div className="cover">
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&q=85&fit=crop"
                alt="Bright residential interior"
                loading="lazy"
              />
            </div>
            <div className="inside">
              <span className="tag">Household &amp; utilities</span>
              <h3>Energy Assistance: Where to Start</h3>
              <p style={{ fontSize: '13px' }}>Learn about energy support programs and local eligibility questions.</p>
              <span className="review">Review date: add verified date</span>
            </div>
          </a>

        </div>
      </div>
    </section>
  );
}
