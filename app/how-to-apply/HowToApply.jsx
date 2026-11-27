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

const STATE_HINTS = {
  California: 'CalFresh · Medi-Cal · CalWORKs',
  Texas: 'SNAP · Medicaid · TANF',
  Florida: 'SNAP · Medicaid · Temporary Cash Assistance',
  'New York': 'SNAP · Medicaid · HEAP'
};

const CATEGORY_CARDS = [
  { cat: 'food',      accent: '#00a1a1', icon: '♧', title: 'Food & Nutrition Assistance', desc: 'Understand how to apply for food and grocery support.', sample: 'SNAP · WIC · SUN Bucks · School Meals' },
  { cat: 'health',    accent: '#3688b9', icon: '♡', title: 'Healthcare Assistance', desc: 'Explore health coverage applications and enrollment resources.', sample: 'Medicaid · CHIP · Medicare Savings Programs' },
  { cat: 'housing',   accent: '#75a79b', icon: '⌂', title: 'Housing Assistance', desc: 'Find housing agency information and application guidance.', sample: 'Section 8 · Public Housing · Rental Assistance' },
  { cat: 'cash',      accent: '#c09a5c', icon: '$', title: 'Financial & Cash Assistance', desc: 'Explore financial support, unemployment and disability programs.', sample: 'SSI · SSDI · TANF · Unemployment' },
  { cat: 'utility',   accent: '#efb44e', icon: 'ϟ', title: 'Utility & Energy Assistance', desc: 'Understand applications for electricity, heating and cooling help.', sample: 'LIHEAP · Weatherization · Local Utility Aid' },
  { cat: 'education', accent: '#4b77bb', icon: '▤', title: 'Education & Student Assistance', desc: 'Learn about grants, student aid and education applications.', sample: 'FAFSA · Pell Grants · Head Start' },
  { cat: 'technology',accent: '#008b97', icon: '▣', title: 'Phone, Internet & Technology', desc: 'Find connectivity discounts and other technology resources.', sample: 'Lifeline · Affordable Internet · Device Resources' },
];

const PROGRAMS = [
  { type: 'food',       tone: '#dff4ee', icon: '♧', badge: 'Food assistance',      title: 'SNAP / EBT',          desc: 'Find out how to apply for food assistance through the appropriate state SNAP agency.', link: '/how-to-apply-for-snap/', label: 'Read SNAP application guide ↗' },
  { type: 'health',     tone: '#e4f1f9', icon: '♡', badge: 'Healthcare',           title: 'Medicaid',            desc: 'Understand health coverage applications and where to submit your information.', link: '/how-to-apply-for-medicaid/', label: 'Read Medicaid application guide ↗' },
  { type: 'cash',       tone: '#fff3e0', icon: '◉', badge: 'Income support',       title: 'SSI',                 desc: 'Learn the steps for Supplemental Security Income and what to expect after applying.', link: '/how-to-apply-for-ssi/', label: 'Read SSI application guide ↗' },
  { type: 'housing',    tone: '#e7f3f1', icon: '⌂', badge: 'Housing',              title: 'Section 8',           desc: 'Explore Housing Choice Voucher application information and local housing authorities.', link: '/how-to-apply-for-section-8/', label: 'Read Section 8 application guide ↗' },
  { type: 'food',       tone: '#f0f6e8', icon: '▥', badge: 'Nutrition',            title: 'WIC',                 desc: 'Understand nutrition assistance enrollment for eligible women, infants and children.', link: '/how-to-apply-for-wic/', label: 'Read WIC application guide ↗' },
  { type: 'utility',    tone: '#fff4e4', icon: 'ϟ', badge: 'Energy support',       title: 'LIHEAP',              desc: 'Find your local energy assistance office and review its application requirements.', link: '/how-to-apply-for-liheap/', label: 'Read LIHEAP application guide ↗' },
  { type: 'health',     tone: '#e7f3fc', icon: '✚', badge: 'Healthcare',           title: 'CHIP',                desc: 'Explore health coverage application options for eligible children.', link: '/chip-application-guide/', label: 'Explore CHIP application guide ↗' },
  { type: 'cash',       tone: '#eef1ff', icon: '◈', badge: 'Cash assistance',      title: 'TANF',                desc: 'Review state cash assistance application routes and related requirements.', link: '/tanf-application-guide/', label: 'Explore TANF application guide ↗' },
  { type: 'education',  tone: '#edf2ff', icon: '▤', badge: 'Student aid',          title: 'FAFSA & Pell Grants', desc: 'Understand how to begin federal student aid applications and deadlines.', link: '/fafsa-application-guide/', label: 'Explore student aid guide ↗' },
  { type: 'food',       tone: '#f5f5e7', icon: '☼', badge: 'Seasonal food help',   title: 'SUN Bucks',           desc: 'Explore summer food benefits for eligible children and state-specific procedures.', link: '/sun-bucks-application-guide/', label: 'Explore SUN Bucks guide ↗' },
  { type: 'cash',       tone: '#f0eef9', icon: '◐', badge: 'Disability benefits',  title: 'SSDI',                desc: 'Review Social Security disability application steps and official resources.', link: '/how-to-apply-for-ssdi/', label: 'Read SSDI application guide ↗' },
  { type: 'technology', tone: '#e4f5f7', icon: '▣', badge: 'Connectivity',         title: 'Lifeline',            desc: 'Learn about applying for eligible service discounts, not guaranteed free devices.', link: '/how-to-apply-for-lifeline/', label: 'Explore Lifeline application guide ↗' },
];

const TABS = [
  { filter: 'all',       label: 'All programs' },
  { filter: 'food',      label: 'Food' },
  { filter: 'health',    label: 'Healthcare' },
  { filter: 'housing',   label: 'Housing' },
  { filter: 'cash',      label: 'Financial' },
  { filter: 'utility',   label: 'Utilities' },
  { filter: 'education', label: 'Education' },
  { filter: 'technology',label: 'Technology' },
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
  route: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h6.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H16" /></>,
  list: <><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M8 10h8M8 14h6" /></>,
  frame: <><rect x="4" y="4" width="16" height="16" rx="3" /><rect x="9" y="9" width="6" height="6" rx="1.2" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  arrowRight: <path d="M5 12h14m-5-5 5 5-5 5" />,
  arrowLeft: <path d="M19 12H5m5-5-5 5 5 5" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

const ROADMAP_STEPS = [
  { short: 'Discover programs',     nav: '1. Discover programs',        icon: 'search',      title: 'Discover programs',   desc: 'Find benefits and assistance programs that may fit your needs, such as food, healthcare, housing and financial support.', points: ['Browse support categories', 'Identify the program you want to explore'], link: 'Explore government benefits', url: '/find-government-benefits/', art: ['search', 'home', 'check'] },
  { short: 'Check eligibility',     nav: '2. Check eligibility',        icon: 'shield',      title: 'Check eligibility',   desc: 'Review the program-specific rules before you start. Income, household size, age and residency requirements can differ.', points: ['Read the official eligibility criteria', 'Check state and household rules'], link: 'Explore eligibility guides', url: '#popular', art: ['shield', 'home', 'check'] },
  { short: 'Gather documents',      nav: '3. Gather documents',         icon: 'file',        title: 'Gather documents',    desc: 'Find out what the responsible agency asks applicants to provide. You may not need every document in a general guide.', points: ['Check identity and address requirements', 'Prepare clear, current documents if requested'], link: 'View document checklist', url: '#documents', art: ['file', 'home', 'check'] },
  { short: 'Find official application', nav: '4. Find official application', icon: 'external', title: 'Find the official application', desc: 'Use the administering agency’s official portal, approved partner or local office. Avoid sites that promise guaranteed approval.', points: ['Confirm the website is official', 'Review application methods and deadlines'], link: 'Find state application resources', url: '#states', art: ['external', 'home', 'check'] },
  { short: 'Submit information',    nav: '5. Submit information',       icon: 'pencil',      title: 'Submit information',  desc: 'Follow the agency’s instructions, double-check your answers, and save any confirmation or reference number you receive.', points: ['Complete all required sections', 'Keep a copy of your confirmation'], link: 'Browse application guides', url: '#popular', art: ['pencil', 'home', 'check'] },
  { short: 'Check status',          nav: '6. Check status',             icon: 'checkCircle', title: 'Check status',        desc: 'Use the agency’s portal for updates and respond promptly if it requests more information. Appeal and renewal rules vary.', points: ['Track your status through the agency', 'Review appeals and renewal instructions'], link: 'Understand your next steps', url: '#after', art: ['checkCircle', 'home', 'check'] },
];

const ROADMAP_FEATURES = [
  { icon: 'list',  title: 'Prepare with a checklist', desc: 'Know what information and documents to check before starting.' },
  { icon: 'frame', title: 'Follow clear guidance',    desc: 'Understand each stage and where to find official instructions.' },
  { icon: 'clock', title: 'Stay informed',            desc: 'Learn what to do after submitting and where to check your status.' },
];

const ROADMAP_RESOURCES = [
  { title: 'Document checklist',        desc: 'Review common documents and tick off what you have ready.', url: '#documents', label: 'Open checklist' },
  { title: 'Application guides',        desc: 'Program-by-program guides for SNAP, Medicaid, SSI and more.', url: '#popular', label: 'Browse guides' },
  { title: 'State resources',           desc: 'Find where to start in your state and which agency to contact.', url: '#states', label: 'Find your state' },
  { title: 'After you apply',           desc: 'What to do about pending, incomplete or denied applications.', url: '#after', label: 'See next steps' },
  { title: 'Common questions',          desc: 'Quick answers about applying, eligibility and status checks.', url: '#faq', label: 'Read the FAQ' },
  { title: 'USA.gov Benefit Finder',    desc: 'An official government tool to explore programs you may qualify for.', url: 'https://www.usa.gov/benefit-finder', label: 'Visit USA.gov', external: true },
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
        <svg x="222" y="172" viewBox="0 0 24 24" width="32" height="32">{ICONS[icon === 'search' ? 'search' : icon]}</svg>
      </g>
    </svg>
  );
}

const CHECK_ITEMS = [
  'I found the correct official agency',
  'I reviewed this program\u2019s eligibility rules',
  'I checked which documents are required',
  'I gathered current supporting documents, if needed',
  'I checked application methods and deadlines',
  'I know how to follow up after submitting',
];

const FAQ_ITEMS = [
  { q: 'Can I apply for government benefits online?', a: 'Many programs offer online applications. Some also offer phone, in-person or other application methods. Follow the instructions from the agency managing the program.' },
  { q: 'Can I apply for multiple government benefits?', a: 'In many situations, yes. Each program has its own eligibility criteria and application rules, so review them separately.' },
  { q: 'Do all benefits use the same application process?', a: 'No. Food, healthcare, housing, education and income-support programs may be managed by different federal, state or local agencies.' },
  { q: 'Can I apply for benefits in another state?', a: 'Many state-administered programs require you to apply in your state of residence. Confirm the residency requirements for the specific program.' },
  { q: 'How do I check my application status?', a: 'Use the official agency application portal, reference number or contact details. Free Benefits Insider cannot view your application records.' },
  { q: 'Does Free Benefits Insider accept applications?', a: 'No. Free Benefits Insider is an independent information website, not a government agency or application processor. Apply through the program\u2019s official agency or authorized provider.' },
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
  const [roadView, setRoadView] = useState('roadmap');

  const revealObserver = useRef(null);

  /* ---- Derived ---- */
  const visiblePrograms = programFilter === 'all'
    ? PROGRAMS
    : PROGRAMS.filter((p) => p.type === programFilter);

  const readyCount = checkboxes.filter(Boolean).length;

  const stateHint = selectedState
    ? STATE_HINTS[selectedState] || 'SNAP · Medicaid · Cash assistance and other state services'
    : null;

  const stateLink = selectedState
    ? `/benefits-by-state/?state=${encodeURIComponent(selectedState.toLowerCase().replaceAll(' ', '-'))}`
    : '/benefits-by-state/';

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

  const toggleCheck = (idx) => {
    setCheckboxes((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const resetChecks = () => setCheckboxes(CHECK_ITEMS.map(() => false));

  const goRoad = (next) => {
    setRoadStep((prev) => (next + ROADMAP_STEPS.length) % ROADMAP_STEPS.length);
  };

  const handleRoadKey = (e, idx) => {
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
                <div className="fbi-eyebrow">Government benefits application guide</div>
                <h1>Find out <span className="fbi-teal">how to apply</span> for benefits.</h1>
                <p>
                  From food assistance and healthcare to housing and financial support, explore simple
                  application steps and find official resources for the programs you need.
                </p>
                <div className="fbi-actions">
                  <a className="fbi-btn" href="#categories">Browse Application Guides <span className="fbi-arrow">↗</span></a>
                  <a className="fbi-btn fbi-btn-light" href="/find-government-benefits/">Find Benefits by Category <span className="fbi-arrow">↗</span></a>
                </div>
                <div className="fbi-hero-points">
                  <span>Step-by-step guidance</span>
                  <span>Official resource links</span>
                  <span>Programs by state</span>
                </div>
              </div>

              <div className="fbi-hero-visual fbi-reveal">
                <div className="fbi-float-note"><i>✓</i> Start with the right program</div>
                <div className="fbi-navigator">
                  <div className="fbi-navigator-head">
                    <div>
                      <div className="fbi-tiny-tag">YOUR APPLICATION STARTING POINT</div>
                      <h3>Where would you like to begin?</h3>
                    </div>
                    <div className="fbi-counter">01 / Explore</div>
                  </div>
                  <div className="fbi-navigator-body">
                    <div className="fbi-field">
                      <label htmlFor="hero-category">What type of assistance do you need?</label>
                      <select
                        id="hero-category"
                        value={heroCategory}
                        onChange={(e) => setHeroCategory(e.target.value)}
                      >
                        <option value="all">Choose a benefits category</option>
                        <option value="food">Food &amp; nutrition</option>
                        <option value="health">Healthcare coverage</option>
                        <option value="housing">Housing support</option>
                        <option value="cash">Cash &amp; disability support</option>
                        <option value="utility">Utility &amp; energy help</option>
                        <option value="education">Education &amp; student assistance</option>
                        <option value="technology">Technology &amp; connectivity</option>
                      </select>
                    </div>
                    <div className="fbi-field">
                      <label htmlFor="hero-state">Where do you live?</label>
                      <select
                        id="hero-state"
                        value={heroState}
                        onChange={(e) => setHeroState(e.target.value)}
                      >
                        <option value="">Select your state (optional)</option>
                        {STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                      </select>
                    </div>
                    <button className="fbi-btn" onClick={handleHeroFind}>
                      Explore Application Guides <span className="fbi-arrow">→</span>
                    </button>
                    <div className="fbi-navigator-note">
                      <span>ⓘ</span>
                      <span>Free Benefits Insider does not accept applications, determine eligibility or issue benefits.</span>
                    </div>
                  </div>
                </div>
                <div className="fbi-float-note fbi-bottom"><i>↗</i> Find official application links</div>
              </div>
            </div>

            <div className="fbi-hero-bottom">
              <strong>Before you apply</strong>
              <span>Every program has its own eligibility rules, forms, deadlines and application process. Verify the details with the responsible agency.</span>
            </div>
          </div>
        </section>

        {/* ===== CATEGORIES ===== */}
        <section className="fbi-section" id="categories">
          <div className="fbi-container fbi-category-layout">
            <div className="fbi-sticky-copy fbi-reveal">
              <div className="fbi-eyebrow">01 / Choose your next step</div>
              <h2>What would you like <span className="fbi-teal">to apply for?</span></h2>
              <p>Select a benefits category to see the programs it covers and jump straight to the relevant application guides.</p>
              <div className="fbi-pill-list">
                <span className="fbi-pill">7 assistance categories</span>
                <span className="fbi-pill">Clear next steps</span>
                <span className="fbi-pill">Program-specific guides</span>
              </div>
            </div>
            <div>
              <div className="fbi-cat-stack">
                {CATEGORY_CARDS.map((c) => (
                  <a
                    key={c.cat}
                    className={`fbi-cat-card fbi-reveal${programFilter === c.cat ? ' fbi-selected' : ''}`}
                    style={{ '--fbi-accent': c.accent }}
                    href="#popular"
                    onClick={() => filterPrograms(c.cat)}
                  >
                    <span className="fbi-cat-icon">{c.icon}</span>
                    <div>
                      <h3>{c.title}</h3>
                      <p>{c.desc}</p>
                      <span className="fbi-sample">{c.sample}</span>
                    </div>
                    <span className="fbi-go">Explore guides <span>↗</span></span>
                  </a>
                ))}
              </div>
              <div className="fbi-small-disclose">
                Each category leads to informational guides. Official applications are completed with the program or administering agency.
              </div>
            </div>
          </div>
        </section>

        {/* ===== POPULAR PROGRAMS ===== */}
        <section className="fbi-section fbi-section-alt" id="popular">
          <div className="fbi-container">
            <div className="fbi-section-head fbi-reveal">
              <div className="fbi-eyebrow">02 / Popular application guides</div>
              <div className="fbi-head-row">
                <div>
                  <h2>Popular benefits.<br /><span className="fbi-teal">Start with a guide.</span></h2>
                  <p>Choose a program to learn about applying, important requirements and where to find its official application instructions.</p>
                </div>
                <span className="fbi-section-number">APPLICATION RESOURCE HUB</span>
              </div>
            </div>

            <div className="fbi-program-tools fbi-reveal">
              <div className="fbi-tabs" role="group" aria-label="Filter application programs">
                {TABS.map((t) => (
                  <button
                    key={t.filter}
                    className={`fbi-tab${programFilter === t.filter ? ' fbi-active' : ''}`}
                    aria-pressed={programFilter === t.filter}
                    onClick={() => filterPrograms(t.filter)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <span className="fbi-micro">{visiblePrograms.length} guide{visiblePrograms.length === 1 ? '' : 's'} to explore</span>
            </div>

            <div className="fbi-program-grid">
              {PROGRAMS.map((p) => {
                const hidden = programFilter !== 'all' && p.type !== programFilter;
                if (hidden) return null;
                return (
                  <article
                    key={p.title}
                    className="fbi-program-card fbi-reveal"
                    style={{ '--fbi-tone': p.tone }}
                  >
                    <div className="fbi-top">
                      <span className="fbi-bigicon">{p.icon}</span>
                      <span className="fbi-badge">{p.badge}</span>
                    </div>
                    <div className="fbi-body">
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                      <a href={p.link}>{p.label}</a>
                    </div>
                  </article>
                );
              })}
            </div>

            {visiblePrograms.length === 0 && (
              <div className="fbi-empty">No guides in this category yet. Explore another category or browse all programs.</div>
            )}

            <p className="fbi-micro" style={{ marginTop: 20 }}>
              Guide links are suggested internal URLs for website development. Confirm published slugs and guide content before going live.
            </p>
          </div>
        </section>

        {/* ===== ROADMAP ===== */}
        <section className="fbi-ar" id="steps">
          <div className="fbi-container">
            <div className="fbi-ar-grid">
              <div className="fbi-ar-copy fbi-reveal">
                <div className="fbi-eyebrow">02 / Application roadmap</div>
                <h2>Application<br />help,<br /><span className="fbi-teal">without the<br />guesswork.</span></h2>
                <p>
                  Understand the application process from start to finish. Follow clear steps to explore programs,
                  prepare documents, apply through official agencies, and stay informed.
                </p>
                <div className="fbi-ar-btns">
                  <a className="fbi-btn" href="#documents">View document checklist <Icon name="arrowUpRight" /></a>
                  <a className="fbi-btn fbi-btn-light" href="#popular">Browse application guides</a>
                </div>
                <div className="fbi-ar-note">
                  <Icon name="check" />
                  <span>Independent guidance · Official agencies make all decisions</span>
                </div>
              </div>

              <div className="fbi-ar-main fbi-reveal">
                <div className="fbi-ar-toggle-row">
                  <div className="fbi-ar-toggle" role="group" aria-label="Choose a view">
                    <button type="button" aria-pressed={roadView === 'roadmap'} onClick={() => setRoadView('roadmap')}>
                      <Icon name="route" /> Application roadmap
                    </button>
                    <button type="button" aria-pressed={roadView === 'resources'} onClick={() => setRoadView('resources')}>
                      <Icon name="list" /> Resources &amp; guides
                    </button>
                  </div>
                </div>

                {roadView === 'roadmap' ? (
                  <>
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
                          onKeyDown={(e) => handleRoadKey(e, i)}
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
                          <a className="fbi-ar-link" href={step.url}>{step.link} <Icon name="arrowRight" /></a>
                        </div>
                        <div className="fbi-ar-art"><RoadmapArt icon={step.icon} rows={step.art} /></div>
                      </div>

                      <div className="fbi-ar-card-foot">
                        <span className="fbi-ar-journey">Your application journey</span>
                        <span className="fbi-ar-bar" aria-hidden="true">
                          <i style={{ width: `${((roadStep + 1) / ROADMAP_STEPS.length) * 100}%` }} />
                        </span>
                        <span className="fbi-ar-count">Step {roadStep + 1} of {ROADMAP_STEPS.length}</span>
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
                  </>
                ) : (
                  <div className="fbi-ar-res">
                    {ROADMAP_RESOURCES.map((r) => (
                      <a key={r.title} href={r.url} {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        <strong>{r.title}</strong>
                        <span>{r.desc}</span>
                        <em>{r.label} →</em>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="fbi-ar-feats">
              {ROADMAP_FEATURES.map((f) => (
                <div className="fbi-ar-feat fbi-reveal" key={f.title}>
                  <span className="fbi-ar-feat-icon"><Icon name={f.icon} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>

            <p className="fbi-ar-foot">
              Free Benefits Insider is an independent information resource. We do not determine eligibility, submit applications, or guarantee approval.{' '}
              <a href="/find-government-benefits/">Explore benefit resources →</a>
            </p>
          </div>
        </section>

        {/* ===== STATES ===== */}
        <section className="fbi-section fbi-section-alt" id="states">
          <div className="fbi-container">
            <div className="fbi-state-band fbi-reveal">
              <div>
                <div className="fbi-eyebrow" style={{ color: '#8bdad8' }}>04 / Explore by location</div>
                <h2>Find your state&apos;s <span style={{ color: '#7fe0d7' }}>application resources.</span></h2>
                <p style={{ margin: '19px 0' }}>
                  SNAP, Medicaid, cash assistance and other programs may have different application portals in different states. Start with the state where you live.
                </p>
                <div className="fbi-hero-points" style={{ color: '#cae4e3' }}>
                  <span>State program guidance</span>
                  <span>Official agency websites</span>
                </div>
              </div>
              <div className="fbi-state-card">
                <h3>Where do you want to apply?</h3>
                <div className="fbi-field">
                  <label htmlFor="state-main">Select a U.S. state</label>
                  <select
                    id="state-main"
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                  >
                    <option value="">Choose your state</option>
                    {STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                  </select>
                </div>
                <div className="fbi-state-result">
                  {stateHint ? (
                    <>
                      <strong>{selectedState} benefits application resources</strong>
                      Explore {stateHint}. Confirm current rules with the official state agency.
                    </>
                  ) : (
                    <>
                      <strong>Find local application information</strong>
                      Select a state to see an example of the local programs to research.
                    </>
                  )}
                </div>
                <a className="fbi-btn" href={stateLink}>
                  {selectedState ? `Explore ${selectedState} Guides ↗` : 'Browse All States ↗'}
                </a>
                <p className="fbi-micro" style={{ margin: '10px 0 0' }}>
                  State resource pages must be populated with verified agency links before publication.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== DOCUMENTS ===== */}
        <section className="fbi-section" id="documents">
          <div className="fbi-container fbi-document-grid">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">05 / Be prepared</div>
              <h2>Documents you <span className="fbi-teal">may need.</span></h2>
              <p style={{ marginTop: 18 }}>
                Every program decides what documentation it requires. These are common examples—not a universal checklist or an application form.
              </p>
              <div className="fbi-doc-list">
                <div className="fbi-doc-tile"><i>▤</i> Identity or residency evidence, if required</div>
                <div className="fbi-doc-tile"><i>⌂</i> Household members and address information</div>
                <div className="fbi-doc-tile"><i>$</i> Income and employment information</div>
                <div className="fbi-doc-tile"><i>✓</i> Program-specific verification documents</div>
              </div>
              <a className="fbi-btn fbi-btn-light" href="/documents-required-for-benefits/" style={{ marginTop: 24 }}>
                View Complete Documents Guide ↗
              </a>
            </div>

            <div className="fbi-checkpanel fbi-reveal">
              <div className="fbi-check-head">
                <h3>My preparation checklist</h3>
                <span>{readyCount} of {CHECK_ITEMS.length} ready</span>
              </div>
              <div className="fbi-check-body">
                <p className="fbi-micro">
                  Tick items as you prepare. This sample checklist stays in your browser session and is not submitted to Free Benefits Insider.
                </p>
                <div className="fbi-check-progress">
                  <div style={{ width: `${(readyCount / CHECK_ITEMS.length) * 100}%` }} />
                </div>
                <div>
                  {CHECK_ITEMS.map((item, i) => (
                    <label className="fbi-check-line" key={i}>
                      <input type="checkbox" checked={checkboxes[i]} onChange={() => toggleCheck(i)} />
                      {item}
                    </label>
                  ))}
                </div>
                <div className="fbi-check-foot">
                  <span className="fbi-micro">Only share documents with a verified agency.</span>
                  <button type="button" onClick={resetChecks}>Reset checklist ↺</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== AFTER APPLY ===== */}
        <section className="fbi-section fbi-section-alt" id="after">
          <div className="fbi-container">
            <div className="fbi-section-head fbi-reveal">
              <div className="fbi-eyebrow">06 / After you apply</div>
              <h2>What happens <span className="fbi-teal">next?</span></h2>
              <p>An application may involve more than submission. Here&apos;s where to look for help after you have applied.</p>
            </div>
            <div className="fbi-after-grid">
              {[
                { num: '01', title: 'Application pending', desc: 'Find out how to check status and which official agency to contact for an update.', link: '/benefits-application-pending/', label: 'Check next steps ↗' },
                { num: '02', title: 'More information requested', desc: 'Learn what to do if an agency asks for documents or additional verification.', link: '/benefits-missing-documents/', label: 'Explore document help ↗' },
                { num: '03', title: 'Application denied', desc: 'Understand notices, possible appeals and why deadlines vary by program.', link: '/how-to-appeal-benefits-denial/', label: 'Explore appeal information ↗' },
                { num: '04', title: 'Renewing benefits', desc: 'Review renewal and recertification information for ongoing assistance.', link: '/how-to-renew-benefits/', label: 'Learn about renewals ↗' },
              ].map((a) => (
                <article className="fbi-after-card fbi-reveal" key={a.num}>
                  <span className="fbi-num">{a.num}</span>
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                  <a href={a.link}>{a.label}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== HELP ===== */}
        <section className="fbi-section">
          <div className="fbi-container fbi-help-layout">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">07 / Finding assistance</div>
              <h2>Need a hand with <span className="fbi-teal">the application?</span></h2>
              <p style={{ marginTop: 18 }}>
                You may be able to get support through official benefit offices, community organizations and enrollment assistance programs. Start with verified, program-specific resources.
              </p>
              <a className="fbi-btn" href="https://www.usa.gov/benefit-finder" target="_blank" rel="noopener noreferrer">
                Explore USA.gov Benefit Finder ↗
              </a>
              <p className="fbi-micro" style={{ marginTop: 14 }}>
                External official government information resource. Availability of services and eligibility are determined by the relevant agencies.
              </p>
            </div>
            <div className="fbi-helper-card fbi-reveal">
              <div className="fbi-helper-row"><b>⌂</b><div><strong>Local government benefits offices</strong><small>Find the agency responsible for your program.</small></div></div>
              <div className="fbi-helper-row"><b>♡</b><div><strong>Healthcare enrollment assistance</strong><small>Check official Medicaid and coverage resources.</small></div></div>
              <div className="fbi-helper-row"><b>▤</b><div><strong>Housing and community organizations</strong><small>Look for legitimate local organizations and authorized offices.</small></div></div>
              <div className="fbi-helper-row"><b>✓</b><div><strong>Nonprofit application assistance</strong><small>Confirm the organization&apos;s role and whether services have a cost.</small></div></div>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="fbi-section fbi-section-alt" id="faq">
          <div className="fbi-container fbi-faq-layout">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">08 / Common questions</div>
              <h2>Answers before <span className="fbi-teal">you apply.</span></h2>
              <p style={{ marginTop: 17 }}>
                Explore common questions about program applications, eligibility and next steps.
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

        {/* ===== CTA ===== */}
        <section className="fbi-section">
          <div className="fbi-container">
            <div className="fbi-cta-box fbi-reveal">
              <div>
                <div className="fbi-eyebrow">Start with clear information</div>
                <h2>Ready to find the <span className="fbi-teal">right benefits program?</span></h2>
                <p style={{ marginTop: 15 }}>
                  Choose your assistance category, understand the requirements and continue through the official application process.
                </p>
              </div>
              <div className="fbi-right">
                <h3>Take your next step</h3>
                <p>Explore programs and read their application guides before submitting your information.</p>
                <div className="fbi-actions">
                  <a href="/find-government-benefits/" className="fbi-btn">Find Government Benefits ↗</a>
                  <a href="#categories" className="fbi-btn fbi-btn-light">Browse Application Guides ↗</a>
                </div>
                <p className="fbi-micro" style={{ margin: '15px 0 0' }}>
                  Independent informational website. We do not approve or process government benefit applications.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}