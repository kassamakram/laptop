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
            href="/what-is-tanf-benefits-eligibility/"
          >
            <div className="cover">
              <img
                src="/assets/what-is-tanf-benefits-eligibility.webp"
                alt="TANF benefits, eligibility and application guide"
                loading="lazy"
              />
            </div>
            <div className="inside">
              <span className="tag">Cash &amp; Disability</span>
              <h3>What Is TANF? Benefits, Eligibility, Income Limits &amp; How to Apply</h3>
              <p style={{ fontSize: '13px' }}>Learn what TANF is, who qualifies, income limits, work requirements, monthly benefits, and how to apply for Temporary Assistance for Needy Families.</p>
              <span className="review">Updated Jan 2, 2027</span>
            </div>
          </a>

          <a
            className="guide-card card lift"
            href="/what-is-hud-housing-programs-eligibility/"
          >
            <div className="cover">
              <img
                src="/assets/what-is-hud-housing-programs-eligibility.webp"
                alt="HUD housing programs and eligibility guide"
                loading="lazy"
              />
            </div>
            <div className="inside">
              <span className="tag">Housing &amp; Energy</span>
              <h3>What Is HUD Housing? Programs, Eligibility &amp; How to Apply</h3>
              <p style={{ fontSize: '13px' }}>Learn what HUD housing is, who qualifies, how income limits work and what rent you pay. Compare public housing, Section 8 and senior programs and apply.</p>
              <span className="review">Updated Dec 30, 2026</span>
            </div>
          </a>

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
              <span className="review">Updated Dec 28, 2026</span>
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
              <span className="review">Updated Dec 25, 2026</span>
            </div>
          </a>

        </div>
      </div>
    </section>
  );
}
