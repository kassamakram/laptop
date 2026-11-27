'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import './find-government-benefits.css';

/* ---------- Data ---------- */
const CATEGORIES = [
  ['all', 'All programs'],
  ['food', 'Food'],
  ['health', 'Healthcare'],
  ['housing', 'Housing'],
  ['financial', 'Financial'],
  ['utilities', 'Utilities'],
  ['education', 'Education'],
  ['technology', 'Technology'],
];

const PROGRAMS = [
  ['food', 'SNAP Benefits (Food Stamps)', 'Food assistance to help eligible households buy groceries.', '/', '◈', '#008b8f'],
  ['food', 'WIC Program', 'Nutrition support for eligible women, infants, and young children.', '/wic-benefits/', '♧', '#008b8f'],
  ['food', 'Summer EBT (SUN Bucks)', 'Summer grocery benefits for eligible school-age children.', '/', '☀', '#008b8f'],
  ['food', 'Free School Meals', 'School breakfast and lunch assistance information.', '/', '▣', '#008b8f'],
  ['food', 'Emergency Food Assistance', 'Resources for emergency food support and community food access.', '/', '◈', '#008b8f'],
  ['food', 'TEFAP', 'The Emergency Food Assistance Program and participating organizations.', '/', '♧', '#008b8f'],
  ['food', 'Commodity Supplemental Food Program', 'USDA food assistance focused on eligible older adults.', '/', '♧', '#008b8f'],
  ['health', 'Medicaid', 'Health coverage options for eligible individuals and families.', '/', '♡', '#2c8aa8'],
  ['health', 'Medicare', 'Federal health insurance information and enrollment basics.', '/', '♡', '#2c8aa8'],
  ['health', 'CHIP', 'Children\u2019s Health Insurance Program and qualifying requirements.', '/', '♡', '#2c8aa8'],
  ['health', 'Medicare Savings Programs', 'Programs that may help with qualifying Medicare expenses.', '/', '♡', '#2c8aa8'],
  ['health', 'Medicare Extra Help', 'Assistance with certain Medicare prescription drug costs.', '/', '♡', '#2c8aa8'],
  ['health', 'Community Health Centers', 'Find affordable primary care and local health centers.', '/', '♡', '#2c8aa8'],
  ['health', 'Maternal and Child Health Programs', 'Explore relevant health resources for mothers and children.', '/', '♡', '#2c8aa8'],
  ['housing', 'Section 8 Housing Choice Voucher', 'Rental assistance through participating public housing agencies.', '/', '⌂', '#688ac2'],
  ['housing', 'Public Housing', 'Affordable housing information and local housing agencies.', '/', '⌂', '#688ac2'],
  ['housing', 'Housing Assistance Programs', 'Explore federal, state, and local housing resources.', '/', '⌂', '#688ac2'],
  ['housing', 'Emergency Rental Assistance', 'Find information about available local rental support.', '/', '⌂', '#688ac2'],
  ['housing', 'USDA Rural Housing Programs', 'Rural housing and related assistance resources.', '/', '⌂', '#688ac2'],
  ['housing', 'Housing for Seniors', 'Explore housing support options for eligible older adults.', '/', '⌂', '#688ac2'],
  ['housing', 'Disability Housing Assistance', 'Programs and housing resources for people with disabilities.', '/', '⌂', '#688ac2'],
  ['financial', 'TANF Benefits', 'Temporary Assistance for Needy Families and state programs.', '/', '$', '#b48e49'],
  ['financial', 'General Assistance', 'State and local financial assistance resources.', '/', '$', '#b48e49'],
  ['financial', 'Supplemental Security Income (SSI)', 'Income support for eligible individuals with limited resources.', '/', '$', '#b48e49'],
  ['financial', 'SSDI Benefits', 'Social Security Disability Insurance information.', '/', '$', '#b48e49'],
  ['financial', 'Social Security Retirement', 'Retirement benefit information and application resources.', '/', '$', '#b48e49'],
  ['financial', 'Earned Income Tax Credit (EITC)', 'Federal tax credit information for qualifying workers.', '/', '$', '#b48e49'],
  ['financial', 'Child Tax Credit', 'Federal tax credit information for eligible families.', '/child-tax-credit/', '$', '#b48e49'],
  ['financial', 'Unemployment Benefits', 'State unemployment insurance and application information.', '/', '$', '#b48e49'],
  ['utilities', 'LIHEAP', 'Help with eligible household heating and cooling costs.', '/liheap/', 'ϟ', '#e0ab3d'],
  ['utilities', 'Weatherization Assistance', 'Home energy efficiency support for qualifying households.', '/', 'ϟ', '#e0ab3d'],
  ['utilities', 'Utility Bill Assistance', 'Explore local programs that may help with utility bills.', '/', 'ϟ', '#e0ab3d'],
  ['utilities', 'Energy Assistance for Seniors', 'Energy assistance resources for eligible older adults.', '/', 'ϟ', '#e0ab3d'],
  ['utilities', 'Emergency Utility Assistance', 'Learn about local help for urgent energy bills.', '/', 'ϟ', '#e0ab3d'],
  ['education', 'Federal Pell Grant', 'Need-based federal student grant information.', '/', '▣', '#7896af'],
  ['education', 'FAFSA Financial Aid', 'How to access the federal student aid application.', '/', '▣', '#7896af'],
  ['education', 'Federal Student Aid', 'Explore federal grants, loans, and education aid resources.', '/', '▣', '#7896af'],
  ['education', 'Head Start Program', 'Early learning and family support program information.', '/', '▣', '#7896af'],
  ['education', 'Childcare Assistance (CCDF)', 'Child Care and Development Fund assistance basics.', '/', '▣', '#7896af'],
  ['education', 'Education Grants', 'Education grant opportunities and eligibility information.', '/', '▣', '#7896af'],
  ['education', 'Job Training Assistance', 'Explore workforce and job training programs.', '/', '▣', '#7896af'],
  ['technology', 'Lifeline Assistance', 'Federal discount on qualifying phone or internet service.', '/', '⌁', '#0e9ba4'],
  ['technology', 'Free Government Phone Guides', 'Learn about provider-specific offers and Lifeline service.', '/', '⌁', '#0e9ba4'],
  ['technology', 'Affordable Internet Options', 'Explore discounted connectivity and local resources.', '/', '⌁', '#0e9ba4'],
  ['technology', 'Low-Cost Laptop Programs', 'Nonprofit, education, and private technology resources.', '/', '⌁', '#0e9ba4'],
  ['technology', 'Low-Cost iPad Resources', 'Explore independent nonprofit and commercial tablet options.', '/', '⌁', '#0e9ba4'],
  ['technology', 'Nonprofit Technology Assistance', 'Digital inclusion and device support initiatives.', '/', '⌁', '#0e9ba4'],
];

const STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware',
  'Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana',
  'Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana',
  'Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina',
  'North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina',
  'South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia',
  'Wisconsin','Wyoming','Washington DC',
];

const LIFE_SITUATIONS = [
  { href: '/', emoji: '♧', title: 'Single Mothers', text: 'Food, childcare, healthcare, and housing support.' },
  { href: '/', emoji: '♜', title: 'Seniors', text: 'Medicare, retirement, nutrition, and housing resources.' },
  { href: '/', emoji: '♡', title: 'People with Disabilities', text: 'SSI, SSDI, healthcare, and accessibility support.' },
  { href: '/', emoji: '⌂', title: 'Low-Income Families', text: 'SNAP, Medicaid, WIC, utility, and housing information.' },
  { href: '/', emoji: '▣', title: 'Students', text: 'Financial aid, Pell Grants, and education programs.' },
  { href: '/', emoji: '⌕', title: 'Job Seekers', text: 'Unemployment, food, and job training assistance.' },
];

const TOOLS = [
  { href: '/', icon: '◈', title: 'SNAP Calculator', text: 'Explore potential food assistance estimates.' },
  { href: '/', icon: '♡', title: 'Medicaid Checker', text: 'Review health coverage eligibility considerations.' },
  { href: '/', icon: '$', title: 'SSI Calculator', text: 'Understand possible SSI payment calculations.' },
  { href: '/', icon: '⌖', title: 'EBT Store Finder', text: 'Find information about participating retailers.' },
];

const STEPS = [
  { num: '01', title: 'Find a program', text: 'Choose a program that matches the help you need.' },
  { num: '02', title: 'Check eligibility', text: 'Review household, income, location, and other rules.' },
  { num: '03', title: 'Prepare documents', text: 'Gather only the documents requested by the agency.' },
  { num: '04', title: 'Apply officially', text: 'Submit through the authorized agency or its portal.' },
  { num: '05', title: 'Follow up', text: 'Check status and respond to requests for more details.' },
];

const GUIDES = [
  { href: '/', emoji: '🥬', category: 'FOOD ASSISTANCE', title: 'SNAP Benefits: Eligibility and How to Apply', text: 'Understand SNAP basics, where to apply, and common requirements.' },
  { href: '/', emoji: '♡', category: 'HEALTH COVERAGE', title: "Medicaid: Finding Your State's Application", text: 'Explore coverage basics and ways to locate the responsible office.' },
  { href: '/', emoji: '▤', category: 'APPLICATION HELP', title: 'How to Apply for Government Benefits', text: 'Understand the general process, paperwork, and next steps.' },
];

const FAQS = [
  { q: 'What government benefits are available in the United States?', a: 'Programs and resources may help with food, healthcare, housing, utilities, education, childcare, disability, retirement, and income needs. Availability and eligibility vary.' },
  { q: 'How do I find benefits I may qualify for?', a: "Start with the type of assistance you need, review each program's requirements, and confirm details with the official agency for your state." },
  { q: 'Can I receive multiple benefits at the same time?', a: 'Some people qualify for more than one assistance program. Each program has its own rules, including rules about how benefits interact.' },
  { q: 'Are programs available in every state?', a: 'Many federal programs operate nationwide, but state eligibility rules, application systems, and additional local resources differ.' },
  { q: 'Can I apply for government benefits online?', a: 'Many programs offer online applications. Some also allow telephone, mail, or in-person applications. Always use the official agency or authorized program channel.' },
  { q: 'Does Free Benefits Insider provide government benefits?', a: 'No. Free Benefits Insider is an independent informational website. We do not distribute benefits, approve applications, or represent government agencies.' },
];

const HERO_SHORTCUTS = [
  { jump: 'food', icon: '◈', label: 'Food Assistance' },
  { jump: 'health', icon: '♡', label: 'Healthcare' },
  { jump: 'housing', icon: '⌂', label: 'Housing Help' },
  { jump: 'financial', icon: '$', label: 'Cash Support' },
  { jump: 'utilities', icon: 'ϟ', label: 'Utility Assistance' },
  { jump: 'education', icon: '▣', label: 'Education Grants' },
];

/* ---------- Component ---------- */
export default function FindGovernmentBenefits() {
  const [category, setCategory] = useState('all');
  const [term, setTerm] = useState('');
  const [selectedState, setSelectedState] = useState('');

  const revealObserver = useRef(null);

  /* IntersectionObserver reveal */
  useEffect(() => {
    revealObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('fgb-visible');
            revealObserver.current.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('.fgb-reveal').forEach((el) => revealObserver.current.observe(el));
    return () => revealObserver.current?.disconnect();
  }, []);

  /* Derived */
  const filtered = useMemo(() => {
    const q = term.trim().toLowerCase();
    return PROGRAMS.filter(
      (d) => (category === 'all' || d[0] === category) && (!q || (d[1] + ' ' + d[2]).toLowerCase().includes(q))
    );
  }, [category, term]);

  const categoryLabel = (key) => (CATEGORIES.find((c) => c[0] === key) || CATEGORIES[0])[1];
  const stateSlug = (s) => s.toLowerCase().replace(/\s+/g, '-');
  const stateHref = selectedState ? `/benefits-in-${stateSlug(selectedState)}/` : '/benefits-by-state/';

  /* Handlers */
  const choose = (cat) => setCategory(cat);
  const clearSearch = () => { setTerm(''); setCategory('all'); };
  const jumpTo = (jump) => { setCategory(jump); };

  const handleSearch = (e) => setTerm(e.target.value);
  const handleSearchBtn = () => {
    document.getElementById('fgb-directory')?.scrollIntoView({ behavior: 'smooth' });
  };
  const handleSearchKey = (e) => {
    if (e.key === 'Enter') document.getElementById('fgb-directory')?.scrollIntoView({ behavior: 'smooth' });
  };

  /* Render */
  return (
    <div className="fgb-body">
      <main>
        {/* ===== HERO ===== */}
        <section className="fgb-hero">
          <div className="fgb-container">
            <div className="fgb-hero-grid">
              <div className="fgb-reveal">
                <div className="fgb-eyebrow">Your benefits resource directory</div>
                <h1>
                  Find Government<br />
                  Benefits and <span className="fgb-accent">Assistance Programs.</span>
                </h1>
                <p>
                  Explore helpful resources for food, healthcare, housing, cash support, utilities, education, and
                  more. Find clear program summaries, eligibility information, and guides for your next step.
                </p>
                <div className="fgb-hero-actions">
                  <a className="fgb-btn fgb-btn-primary" href="#fgb-directory">Explore All Benefits →</a>
                  <a className="fgb-btn fgb-btn-secondary" href="#fgb-life">Find Help for My Situation ↗</a>
                </div>
                <div className="fgb-trust">
                  <span>Browse by category</span>
                  <span>Official resource guidance</span>
                  <span>No approval promises</span>
                </div>
              </div>

              <div className="fgb-finder-art fgb-reveal" aria-label="Illustration of an assistance program directory">
                <div className="fgb-float-note"><span>✓</span> Organized, easy-to-explore guides</div>
                <div className="fgb-art-top">
                  <div>
                    <small>BENEFIT FINDER</small><br />
                    <strong>Explore assistance, simply.</strong>
                  </div>
                  <div className="fgb-dots"><i /><i /><i /></div>
                </div>
                <div className="fgb-art-search">Search benefit programs... <span>⌕</span></div>
                <div className="fgb-art-row">
                  <span className="fgb-art-icon">◈</span>
                  <div><strong>Food &amp; nutrition</strong><small>SNAP · WIC · School meals</small></div>
                  <b>Explore ↗</b>
                </div>
                <div className="fgb-art-row">
                  <span className="fgb-art-icon">♡</span>
                  <div><strong>Health coverage</strong><small>Medicaid · CHIP · Medicare</small></div>
                  <b>Explore ↗</b>
                </div>
                <div className="fgb-art-row">
                  <span className="fgb-art-icon">⌂</span>
                  <div><strong>Housing &amp; utilities</strong><small>Rental · Energy assistance</small></div>
                  <b>Explore ↗</b>
                </div>
                <div className="fgb-art-bottom">
                  <span>✓ Find guides that fit your needs</span>
                  <span>7 categories ↗</span>
                </div>
                <div className="fgb-float-note fgb-bottom"><span>↗</span> Clear next steps</div>
              </div>
            </div>

            <div className="fgb-hero-shortcuts fgb-reveal" aria-label="Jump to a benefit category">
              {HERO_SHORTCUTS.map((s) => (
                <a
                  key={s.jump}
                  className="fgb-shortcut"
                  href="#fgb-directory"
                  onClick={() => jumpTo(s.jump)}
                >
                  <span className="fgb-miniicon">{s.icon}</span>
                  <span>{s.label}</span>
                  <span className="fgb-mini-arrow">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TOOLS STRIP ===== */}
        <div className="fgb-tools-strip">
          <div className="fgb-container">
            <strong>Looking for a specific program?</strong>
            <input
              type="search"
              placeholder="Search SNAP, Medicaid, Section 8, SSI..."
              aria-label="Search government benefits"
              value={term}
              onChange={handleSearch}
              onKeyDown={handleSearchKey}
            />
            <button onClick={handleSearchBtn}>Search Programs →</button>
          </div>
        </div>

        {/* ===== DIRECTORY ===== */}
        <section className="fgb-section" id="fgb-directory">
          <div className="fgb-container">
            <div className="fgb-directory-header fgb-reveal">
              <div>
                <div className="fgb-eyebrow">01 / Benefits directory</div>
                <h2>Explore help, <span className="fgb-accent">by category.</span></h2>
                <p className="fgb-sub">
                  Choose a category or search for a program. Each result links to a more detailed guide, rather than
                  repeating an entire article here.
                </p>
              </div>
              <a className="fgb-link" href="/apply-for-benefits/">Need help applying? ↗</a>
            </div>

            <div className="fgb-directory-tabs fgb-reveal" aria-label="Benefit category filters">
              {CATEGORIES.map(([key, name]) => (
                <button
                  key={key}
                  type="button"
                  className={`fgb-filter-tab${category === key ? ' fgb-active' : ''}`}
                  aria-pressed={category === key}
                  onClick={() => choose(key)}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="fgb-directory-layout">
              <aside className="fgb-directory-side fgb-reveal">
                <h3>Find the right<br /><span className="fgb-accent">starting point.</span></h3>
                <p>Select a benefit type to narrow down the directory, or explore all programs.</p>
                <div className="fgb-side-numbers">
                  <div>
                    <b>{PROGRAMS.length}</b><br />
                    <span>Directory guides</span>
                  </div>
                  <div>
                    <b>7</b><br />
                    <span>Help categories</span>
                  </div>
                </div>
                <div>
                  {CATEGORIES.map(([key, name]) => (
                    <button
                      key={key}
                      type="button"
                      className={`fgb-side-category${category === key ? ' fgb-selected' : ''}`}
                      onClick={() => choose(key)}
                    >
                      {name} <span>↗</span>
                    </button>
                  ))}
                </div>
                <p style={{ fontSize: 10, margin: '16px 0 0' }}>
                  Information only. Individual agencies and program providers determine eligibility and applications.
                </p>
              </aside>

              <div>
                <div className="fgb-results-top">
                  <strong>{categoryLabel(category)} assistance guides</strong>
                  <span>{filtered.length} programs shown</span>
                </div>

                <div className="fgb-program-grid" aria-live="polite">
                  {filtered.length ? (
                    filtered.map((d) => (
                      <article
                        className="fgb-program-card"
                        key={d[1]}
                        style={{ '--fgb-cardColor': d[5] }}
                      >
                        <div className="fgb-program-top">
                          <span className="fgb-program-icon" aria-hidden="true">{d[4]}</span>
                          <span className="fgb-pill">Information guide</span>
                        </div>
                        <h3>{d[1]}</h3>
                        <p>{d[2]}</p>
                        <div className="fgb-program-bottom">
                          <a className="fgb-link" href={d[3]}>Explore program guide ↗</a>
                          <small>{categoryLabel(d[0])}</small>
                        </div>
                      </article>
                    ))
                  ) : (
                    <div className="fgb-empty">
                      <h3>No matching guides</h3>
                      <p>Try a different search term or choose another category.</p>
                      <button className="fgb-btn fgb-btn-secondary" onClick={clearSearch}>
                        Clear filters
                      </button>
                    </div>
                  )}
                </div>

                <p className="fgb-directory-note">
                  Directory links are suggested internal guide URLs. Publish and verify individual guides before making
                  this page live.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== LIFE SITUATIONS ===== */}
        <section className="fgb-section fgb-tint" id="fgb-life">
          <div className="fgb-container">
            <div className="fgb-section-header fgb-reveal">
              <div>
                <div className="fgb-eyebrow">02 / Browse by your situation</div>
                <h2>Help for <span className="fgb-accent">different life situations.</span></h2>
                <p className="fgb-sub">
                  Not sure which program to search for? Start with a situation that feels relevant to you.
                </p>
              </div>
            </div>
            <div className="fgb-life-grid fgb-reveal">
              {LIFE_SITUATIONS.map((l) => (
                <a href={l.href} className="fgb-life-card" key={l.title}>
                  <span className="fgb-life-emoji">{l.emoji}</span>
                  <h3>{l.title}</h3>
                  <p>{l.text}</p>
                  <span className="fgb-link">Explore resources ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ===== STATES ===== */}
        <section className="fgb-section fgb-state-section" id="fgb-states">
          <div className="fgb-container fgb-feature-split">
            <div className="fgb-reveal">
              <div className="fgb-eyebrow">03 / State-based resources</div>
              <h2>Benefits in <span className="fgb-accent">your state.</span></h2>
              <p>
                Application websites, state income rules, and local offices can differ. Choose your state to explore a
                state-specific guide and locate the responsible agency.
              </p>
              <div className="fgb-state-panel">
                <label htmlFor="fgb-state-select">Select your state</label>
                <select
                  id="fgb-state-select"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                >
                  <option value="">Choose a state</option>
                  {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <a
                  className="fgb-btn fgb-btn-primary"
                  style={{ width: '100%' }}
                  href={stateHref}
                >
                  {selectedState ? `Explore ${selectedState} Resources →` : 'Browse State Resources →'}
                </a>
                <div className="fgb-state-display">
                  {selectedState ? (
                    <>
                      <strong>{selectedState} benefits resources</strong>
                      Explore the {selectedState} guide and verify current state agency information.
                    </>
                  ) : (
                    <>
                      <strong>Explore resources near home</strong>
                      Choose a state to see the suggested directory link.
                    </>
                  )}
                </div>
                <p className="fgb-state-hint">
                  State guides and official agency links should be checked before publishing.
                </p>
              </div>
            </div>

            <div className="fgb-map-art fgb-reveal" aria-label="Illustrative United States map">
              <svg viewBox="0 0 650 390" role="img" aria-label="Map silhouette of the continental United States">
                <path d="M56 71 110 83 135 99 169 90 197 104 236 90 256 107 293 110 326 96 345 113 396 103 411 118 454 108 484 126 525 125 553 143 587 141 581 182 613 196 596 224 560 229 548 247 523 253 507 283 476 293 465 320 431 311 421 295 392 306 361 284 343 310 315 300 285 320 253 306 234 332 219 319 196 279 171 273 151 252 126 252 103 227 98 199 78 197 69 150 47 135Z" />
                <path
                  d="M110 83 117 142 130 190 126 252M197 104 197 163 218 217 234 332M293 110 283 172 315 232 315 300M396 103 396 163 421 219 421 295M484 126 481 190 507 283"
                  fill="none"
                  stroke="#e8f4f4"
                  strokeWidth="5"
                />
              </svg>
              <div className="fgb-map-tag">50 states + Washington, D.C.</div>
            </div>
          </div>
        </section>

        {/* ===== TOOLS ===== */}
        <section className="fgb-section" id="fgb-tools">
          <div className="fgb-container">
            <div className="fgb-section-header fgb-reveal">
              <div>
                <div className="fgb-eyebrow">04 / Planning &amp; eligibility</div>
                <h2>Tools to help you <span className="fgb-accent">explore options.</span></h2>
                <p className="fgb-sub">
                  Use informational tools as a starting point. Actual eligibility and payment amounts are determined by
                  the appropriate program.
                </p>
              </div>
            </div>
            <div className="fgb-tool-grid fgb-reveal">
              {TOOLS.map((t) => (
                <a href={t.href} className="fgb-tool-card" key={t.title}>
                  <span className="fgb-art-icon">{t.icon}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <span className="fgb-link">Use tool ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ===== APPLY STEPS ===== */}
        <section className="fgb-section fgb-tint" id="fgb-apply">
          <div className="fgb-container">
            <div className="fgb-section-header fgb-reveal">
              <div>
                <div className="fgb-eyebrow">05 / Your next step</div>
                <h2>Applying for benefits, <span className="fgb-accent">made clearer.</span></h2>
                <p className="fgb-sub">
                  Most programs have their own eligibility rules and application processes. Start with these general
                  steps.
                </p>
              </div>
              <a className="fgb-btn fgb-btn-secondary" href="/apply-for-benefits/">
                Complete application guide ↗
              </a>
            </div>
            <div className="fgb-step-list fgb-reveal">
              {STEPS.map((s) => (
                <div className="fgb-step-card" key={s.num}>
                  <span className="fgb-step-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== GUIDES ===== */}
        <section className="fgb-section" id="fgb-guides">
          <div className="fgb-container">
            <div className="fgb-section-header fgb-reveal">
              <div>
                <div className="fgb-eyebrow">06 / Helpful reading</div>
                <h2>Guides for <span className="fgb-accent">what comes next.</span></h2>
                <p className="fgb-sub">Read about individual programs, documents, and the application process.</p>
              </div>
              <a href="/guides/" className="fgb-link">View all guides ↗</a>
            </div>
            <div className="fgb-guides fgb-reveal">
              {GUIDES.map((g) => (
                <a href={g.href} className="fgb-guide" key={g.title}>
                  <div className="fgb-guide-visual"><span>{g.emoji}</span></div>
                  <div className="fgb-guide-body">
                    <small>{g.category}</small>
                    <h3>{g.title}</h3>
                    <p>{g.text}</p>
                    <span className="fgb-link">Read guide ↗</span>
                  </div>
                </a>
              ))}
            </div>
            <p className="fgb-directory-note">
              Do not add publication or &quot;last reviewed&quot; dates to guide cards until those reviews are verified.
            </p>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="fgb-section fgb-tint" id="fgb-faq">
          <div className="fgb-container fgb-faq-grid">
            <div className="fgb-reveal">
              <div className="fgb-eyebrow">07 / Common questions</div>
              <h2>Questions, <span className="fgb-accent">answered simply.</span></h2>
              <p>Find quick answers before exploring a program&apos;s detailed guide and official resources.</p>
              <a href="/contact/" className="fgb-btn fgb-btn-secondary">Contact Our Team ↗</a>
            </div>
            <div className="fgb-reveal">
              {FAQS.map((f) => (
                <details className="fgb-faq-item" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CLOSING ===== */}
        <section className="fgb-section">
          <div className="fgb-container">
            <div className="fgb-closing fgb-reveal">
              <div>
                <div className="fgb-eyebrow">Start with clear information</div>
                <h2>Find the assistance <span className="fgb-accent">you need.</span></h2>
                <p>Explore programs, understand your options, and apply through official channels.</p>
              </div>
              <div className="fgb-hero-actions">
                <a href="#fgb-directory" className="fgb-btn fgb-btn-primary">Explore Benefits →</a>
                <a href="#fgb-states" className="fgb-btn fgb-btn-secondary">Browse by State ↗</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}