'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import './how-to-apply.css';

/* ---------- Data ---------- */
const STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware',
  'Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana',
  'Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana',
  'Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina',
  'North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina',
  'South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia',
  'Wisconsin','Wyoming','Washington, D.C.'
];

const CATEGORY_CARDS = [
  { cat: 'food',      accent: '#00a1a1', icon: '♧', title: 'Food & Nutrition Assistance', desc: 'Learn how to apply for food and grocery support.' },
  { cat: 'health',    accent: '#3688b9', icon: '♡', title: 'Healthcare Assistance', desc: 'Find application steps for health coverage and medical support.' },
  { cat: 'housing',   accent: '#75a79b', icon: '⌂', title: 'Housing Assistance', desc: 'Check how to apply for affordable housing and rental support.' },
  { cat: 'cash',      accent: '#c09a5c', icon: '$', title: 'Financial & Cash Assistance', desc: 'Understand how to apply for income, disability and cash support.' },
  { cat: 'utility',   accent: '#efb44e', icon: 'ϟ', title: 'Utility & Energy Assistance', desc: 'Find help with electricity, heating and cooling costs.' },
  { cat: 'education', accent: '#4b77bb', icon: '▤', title: 'Education & Student Assistance', desc: 'Look for applications for student aid, grants and early education.' },
  { cat: 'technology',accent: '#008b97', icon: '▣', title: 'Internet & Technology', desc: 'Learn how to apply for connectivity and technology assistance.' },
];

const PROGRAMS = [
  { type: 'food',       tone: '#dff4ee', icon: '♧', title: 'SNAP / EBT',          desc: 'Review the SNAP application steps, check your state’s requirements and find where to apply.', link: '/how-to-apply-for-snap/' },
  { type: 'health',     tone: '#e4f1f9', icon: '♡', title: 'Medicaid',            desc: 'Check how to complete a Medicaid application, what information to prepare and where to submit it.', link: '/how-to-apply-for-medicaid/' },
  { type: 'cash',       tone: '#fff3e0', icon: '◉', title: 'SSI',                 desc: 'Understand the SSI application process, prepare the required information and learn what happens next.', link: '/how-to-apply-for-ssi/' },
  { type: 'housing',    tone: '#e7f3f1', icon: '⌂', title: 'Section 8',           desc: 'Review the application process, check local housing authority requirements and learn how to join a waiting list.', link: '/how-to-apply-for-section-8/' },
  { type: 'food',       tone: '#f0f6e8', icon: '▥', title: 'WIC',                 desc: 'Check WIC eligibility, learn how to schedule an appointment and prepare for enrollment.', link: '/how-to-apply-for-wic/' },
  { type: 'utility',    tone: '#fff4e4', icon: 'ϟ', title: 'LIHEAP',              desc: 'Find out how to apply for energy assistance, what documents you may need and where to submit your application.', link: '/how-to-apply-for-liheap/' },
  { type: 'health',     tone: '#e7f3fc', icon: '✚', title: 'CHIP',                desc: 'Review children’s health coverage requirements and learn how to complete an application.', link: '/chip-application-guide/' },
  { type: 'cash',       tone: '#eef1ff', icon: '◈', title: 'TANF',                desc: 'Check your state’s TANF requirements and follow the steps to apply for cash assistance.', link: '/tanf-application-guide/' },
  { type: 'education',  tone: '#edf2ff', icon: '▤', title: 'FAFSA & Pell Grants', desc: 'Learn how to complete the FAFSA, submit required information and meet important deadlines.', link: '/fafsa-application-guide/' },
  { type: 'food',       tone: '#f5f5e7', icon: '☼', title: 'SUN Bucks',           desc: 'Check your state’s enrollment process and find out whether your child needs separate application.', link: '/sun-bucks-application-guide/' },
  { type: 'cash',       tone: '#f0eef9', icon: '◐', title: 'SSDI',                desc: 'Review the disability application steps, gather supporting information and learn how to apply through Social Security.', link: '/how-to-apply-for-ssdi/' },
  { type: 'technology', tone: '#e4f5f7', icon: '▣', title: 'Lifeline',            desc: 'Check the eligibility requirements, prepare your information and learn how to apply for monthly service discount.', link: '/how-to-apply-for-lifeline/' },
];

const ICONS = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>,
  shield: <><path d="M12 3.2 5 6v5.2c0 4.3 2.9 7.6 7 9.6 4.1-2 7-5.3 7-9.6V6z" /><path d="m9.2 12 2 2 3.8-4" /></>,
  file: <><path d="M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7z" /><path d="M14 3v4h4M9 13h6M9 16.5h4" /></>,
  external: <><path d="M13.5 4H20v6.5M20 4l-9 9" /><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" /></>,
  pencil: <><path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z" /><path d="m14.5 6.5 3 3" /></>,
  checkCircle: <><circle cx="12" cy="12" r="9" /><path d="m8.2 12.2 2.6 2.6 5-5.4" /></>,
  home: <><path d="m4 11 8-6.5 8 6.5" /><path d="M6 10v9h12v-9" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrowRight: <path d="M5 12h14m-5-5 5 5-5 5" />,
  arrowLeft: <path d="M19 12H5m5-5-5 5 5 5" />,
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

const ROADMAP_STEPS = [
  { nav: '1. Find The Right Programs',              icon: 'search',      title: 'Find The Right Programs',              desc: 'Start by identifying benefits that match your needs, from food and healthcare to housing and financial assistance.', points: ['Browse available benefit categories.', 'Identify programs that may suit your situation.'], art: ['search', 'home', 'check'] },
  { nav: '2. Check The Eligibility Rules',          icon: 'shield',      title: 'Check The Eligibility Rules',          desc: 'Review the program’s requirements before applying. Income, household size, age, and state of residence can all affect eligibility.', points: ['Read the official eligibility criteria.', 'Check income and household requirements.'], art: ['shield', 'home', 'check'] },
  { nav: '3. Prepare Your Documents',               icon: 'file',        title: 'Prepare Your Documents',               desc: 'Check which documents the program requires and gather them before starting your application.', points: ['Review identity, income and address requirements.', 'Prepare clear and up to date documents.'], art: ['file', 'home', 'check'] },
  { nav: '4. Visit The Official Application Channel', icon: 'external',  title: 'Visit The Official Application Channel', desc: 'Find the responsible agency’s website, approved application portal or local office to begin the process.', points: ['Verify that you’re using an official source.', 'Check available application methods and deadlines.'], art: ['external', 'home', 'check'] },
  { nav: '5. Complete And Submit Your Application', icon: 'pencil',      title: 'Complete And Submit Your Application', desc: 'Follow the agency’s instructions, provide accurate information and review your answers before submitting.', points: ['Complete all required application sections.', 'Save your confirmation or reference number.'], art: ['pencil', 'home', 'check'] },
  { nav: '6. Track Your Application Status',        icon: 'checkCircle', title: 'Track Your Application Status',        desc: 'Check for updates from the responsible agency and respond if it requests additional information.', points: ['Follow up through the official application portal.', 'Check approval, renewal and appeal instructions.'], art: ['checkCircle', 'home', 'check'] },
];

function RoadmapArt({ icon, rows }) {
  return (
    <svg viewBox="0 0 300 250" role="presentation" aria-hidden="true">
      <circle cx="198" cy="112" r="92" fill="#e4f3f1" />
      <circle cx="56" cy="190" r="42" fill="#e9f5f3" />
      {/* laptop */}
      <path d="M26 206h222l-12 14a8 8 0 0 1-6 3H44a8 8 0 0 1-6-3z" fill="#d7e4e8" />
      <rect x="36" y="48" width="202" height="150" rx="9" fill="#1b3b52" />
      <rect x="44" y="56" width="186" height="134" rx="4" fill="#fff" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(56 ${70 + i * 38})`}>
          <rect width="26" height="26" rx="6" fill="#e6f5f2" />
          <g transform="translate(6 6)" color="#1a8a91" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <svg viewBox="0 0 24 24" width="14" height="14">{ICONS[rows[i]]}</svg>
          </g>
          <rect x="36" y="4" width={i === 1 ? 92 : 122} height="6" rx="3" fill="#e3ecee" />
          <rect x="36" y="15" width={i === 1 ? 62 : 86} height="6" rx="3" fill="#edf3f4" />
        </g>
      ))}
      {/* magnifier badge */}
      <circle cx="238" cy="188" r="33" fill="#fff" stroke="#0f8d94" strokeWidth="7" />
      <g color="#0f6f78" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <svg x="222" y="172" viewBox="0 0 24 24" width="32" height="32">{ICONS[icon]}</svg>
      </g>
    </svg>
  );
}

const CHECK_ITEMS = [
  'Proof of Identity (Driver’s License/ State ID/ Passport)',
  'Proof of Address (Utility Bill/ Lease Agreement/ Bank Statement)',
  'Proof of Income (Pay Stubs/ Tax Returns/ Benefit Statements)',
  'Social Security Number (Social Security Card/ SSN Verification)',
  'Household Information (Birth Certificates/ Marriage Certificate)',
  'Employment Records (Employer Letter/ Recent Pay Stubs/ Unemployment Records)',
];

const AFTER_STEPS = [
  { num: '1', title: 'Application Review', desc: 'The agency reviews your information and checks whether you meet the program requirements.' },
  { num: '2', title: 'Additional Information', desc: 'Respond to requests for missing documents, verification or other details before the given deadline.' },
  { num: '3', title: 'Application Decision', desc: 'Check your application status and review the agency’s decision including any next steps or instructions.' },
  { num: '4', title: 'Renewal or Appeal', desc: 'Learn how to renew your benefits, report changes or appeal a decision if your application is denied.' },
];

const HELP_ROWS = [
  { icon: '⌂', title: 'Local Government Benefits Offices', desc: 'Contact your state or local agency for program information, application support and updates.' },
  { icon: '♡', title: 'Healthcare Enrollment Assistance', desc: 'Get guidance on health coverage applications through approved enrollment resources.' },
  { icon: '▤', title: 'Housing and Community Organizations', desc: 'Find local housing agencies and community organizations that can help you understand available assistance.' },
  { icon: '✓', title: 'Nonprofit Application Assistance', desc: 'Check whether trusted nonprofits offer free application guidance or referrals to relevant programs.' },
];

const FAQ_ITEMS = [
  { q: 'Can I apply for multiple government benefits?', a: 'Yes, you can apply for multiple programs if you meet each program’s eligibility requirements.' },
  { q: 'Do all benefits use the same application process?', a: 'No, each program has its own application steps, eligibility rules and required documents.' },
  { q: 'Can I apply for benefits in another state?', a: 'Generally, you must apply in the state where you live as most programs have state specific requirements.' },
  { q: 'How do I check my application status?', a: 'Visit the official agency portal or contact the office where you submitted your application.' },
  { q: 'Does Free Benefits Insider accept applications?', a: 'No, Free Benefits Insider is an independent information website not a government agency or application portal. We direct readers to official application resources.' },
];

/* ---------- Component ---------- */
export default function HowToApply() {
  /* ---- State ---- */
  const [programFilter, setProgramFilter] = useState('all');
  const [heroCategory, setHeroCategory] = useState('all');
  const [heroState, setHeroState] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [checkboxes, setCheckboxes] = useState(CHECK_ITEMS.map(() => false));
  const [openFaq, setOpenFaq] = useState(0);
  const [roadStep, setRoadStep] = useState(0);

  const revealObserver = useRef(null);

  /* ---- Derived ---- */
  const visiblePrograms = programFilter === 'all'
    ? PROGRAMS
    : PROGRAMS.filter((p) => p.type === programFilter);

  const step = ROADMAP_STEPS[roadStep];

  /* ---- Effects ---- */
  useEffect(() => {
    revealObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('fbi-visible');
            revealObserver.current.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    document.querySelectorAll('.fbi-reveal').forEach((el) => revealObserver.current.observe(el));
    return () => revealObserver.current?.disconnect();
  }, []);

  /* ---- Handlers ---- */
  const filterPrograms = useCallback((type) => setProgramFilter(type), []);

  const handleHeroFind = () => {
    filterPrograms(heroCategory);
    if (heroState) setSelectedState(heroState);
    document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStateChange = (value) => {
    setSelectedState(value);
    if (value && typeof window !== 'undefined') {
      window.location.href = `/benefits-by-state/?state=${encodeURIComponent(value.toLowerCase().replaceAll(' ', '-'))}`;
    }
  };

  const toggleCheck = (idx) => {
    setCheckboxes((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const goRoad = (next) => {
    setRoadStep((prev) => (next + ROADMAP_STEPS.length) % ROADMAP_STEPS.length);
  };

  const handleRoadKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'Home') setRoadStep(0);
    else if (e.key === 'End') setRoadStep(ROADMAP_STEPS.length - 1);
    else setRoadStep((prev) => (prev + (e.key === 'ArrowRight' ? 1 : -1) + ROADMAP_STEPS.length) % ROADMAP_STEPS.length);
  };

  /* ---- Render ---- */
  return (
    <div className="fbi-body">
      <main>
        {/* ===== HERO ===== */}
        <section className="fbi-hero">
          <div className="fbi-container">
            <div className="fbi-hero-grid">
              <div className="fbi-hero-copy fbi-reveal">
                <div className="fbi-eyebrow">Government Benefits Application Guide</div>
                <h1>Know What To Do <span className="fbi-teal">Before You Apply</span></h1>
                <p>
                  Understand how to apply for government assistance, prepare the right documents and follow
                  the steps for programs covering food, healthcare, housing and financial support. Find clear
                  guidance and official application resources to help you move forward.
                </p>
                <div className="fbi-actions">
                  <a className="fbi-btn" href="#categories">Application Guides <span className="fbi-arrow">↗</span></a>
                  <a className="fbi-btn fbi-btn-light" href="/find-government-benefits/">Browse Benefits <span className="fbi-arrow">↗</span></a>
                </div>
              </div>

              <div className="fbi-hero-visual fbi-reveal">
                <div className="fbi-navigator">
                  <div className="fbi-navigator-head">
                    <div>
                      <div className="fbi-tiny-tag">Benefits by State</div>
                      <h3>Find an Application Guide For Your Benefit</h3>
                    </div>
                  </div>
                  <div className="fbi-navigator-body">
                    <div className="fbi-field">
                      <select
                        id="hero-category"
                        aria-label="Benefit type"
                        value={heroCategory}
                        onChange={(e) => setHeroCategory(e.target.value)}
                      >
                        <option value="all">Select your benefit</option>
                        {CATEGORY_CARDS.map((c) => <option key={c.cat} value={c.cat}>{c.title}</option>)}
                      </select>
                    </div>
                    <div className="fbi-field">
                      <select
                        id="hero-state"
                        aria-label="State"
                        value={heroState}
                        onChange={(e) => setHeroState(e.target.value)}
                      >
                        <option value="">Select your state</option>
                        {STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                      </select>
                    </div>
                    <button className="fbi-btn" onClick={handleHeroFind}>
                      Application Guides <span className="fbi-arrow">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CATEGORIES ===== */}
        <section className="fbi-section" id="categories">
          <div className="fbi-container fbi-category-layout">
            <div className="fbi-sticky-copy fbi-reveal">
              <div className="fbi-eyebrow">Choose Your Next Step</div>
              <h2>Find Application Guidance <span className="fbi-teal">By Benefit Type</span></h2>
              <p>Choose the type of assistance you need to find relevant programs, understand application requirements and find step by step guidance.</p>
            </div>
            <div>
              <div className="fbi-cat-stack">
                {CATEGORY_CARDS.map((c) => (
                  <a
                    key={c.cat}
                    className={`fbi-cat-card fbi-reveal${programFilter === c.cat ? ' fbi-selected' : ''}`}
                    style={{ '--fbi-accent': c.accent }}
                    href="#popular"
                    onClick={() => filterPrograms(programFilter === c.cat ? 'all' : c.cat)}
                  >
                    <span className="fbi-cat-icon">{c.icon}</span>
                    <div>
                      <h3>{c.title}</h3>
                      <p>{c.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== POPULAR PROGRAMS ===== */}
        <section className="fbi-section fbi-section-alt" id="popular">
          <div className="fbi-container">
            <div className="fbi-section-head fbi-reveal">
              <div className="fbi-eyebrow">Popular Application Guides</div>
              <div className="fbi-head-row">
                <div>
                  <h2>Find Step by Step Guides <span className="fbi-teal">For Popular Benefits</span></h2>
                  <p>Learn how to apply for programs like SNAP, WIC, Medicaid and more. Understand the application process, prepare what you need and find official resources for your next step.</p>
                </div>
              </div>
            </div>

            <div className="fbi-program-grid">
              {visiblePrograms.map((p) => (
                <article
                  key={p.title}
                  className="fbi-program-card fbi-reveal"
                  style={{ '--fbi-tone': p.tone }}
                >
                  <div className="fbi-top">
                    <span className="fbi-bigicon">{p.icon}</span>
                  </div>
                  <div className="fbi-body">
                    <h3><a href={p.link}>{p.title}</a></h3>
                    <p>{p.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== APPLICATION PROCESS ===== */}
        <section className="fbi-ar" id="steps">
          <div className="fbi-container">
            <div className="fbi-ar-grid">
              <div className="fbi-ar-copy fbi-reveal">
                <div className="fbi-eyebrow">The Application Process</div>
                <h2>Six Steps From <span className="fbi-teal">Finding Benefits To Submitting Your Application</span></h2>
                <p>
                  Follow these six steps to find relevant programs, understand eligibility, prepare your documents
                  and apply through the right channels.
                </p>
              </div>

              <div className="fbi-ar-main fbi-reveal">
                <div className="fbi-ar-stepper" role="tablist" aria-label="Application steps">
                  {ROADMAP_STEPS.map((s, i) => (
                    <button
                      key={s.nav}
                      type="button"
                      role="tab"
                      id={`roadtab${i}`}
                      aria-controls="roadpanel"
                      aria-selected={roadStep === i}
                      tabIndex={roadStep === i ? 0 : -1}
                      onClick={() => setRoadStep(i)}
                      onKeyDown={handleRoadKey}
                    >
                      <span className="fbi-ar-dot"><Icon name={s.icon} /></span>
                      <span>{s.nav}</span>
                    </button>
                  ))}
                </div>

                <div className="fbi-ar-card" role="tabpanel" id="roadpanel" aria-labelledby={`roadtab${roadStep}`} aria-live="polite">
                  <div className="fbi-ar-card-body">
                    <div>
                      <div className="fbi-ar-step-label">Step {roadStep + 1} of {ROADMAP_STEPS.length}</div>
                      <h3>{step.title}</h3>
                      <p className="fbi-ar-desc">{step.desc}</p>
                      <ul className="fbi-ar-points">
                        {step.points.map((pt) => (
                          <li key={pt}><Icon name="checkCircle" /> {pt}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="fbi-ar-art"><RoadmapArt icon={step.icon} rows={step.art} /></div>
                  </div>

                  <div className="fbi-ar-card-foot">
                    <span className="fbi-ar-bar" aria-hidden="true">
                      <i style={{ width: `${((roadStep + 1) / ROADMAP_STEPS.length) * 100}%` }} />
                    </span>
                    <div className="fbi-ar-arrows">
                      <button type="button" className="fbi-ar-prev" onClick={() => goRoad(roadStep - 1)} aria-label="Previous step" disabled={roadStep === 0}>
                        <Icon name="arrowLeft" />
                      </button>
                      <button
                        type="button"
                        className="fbi-ar-next"
                        onClick={() => goRoad(roadStep + 1)}
                        aria-label={roadStep === ROADMAP_STEPS.length - 1 ? 'Start again' : 'Next step'}
                      >
                        <Icon name="arrowRight" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== STATES ===== */}
        <section className="fbi-section fbi-section-alt" id="states">
          <div className="fbi-container">
            <div className="fbi-state-band fbi-reveal">
              <div>
                <div className="fbi-eyebrow" style={{ color: '#8bdad8' }}>Application Resources by State</div>
                <h2>Get Application Guidance <span style={{ color: '#7fe0d7' }}>For Your State</span></h2>
                <p style={{ margin: '19px 0' }}>
                  Government benefit applications, eligibility rules and local agency contacts can vary by state.
                  Select your state to find relevant application resources.
                </p>
              </div>
              <div className="fbi-state-card">
                <h3>Which State Do You Live In?</h3>
                <div className="fbi-field">
                  <select
                    id="state-main"
                    aria-label="Which state do you live in?"
                    value={selectedState}
                    onChange={(e) => handleStateChange(e.target.value)}
                  >
                    <option value="">Select your state</option>
                    {STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== DOCUMENTS ===== */}
        <section className="fbi-section" id="documents">
          <div className="fbi-container fbi-document-grid">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">Prepare Before Applying</div>
              <h2>Know Which Documents <span className="fbi-teal">You May Need</span></h2>
              <p style={{ marginTop: 18 }}>
                Gathering your information ahead of time can make the application process easier.
                Requirements vary by program so check the official agency&apos;s instructions before collecting or
                submitting documents.
              </p>
              <div className="fbi-doc-list">
                <div className="fbi-doc-tile"><i>▤</i> Identity and residency proof</div>
                <div className="fbi-doc-tile"><i>⌂</i> Household information</div>
                <div className="fbi-doc-tile"><i>$</i> Income and employment records</div>
                <div className="fbi-doc-tile"><i>✓</i> Program specific documents</div>
              </div>
            </div>

            <div className="fbi-checkpanel fbi-reveal">
              <div className="fbi-check-head">
                <h3>Your Document Checklist</h3>
              </div>
              <div className="fbi-check-body">
                <p className="fbi-micro">
                  Gather these documents because this is what providers mostly ask for. Look for{' '}
                  <a href="/documents-required-for-benefits/">complete guide</a> for benefit specific checklists:
                </p>
                <div>
                  {CHECK_ITEMS.map((item, i) => (
                    <label className="fbi-check-line" key={i}>
                      <input type="checkbox" checked={checkboxes[i]} onChange={() => toggleCheck(i)} />
                      {i + 1}. {item}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== AFTER APPLY ===== */}
        <section className="fbi-section fbi-section-alt" id="after">
          <div className="fbi-container">
            <div className="fbi-section-head fbi-reveal">
              <div className="fbi-eyebrow">After You Apply</div>
              <h2>Your Next Steps After <span className="fbi-teal">Applying For Benefits.</span></h2>
              <p>Submitting your application is just one part of the process. Learn what happens next, how to respond to agency requests and what to do once you receive a decision.</p>
            </div>
            <div className="fbi-after-grid">
              {AFTER_STEPS.map((a) => (
                <article className="fbi-after-card fbi-reveal" key={a.num}>
                  <span className="fbi-num">{a.num}</span>
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== HELP ===== */}
        <section className="fbi-section">
          <div className="fbi-container fbi-help-layout">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">Get Help With Your Application</div>
              <h2>Find Support When You Need <span className="fbi-teal">Help Applying</span></h2>
              <p style={{ marginTop: 18 }}>
                There are several official agencies and community organizations that may be able to guide you.
                Find reliable assistance, understand what support is available and confirm where to get help.
              </p>
            </div>
            <div className="fbi-helper-card fbi-reveal">
              {HELP_ROWS.map((h) => (
                <div className="fbi-helper-row" key={h.title}>
                  <b>{h.icon}</b>
                  <div><strong>{h.title}</strong><small>{h.desc}</small></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="fbi-section fbi-section-alt" id="faq">
          <div className="fbi-container fbi-faq-layout">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">Frequently Asked Questions</div>
              <h2>Get Answers Before <span className="fbi-teal">Starting Your Application</span></h2>
              <p style={{ marginTop: 17 }}>
                Find answers to common questions about benefit applications and what to expect after submitting.
              </p>
            </div>
            <div className="fbi-reveal">
              {FAQ_ITEMS.map((item, i) => (
                <div className={`fbi-faq-item${openFaq === i ? ' fbi-open' : ''}`} key={i}>
                  <button
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    {item.q} <span>{openFaq === i ? '−' : '+'}</span>
                  </button>
                  <div className="fbi-faq-answer">{item.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}