'use client';

export default function StatePage({ state, onGoHome, onShowToast }) {
  const isCA = state === 'California';

  const data = isCA
    ? [
        ['Food', 'CalFresh', "California's SNAP food assistance program."],
        ['Health', 'Medi-Cal', "California's Medicaid health coverage program."],
        ['Cash', 'Cash Assistance', 'Overview of cash support topics and related eligibility questions.'],
        ['Energy', 'Utility Support', 'How to investigate local energy assistance options.'],
        ['Education', 'Education Funding', 'Student aid, grants, and workforce training resources.'],
        ['Technology', 'Technology Resources', 'Information about affordable phones, internet, and devices.']
      ]
    : [
        ['Food', 'Food Assistance', 'Research food benefits offered in your state.'],
        ['Health', 'Health Coverage', 'Explore Medicaid and health support information.'],
        ['Cash', 'Cash & Disability', 'Learn about household support categories.'],
        ['Energy', 'Energy Assistance', 'Find energy support information.'],
        ['Education', 'Education Funding', 'Explore state and federal student resources.'],
        ['Technology', 'Technology Assistance', 'Learn about affordable access to devices and connections.']
      ];

  return (
    <div className="page active" id="statePage">
      <section className="state-hero">
        <div className="container">
          <nav className="crumb" aria-label="Breadcrumb">
            <a href="#home" onClick={(e) => { e.preventDefault(); onGoHome('home'); }}>Home</a>
            <span>›</span>
            <a href="#states" onClick={(e) => { e.preventDefault(); onGoHome('states'); }}>By State</a>
            <span>›</span>
            <span>{state}</span>
          </nav>
          <div className="state-hero-flex">
            <div>
              <div className="overline">Location-based resources</div>
              <h1>Benefits and Assistance in {state}</h1>
              <p>
                {isCA
                  ? 'Review California program categories, including CalFresh and Medi-Cal, and explore relevant guides. This is a demonstrative state hub, not a live application.'
                  : `Explore a sample directory layout for ${state}. State-specific program details and official agency links have not yet been added to this prototype.`}
              </p>
            </div>
            <button className="btn btn-outline" onClick={() => onGoHome('states')}>
              Change State ↗
            </button>
          </div>
          <nav className="jumpnav" aria-label="Jump to category">
            <a href="#hubFood">Food</a>
            <a href="#hubHealth">Health</a>
            <a href="#hubCash">Cash</a>
            <a href="#hubEnergy">Energy</a>
            <a href="#hubEducation">Education</a>
            <a href="#hubTechnology">Technology</a>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container hub-layout">
          <div>
            {data.map(([cat, title, desc]) => (
              <section className="hub-section" id={`hub${cat}`} key={cat}>
                <div className="overline">{cat} resources</div>
                <h2>{title}</h2>
                <div className="hub-program card lift">
                  <h3>{title} — Overview</h3>
                  <p>{desc} Program rules and availability should be verified against official sources before use.</p>
                  <div className="hub-program-actions">
                    <button
                      className="btn btn-primary btn-small"
                      onClick={() => onShowToast && onShowToast('Guide content is not connected in this front-end preview.')}
                    >
                      Read {title} Guide →
                    </button>
                    {isCA && cat === 'Food' && (
                      <a
                        className="btn btn-outline btn-small"
                        href="https://benefitscal.com/"
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                      >
                        Visit Official Application ↗
                      </a>
                    )}
                  </div>
                </div>
              </section>
            ))}
          </div>

          <aside>
            <div className="sidebar-card card">
              <span className="overline">Helpful next steps</span>
              <h3>State-specific tools</h3>
              <p>Browse resources with the right context before beginning an application.</p>
              <a href="#calculators" onClick={(e) => { e.preventDefault(); onGoHome('calculators'); }}>Benefit estimators →</a>
              <a href="#application" onClick={(e) => { e.preventDefault(); onGoHome('application'); }}>Required documents →</a>
              <a href="#guides" onClick={(e) => { e.preventDefault(); onGoHome('guides'); }}>Recently reviewed guides →</a>
            </div>

            <div className="sidebar-card card">
              <h3>Official agencies</h3>
              <p>Official portals vary by state. Use verified government source links when integrating real content.</p>
              {isCA ? (
                <a href="https://www.cdss.ca.gov/" target="_blank" rel="noopener noreferrer nofollow">
                  California Department of Social Services ↗
                </a>
              ) : (
                <p style={{ color: '#64748b', fontSize: '12px' }}>State agency directory pending.</p>
              )}
            </div>

            <div className="sidebar-card card">
              <h3>Important information</h3>
              <p>
                This directory is independent and informational. Eligibility rules, application choices, and costs depend
                on the program and your circumstances.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
