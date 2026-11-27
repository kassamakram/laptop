'use client';

export default function EducationSection({ onSearch }) {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-head">
          <div className="overline">Learning and opportunity</div>
          <h2>Education funding that opens doors.</h2>
          <p>Find information about grants, scholarships, adult learning, and education funding by state.</p>
        </div>
        <div className="education-layout">
          <article className="edu-feature card lift reveal">
            <img
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=85&fit=crop"
              alt="University students celebrating graduation"
              loading="lazy"
            />
            <div className="edu-feature-copy">
              <span className="eyebrow-tag">Featured resource</span>
              <h3>Education Grants &amp; Financial Aid</h3>
              <p>Learn about grant and aid programs, requirements, and where to begin your research.</p>
              <a
                className="arrow link-arrow"
                href="#results"
                onClick={(e) => {
                  e.preventDefault();
                  onSearch && onSearch('college grants');
                }}
              >
                Explore grants →
              </a>
            </div>
          </article>

          <div className="edu-side">
            <a
              href="#results"
              className="edu-row card lift"
              onClick={(e) => {
                e.preventDefault();
                onSearch && onSearch('scholarships');
              }}
            >
              <span className="icon-square">
                <svg>
                  <use href="#i-cap" />
                </svg>
              </span>
              <div>
                <h3>Scholarships</h3>
                <p>School, college and training opportunities</p>
              </div>
              <span className="arrow">→</span>
            </a>

            <a
              href="#results"
              className="edu-row card lift"
              onClick={(e) => {
                e.preventDefault();
                onSearch && onSearch('adult education');
              }}
            >
              <span className="icon-square">
                <svg>
                  <use href="#i-book" />
                </svg>
              </span>
              <div>
                <h3>Adult Education</h3>
                <p>GED and career-training resources</p>
              </div>
              <span className="arrow">→</span>
            </a>

            <a
              href="#results"
              className="edu-row card lift"
              onClick={(e) => {
                e.preventDefault();
                onSearch && onSearch('state education');
              }}
            >
              <span className="icon-square">
                <svg>
                  <use href="#i-pin" />
                </svg>
              </span>
              <div>
                <h3>State Funding</h3>
                <p>Local education and training programs</p>
              </div>
              <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
