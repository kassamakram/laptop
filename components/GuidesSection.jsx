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
            href="#results"
            className="arrow link-arrow"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('guide');
            }}
          >
            View guides →
          </a>
        </div>

        <div className="guides-grid">
          <a
            className="guide-card card lift"
            href="#results"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('SNAP');
            }}
          >
            <div className="cover">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=85&fit=crop"
                alt="Fresh groceries at a market"
                loading="lazy"
              />
            </div>
            <div className="inside">
              <span className="tag">Food assistance</span>
              <h3>SNAP Benefits: What to Know Before Applying</h3>
              <p style={{ fontSize: '13px' }}>A plain-language introduction to food assistance and next steps.</p>
              <span className="review">Review date: add verified date</span>
            </div>
          </a>

          <a
            className="guide-card card lift"
            href="#results"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('college grants');
            }}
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
            href="#results"
            onClick={(e) => {
              e.preventDefault();
              onSearch && onSearch('energy assistance');
            }}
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
