'use client';

export default function EducationSection({ onSearch }) {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-head">
          <div className="overline">Education &amp; Funding Opportunities</div>
          <h2>Find the Support to Take Your Next Learning Step</h2>
          <p>Education doesn&apos;t follow just one path. Whether you&apos;re planning for college, completing your high school education or building new career skills, check grants, scholarships and funding resources.</p>
        </div>
        <div className="education-layout">
          <article className="edu-feature card lift reveal">
            <img
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=85&fit=crop"
              alt="University students celebrating graduation"
              loading="lazy"
            />
            <div className="edu-feature-copy">
              <span className="eyebrow-tag">Scholarships &amp; Grants</span>
              <h3>Scholarships &amp; Grants</h3>
              <p>Check financial awards for college, school and career training. Learn about eligibility, application requirements and available opportunities.</p>
              <a
                className="arrow link-arrow"
                href="#results"
                onClick={(e) => {
                  e.preventDefault();
                  onSearch && onSearch('college grants');
                }}
              >
                Check scholarships &amp; grants →
              </a>
            </div>
          </article>

          <div className="edu-side">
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
                <h3>Adult Education &amp; Training</h3>
                <p>Discover GED preparation, adult learning programs, vocational training and career development opportunities.</p>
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
                <h3>State Education Funding</h3>
                <p>Learn about state funded grants, tuition assistance, workforce programs and local education resources.</p>
              </div>
              <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
