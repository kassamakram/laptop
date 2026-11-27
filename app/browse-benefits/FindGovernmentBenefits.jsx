'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import './find-government-benefits.css';

/* ---------- Icons ---------- */
const Ico = ({ children, className = 'fbg-ico', ...rest }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...rest}
  >
    {children}
  </svg>
);

const ArrowRight = () => <path d="M5 12h14m-6-6 6 6-6 6" />;
const Check = () => <path d="m5 12 4 4L19 6" />;
const Shield = () => (
  <>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-4" />
  </>
);
const MapIco = () => (
  <>
    <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15" />
  </>
);
const DocIco = () => (
  <>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M8 13h8M8 17h8" />
  </>
);

/* ---------- Data ---------- */
const STATES = [
  { name: 'Alabama', slug: '/', snap: 'Alabama Food Assistance Program', featured: [] },
  { name: 'Alaska', slug: '/', snap: 'Alaska SNAP', featured: [] },
  { name: 'Arizona', slug: '/', snap: 'Nutrition Assistance', featured: [] },
  { name: 'Arkansas', slug: '/', snap: 'Arkansas SNAP', featured: [] },
  { name: 'California', slug: '/', snap: 'CalFresh', featured: ['CalFresh', 'Medi-Cal', 'CalWORKs'] },
  { name: 'Colorado', slug: '/', snap: 'Colorado SNAP / Food Assistance', featured: [] },
  { name: 'Connecticut', slug: '/', snap: 'Connecticut SNAP', featured: [] },
  { name: 'Delaware', slug: '/', snap: 'Food Supplement Program', featured: [] },
  { name: 'Florida', slug: '/', snap: 'Florida SNAP', featured: ['Florida SNAP', 'Florida Medicaid', 'Temporary Cash Assistance'] },
  { name: 'Georgia', slug: '/', snap: 'Georgia SNAP', featured: ['Georgia SNAP', 'Georgia Medicaid', 'TANF'] },
  { name: 'Hawaii', slug: '/', snap: 'Hawaii SNAP', featured: [] },
  { name: 'Idaho', slug: '/', snap: 'Idaho SNAP', featured: [] },
  { name: 'Illinois', slug: '/', snap: 'Illinois SNAP', featured: [] },
  { name: 'Indiana', slug: '/', snap: 'Indiana SNAP', featured: [] },
  { name: 'Iowa', slug: '/', snap: 'Iowa SNAP', featured: [] },
  { name: 'Kansas', slug: '/', snap: 'Kansas Food Assistance', featured: [] },
  { name: 'Kentucky', slug: '/', snap: 'Kentucky SNAP', featured: [] },
  { name: 'Louisiana', slug: '/', snap: 'Louisiana SNAP', featured: [] },
  { name: 'Maine', slug: '/', snap: 'Food Supplement Program', featured: [] },
  { name: 'Maryland', slug: '/', snap: 'Maryland SNAP', featured: [] },
  { name: 'Massachusetts', slug: '/', snap: 'Massachusetts SNAP', featured: [] },
  { name: 'Michigan', slug: '/', snap: 'Food Assistance Program (FAP)', featured: [] },
  { name: 'Minnesota', slug: '/', snap: 'Minnesota SNAP', featured: [] },
  { name: 'Mississippi', slug: '/', snap: 'Mississippi SNAP', featured: [] },
  { name: 'Missouri', slug: '/', snap: 'Missouri SNAP', featured: [] },
  { name: 'Montana', slug: '/', snap: 'Montana SNAP', featured: [] },
  { name: 'Nebraska', slug: '/', snap: 'Nebraska SNAP', featured: [] },
  { name: 'Nevada', slug: '/', snap: 'Nevada SNAP', featured: [] },
  { name: 'New Hampshire', slug: '/', snap: 'New Hampshire SNAP', featured: [] },
  { name: 'New Jersey', slug: '/', snap: 'New Jersey SNAP', featured: [] },
  { name: 'New Mexico', slug: '/', snap: 'New Mexico SNAP', featured: [] },
  { name: 'New York', slug: '/', snap: 'New York SNAP', featured: ['New York SNAP', 'New York Medicaid', 'HEAP'] },
  { name: 'North Carolina', slug: '/', snap: 'Food and Nutrition Services (FNS)', featured: ['Food and Nutrition Services', 'NC Medicaid', 'Work First'] },
  { name: 'North Dakota', slug: '/', snap: 'North Dakota SNAP', featured: [] },
  { name: 'Ohio', slug: '/', snap: 'Ohio Food Assistance', featured: [] },
  { name: 'Oklahoma', slug: '/', snap: 'Oklahoma SNAP', featured: [] },
  { name: 'Oregon', slug: '/', snap: 'Oregon SNAP', featured: [] },
  { name: 'Pennsylvania', slug: '/', snap: 'Pennsylvania SNAP', featured: [] },
  { name: 'Rhode Island', slug: '/', snap: 'Rhode Island SNAP', featured: [] },
  { name: 'South Carolina', slug: '/', snap: 'South Carolina SNAP', featured: [] },
  { name: 'South Dakota', slug: '/', snap: 'South Dakota SNAP', featured: [] },
  { name: 'Tennessee', slug: '/', snap: 'Tennessee SNAP', featured: [] },
  { name: 'Texas', slug: '/', snap: 'Texas SNAP', featured: ['Texas SNAP', 'Texas Medicaid', 'TANF'] },
  { name: 'Utah', slug: '/', snap: 'Utah SNAP', featured: [] },
  { name: 'Vermont', slug: '/', snap: '3SquaresVT', featured: [] },
  { name: 'Virginia', slug: '/', snap: 'Virginia SNAP', featured: [] },
  { name: 'Washington', slug: '/', snap: 'Basic Food', featured: [] },
  { name: 'West Virginia', slug: '/', snap: 'West Virginia SNAP', featured: [] },
  { name: 'Wisconsin', slug: '/', snap: 'FoodShare Wisconsin', featured: [] },
  { name: 'Wyoming', slug: '/', snap: 'Wyoming SNAP', featured: [] },
  { name: 'Washington, D.C.', slug: '/', snap: 'District of Columbia SNAP', featured: [] },
];

const TOPICS = [
  {
    name: 'Food assistance',
    svg: (
      <Ico>
        <path d="M3 10h18l-2 11H5zM8 10l4-7 4 7M9 14v4m6-4v4" />
      </Ico>
    ),
  },
  {
    name: 'Healthcare',
    svg: (
      <Ico>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
        <path d="M3.8 12h4l2-3 3 6 2-3h5" />
      </Ico>
    ),
  },
  {
    name: 'Housing support',
    svg: (
      <Ico>
        <path d="m3 10 9-7 9 7v11H3zM9 21v-7h6v7" />
      </Ico>
    ),
  },
  {
    name: 'Cash & income',
    svg: (
      <Ico>
        <rect x="3" y="6" width="18" height="15" rx="2" />
        <path d="M3 10h18M6 6V3h12" />
      </Ico>
    ),
  },
  {
    name: 'Utilities',
    svg: (
      <Ico>
        <path d="m13 2-9 12h7l-1 8 10-12h-7z" />
      </Ico>
    ),
  },
  {
    name: 'Education',
    svg: (
      <Ico>
        <path d="m2 9 10-5 10 5-10 5zM6 11v6c4 4 8 4 12 0v-6M22 9v8" />
      </Ico>
    ),
  },
  {
    name: 'Employment',
    svg: (
      <Ico>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V4h8v3M3 13h18" />
      </Ico>
    ),
  },
  {
    name: 'Phone & internet',
    svg: (
      <Ico>
        <path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8.5 16a6 6 0 0 1 7 0M12 20h.01" />
      </Ico>
    ),
  },
];

const CATEGORY_TILES = [
  { topic: 0, label: 'Explore Food assistance', strong: 'Food assistance', small: 'SNAP, WIC, SUN Bucks, school meals', icon: TOPICS[0].svg },
  { topic: 1, label: 'Explore Healthcare', strong: 'Healthcare', small: 'Medicaid, CHIP and medical coverage', icon: TOPICS[1].svg },
  { topic: 2, label: 'Explore Housing support', strong: 'Housing support', small: 'Section 8, public housing and rental help', icon: TOPICS[2].svg },
  { topic: 3, label: 'Explore Cash & income', strong: 'Cash & income', small: 'TANF, SSI, SSDI and unemployment', icon: TOPICS[3].svg },
  { topic: 4, label: 'Explore Utilities', strong: 'Utilities', small: 'LIHEAP, weatherization and utility bills', icon: TOPICS[4].svg },
  { topic: 5, label: 'Explore Education', strong: 'Education', small: 'Pell Grants, FAFSA and student support', icon: TOPICS[5].svg },
  { topic: 6, label: 'Explore Employment', strong: 'Employment', small: 'Job training and unemployment support', icon: TOPICS[6].svg },
  { topic: 7, label: 'Explore Phone & internet', strong: 'Phone & internet', small: 'Lifeline and connectivity resources', icon: TOPICS[7].svg },
];

const TOPIC_DETAILS = [
  { title: 'Food assistance programs', desc: 'Find food benefit programs including SNAP, WIC and nutrition support.', programs: ['SNAP / food benefits', 'WIC', 'SUN Bucks', 'Free school meals'] },
  { title: 'Healthcare assistance', desc: 'Explore health coverage and medical assistance offered through relevant agencies.', programs: ['Medicaid', 'CHIP', 'Medicare Savings Programs', 'Medicare Extra Help'] },
  { title: 'Housing assistance', desc: 'Learn about rental assistance and public housing programs.', programs: ['Section 8 vouchers', 'Public housing', 'Rental assistance', 'Housing support'] },
  { title: 'Cash and financial assistance', desc: 'Understand cash, disability, and income-support resources.', programs: ['TANF', 'SSI', 'SSDI', 'Unemployment benefits'] },
  { title: 'Utility assistance', desc: 'Learn about energy bills and weatherization resources.', programs: ['LIHEAP', 'Weatherization assistance', 'Utility bill help', 'Emergency utility aid'] },
  { title: 'Education assistance', desc: 'Explore grants and school-related assistance.', programs: ['FAFSA', 'Pell Grants', 'Head Start', 'Childcare assistance'] },
  { title: 'Employment assistance', desc: 'Learn about unemployment and job training options.', programs: ['Unemployment insurance', 'Workforce development', 'Job training', 'Career support'] },
  { title: 'Phone and internet resources', desc: 'Learn about connectivity support and independent technology assistance.', programs: ['Lifeline service discount', 'Affordable internet', 'Nonprofit devices', 'Digital inclusion'] },
];

const SNAP_NAMES = [
  ['California', 'CalFresh'],
  ['Michigan', 'Food Assistance Program (FAP)'],
  ['North Carolina', 'Food and Nutrition Services (FNS)'],
  ['Vermont', '3SquaresVT'],
  ['Washington', 'Basic Food'],
  ['Wisconsin', 'FoodShare Wisconsin'],
];

const FAQS = [
  { q: 'Do benefits have different names in different states?', a: 'Yes. Many programs have federal rules but state-specific names or agencies. SNAP is called CalFresh in California and FoodShare in Wisconsin, for example.' },
  { q: 'Can I apply for benefits in another state?', a: 'Most state-administered programs require you to apply where you live. Always check the rules of the specific program and the responsible state agency.' },
  { q: 'Are all benefits available in every state?', a: 'Many federal programs operate nationwide, but eligibility, funding, applications and local availability may vary. Some programs are state or locally funded.' },
  { q: 'Can I receive more than one benefit?', a: 'Some households may qualify for multiple programs. Each benefit has its own rules, including how certain income or other benefits are counted.' },
  { q: 'Does Free Benefits Insider process applications?', a: 'No. We are an independent information website. Applications and eligibility decisions are handled by the responsible official agency or program provider.' },
];

const QUICK_PICKS = ['California', 'Texas', 'Florida', 'New York', 'North Carolina', 'Georgia'];
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/* ---------- Helpers ---------- */
// const stateHref = (s) => `/${s.slug}`;
const findState = (value) =>
  STATES.find((s) => s.name === value || s.slug === value) ||
  STATES.find((s) => s.name === 'California');

/* ---------- Component ---------- */
export default function FindGovernmentBenefits() {
  const [selectedState, setSelectedState] = useState('california');
  const [category, setCategory] = useState('All assistance');
  const [zip, setZip] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [letter, setLetter] = useState('All');
  const [topicIndex, setTopicIndex] = useState(0);

  const revealObserver = useRef(null);

  /* IntersectionObserver for fade-in */
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.fbg-fade-in').forEach((el) => el.classList.add('fbg-visible'));
      return;
    }
    revealObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('fbg-visible');
            revealObserver.current.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.fbg-fade-in').forEach((el) => revealObserver.current.observe(el));
    return () => revealObserver.current?.disconnect();
  }, []);

  /* Derived */
  const current = findState(selectedState);
  const previewPills = current.featured.length
    ? current.featured
    : [current.snap, 'Medicaid', 'Housing & utilities'];
  const stateInitial = current.name === 'Washington, D.C.' ? 'DC' : current.name.slice(0, 2).toUpperCase();

  const filteredStates = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return STATES.filter(
      (s) =>
        (letter === 'All' || s.name.startsWith(letter)) &&
        s.name.toLowerCase().includes(term)
    );
  }, [searchTerm, letter]);

  const currentTopic = TOPIC_DETAILS[topicIndex];
  const currentTopicMeta = TOPICS[topicIndex];

  /* Handlers */
  const handleOpenState = () => {
    if (!selectedState) return;
    window.location.href = stateHref(findState(selectedState));
  };

  const handleAlphabetClick = (l) => {
    setLetter(l);
    if (searchTerm) setSearchTerm('');
  };

  const handleClear = () => {
    setSearchTerm('');
    setLetter('All');
  };

  const handleCategoryClick = (idx) => {
    setTopicIndex(idx);
    document.getElementById('fbg-benefit-types')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* Render */
  return (
    <div className="fbg-body">
      <main>
        {/* ===== HERO ===== */}
        <section className="fbg-hero">
          <div className="fbg-container fbg-hero-grid">
            <div>
              <div className="fbg-eyebrow">BENEFITS DIRECTORY / UNITED STATES</div>
              <h1>Find Government Benefits <span className="fbg-teal">in Your State.</span></h1>
              <p>
                Find information about food assistance, healthcare, housing, cash support, utility bills and more.
                Explore the programs and application resources relevant to where you live.
              </p>
              <div className="fbg-hero-actions">
                <a href="#fbg-state-finder" className="fbg-btn fbg-primary">
                  Find my state <Ico><ArrowRight /></Ico>
                </a>
                <a href="#fbg-all-states" className="fbg-btn">Browse all states</a>
              </div>
              <div className="fbg-hero-meta">
                <span><Ico><Check /></Ico> 50 states + Washington, D.C.</span>
                <span><Ico><Check /></Ico> Clear program guidance</span>
                <span><Ico><Check /></Ico> Independent information</span>
              </div>
            </div>

            <div className="fbg-hero-display" aria-label="Illustration of a U.S. state directory">
              <div className="fbg-map-panel">
                <div className="fbg-panel-top">
                  <span>Benefits across America</span>
                  <span>● STATE RESOURCE FINDER</span>
                </div>
                <svg className="fbg-map" viewBox="0 0 560 285" role="img" aria-label="Stylized map of the contiguous United States">
                  <path
                    className="fbg-map-outline"
                    d="M74 79 L103 82 120 87 147 89 162 86 178 92 198 91 217 97 238 95 252 107 271 106 282 116 302 113 317 124 328 121 343 128 359 125 374 117 401 117 417 126 431 128 448 118 458 129 477 120 486 133 476 147 454 152 443 164 429 169 420 184 405 187 401 202 388 205 381 224 366 215 354 207 342 205 329 191 313 189 300 184 287 190 272 189 263 206 249 210 240 219 226 217 211 230 194 218 184 216 177 201 159 198 151 183 139 183 131 170 117 166 110 153 98 149 98 137 88 132 87 115 78 107 Z"
                  />
                  <path
                    className="fbg-map-inner"
                    d="M145 95 150 177m40-81 7 112m44-110 0 112m45-99 0 80m45-71 0 75m44-70 0 85m38-85-7 65M95 141l365 5M123 174l300 5"
                  />
                  <circle className="fbg-map-marker" cx="115" cy="149" r="7" />
                  <circle className="fbg-map-marker" cx="247" cy="173" r="7" />
                  <circle className="fbg-map-marker" cx="410" cy="145" r="7" />
                  <circle className="fbg-map-marker" cx="339" cy="190" r="7" />
                </svg>
                <div className="fbg-map-caption">
                  <div>
                    <strong>Explore by location</strong>
                    <br />
                    Find state-specific program information
                  </div>
                  <span className="fbg-state-tag">50 states + D.C.</span>
                </div>
              </div>
              <div className="fbg-float-chip fbg-chip1">
                <span className="fbg-chip-icon"><Ico><Shield /></Ico></span> Find official resources
              </div>
              <div className="fbg-float-chip fbg-chip2">
                <span className="fbg-chip-icon"><Ico><MapIco /></Ico></span> State-specific guidance
              </div>
            </div>
          </div>
        </section>

        {/* ===== QUICKSTRIP ===== */}
        <div className="fbg-container fbg-quickstrip">
          <div className="fbg-quickstrip-inner">
            <div className="fbg-strip-item">
              <span className="fbg-strip-icon"><Ico><MapIco /></Ico></span>
              <span><strong>Browse by state</strong>Explore local program guides</span>
            </div>
            <div className="fbg-strip-item">
              <span className="fbg-strip-icon"><Ico><Shield /></Ico></span>
              <span><strong>Understand eligibility</strong>Learn what requirements may apply</span>
            </div>
            <div className="fbg-strip-item">
              <span className="fbg-strip-icon"><Ico><DocIco /></Ico></span>
              <span><strong>Find application help</strong>Reach relevant official resources</span>
            </div>
          </div>
        </div>

        {/* ===== STATE FINDER ===== */}
        <section className="fbg-section" id="fbg-state-finder">
          <div className="fbg-container">
            <div className="fbg-section-head fbg-fade-in">
              <div className="fbg-eyebrow">01 / FIND YOUR STATE</div>
              <h2>Where are you looking for <span className="fbg-teal">benefits?</span></h2>
              <p>
                Choose your state to preview common assistance programs and open its benefits guide.
                Program names and application rules can differ by location.
              </p>
            </div>

            <div className="fbg-finder-layout">
              <div className="fbg-finder-card fbg-fade-in">
                <div className="fbg-eyebrow">START HERE</div>
                <h3>Find state resources.</h3>
                <p>Select a state to update your guide preview.</p>

                <label className="fbg-field-label" htmlFor="fbg-state-select">
                  Choose your state or district
                </label>
                <select
                  id="fbg-state-select"
                  className="fbg-field"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                >
                  <option value="">Select a state</option>
                  {STATES.map((s) => (
                    <option key={s.slug} value={s.slug}>{s.name}</option>
                  ))}
                </select>

                <div className="fbg-finder-rows">
                  <div>
                    <label className="fbg-field-label" htmlFor="fbg-category-select">Interested in</label>
                    <select
                      id="fbg-category-select"
                      className="fbg-field"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option>All assistance</option>
                      <option>Food assistance</option>
                      <option>Healthcare</option>
                      <option>Housing</option>
                      <option>Cash assistance</option>
                      <option>Utility assistance</option>
                      <option>Education</option>
                    </select>
                  </div>
                  <div>
                    <label className="fbg-field-label" htmlFor="fbg-zip-input">
                      ZIP code <span style={{ color: '#8199a3', fontWeight: 500 }}>(optional)</span>
                    </label>
                    <input
                      className="fbg-field"
                      id="fbg-zip-input"
                      inputMode="numeric"
                      maxLength={5}
                      pattern="[0-9]*"
                      placeholder="e.g. 90210"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOpenState}
                  className="fbg-btn fbg-primary"
                  style={{ width: '100%', marginTop: 21 }}
                >
                  Explore state benefits <Ico><ArrowRight /></Ico>
                </button>

                <div className="fbg-finder-note">
                  This finder opens state resource guides. It does not check eligibility or submit benefit applications.
                </div>
              </div>

              <div className="fbg-preview-card fbg-fade-in">
                <div>
                  <span className="fbg-state-tag">
                    <Ico><MapIco /></Ico> STATE GUIDE PREVIEW
                  </span>
                  <div className="fbg-preview-main">
                    <div className="fbg-state-monogram">{stateInitial}</div>
                    <div>
                      <h3>{current.name} benefits</h3>
                      <p>
                        Explore {current.name} assistance information, program names and where to find official
                        application resources.
                      </p>
                    </div>
                  </div>
                  <div className="fbg-eyebrow" style={{ marginTop: 20 }}>COMMON PROGRAMS TO EXPLORE</div>
                  <div className="fbg-pill-row">
                    {previewPills.map((p, i) => <span className="fbg-pill" key={i}>{p}</span>)}
                  </div>
                </div>
                <div className="fbg-preview-bottom">
                  <small>Information varies by program and agency.</small>
                  <a  className="fbg-btn fbg-small">
                    Open {current.name} guide <Ico><ArrowRight /></Ico>
                  </a>
                </div>
              </div>
            </div>

            <div className="fbg-popular-picks">
              <span style={{ fontSize: 11, color: 'var(--fbg-muted)', fontWeight: 800, padding: '8px 0' }}>QUICK PICKS:</span>
              {QUICK_PICKS.map((name) => (
                <button
                  key={name}
                  className={`fbg-pick${current.name === name ? ' fbg-active' : ''}`}
                  onClick={() => setSelectedState(findState(name).slug)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ALL STATES ===== */}
        <section className="fbg-section fbg-soft" id="fbg-all-states">
          <div className="fbg-container">
            <div className="fbg-section-head fbg-fade-in">
              <div className="fbg-eyebrow">02 / COMPLETE STATE DIRECTORY</div>
              <h2>Browse all <span className="fbg-teal">50 states.</span></h2>
              <p>
                Search by name or choose a letter. Every state opens its own dedicated page, where verified local
                resources can be published.
              </p>
            </div>

            <div className="fbg-directory-top">
              <div className="fbg-directory-controls">
                <span className="fbg-count">
                  {filteredStates.length} {filteredStates.length === 1 ? 'location' : 'locations'}
                </span>
                <input
                  className="fbg-field"
                  type="search"
                  aria-label="Search states"
                  placeholder="Search a state..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    if (e.target.value) setLetter('All');
                  }}
                />
              </div>
              <button type="button" onClick={handleClear} className="fbg-btn fbg-small">Clear filters</button>
            </div>

            <div className="fbg-alphabet" aria-label="Filter by first letter">
              <button
                className={letter === 'All' ? 'fbg-active' : ''}
                onClick={() => handleAlphabetClick('All')}
              >
                All
              </button>
              {LETTERS.map((l) => (
                <button
                  key={l}
                  className={letter === l ? 'fbg-active' : ''}
                  disabled={!STATES.some((s) => s.name.startsWith(l))}
                  onClick={() => handleAlphabetClick(l)}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="fbg-state-grid">
              {filteredStates.length ? (
                filteredStates.map((s) => (
                  <a className="fbg-state-button" >
                    <span>{s.name}</span>
                    <Ico><path d="m9 18 6-6-6-6" /></Ico>
                  </a>
                ))
              ) : (
                <div className="fbg-empty" style={{ gridColumn: '1/-1' }}>
                  No matching location. Try another name or clear filters.
                </div>
              )}
            </div>

            <div className="fbg-directory-foot">
              Washington, D.C. is listed separately from the 50 states. State guide links use the suggested site URL
              structure and should be published with verified local information.
            </div>
          </div>
        </section>

        {/* ===== CATEGORIES ===== */}
        <section className="fbg-section">
          <div className="fbg-container">
            <div className="fbg-section-head fbg-fade-in">
              <div className="fbg-eyebrow">03 / EXPLORE BENEFITS</div>
              <h2>What kind of help are <span className="fbg-teal">you looking for?</span></h2>
              <p>
                Explore the kinds of assistance commonly covered on state pages. Categories help you find the right
                program guide faster.
              </p>
            </div>
            <div className="fbg-category-grid">
              {CATEGORY_TILES.map((c) => (
                <button
                  key={c.topic}
                  className="fbg-category-tile"
                  type="button"
                  aria-label={c.label}
                  onClick={() => handleCategoryClick(c.topic)}
                >
                  <span className="fbg-cat-icon">{c.icon}</span>
                  <strong>{c.strong}</strong>
                  <small>{c.small}</small>
                  <span className="fbg-cat-arrow">
                    Explore category <Ico><ArrowRight /></Ico>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ===== BENEFIT TYPES ===== */}
        <section className="fbg-section fbg-soft" id="fbg-benefit-types">
          <div className="fbg-container fbg-topic-layout">
            <div className="fbg-topic-left fbg-fade-in">
              <div className="fbg-eyebrow">04 / COMMON BENEFIT TYPES</div>
              <h2>Find assistance <span className="fbg-teal">for your needs.</span></h2>
              <p>Choose a category to see examples of programs that a state benefits guide may cover.</p>
              <div className="fbg-topic-tabs">
                {TOPICS.map((t, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`fbg-topic-tab${topicIndex === i ? ' fbg-active' : ''}`}
                    onClick={() => setTopicIndex(i)}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="fbg-topic-details fbg-fade-in">
              <div className="fbg-topic-banner">
                <span className="fbg-cat-icon">{currentTopicMeta.svg}</span>
                <div>
                  <div className="fbg-eyebrow">SELECTED CATEGORY</div>
                  <strong>{currentTopicMeta.name.toUpperCase()}</strong>
                </div>
              </div>
              <div className="fbg-topic-content">
                <h3>{currentTopic.title}</h3>
                <p>{currentTopic.desc}</p>
                <div className="fbg-program-list">
                  {currentTopic.programs.map((p) => <span key={p}>{p}</span>)}
                </div>
                <a href="#fbg-state-finder" className="fbg-btn fbg-primary fbg-small">
                  Find programs in your state <Ico><ArrowRight /></Ico>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SNAP NAMES ===== */}
        <section className="fbg-section">
          <div className="fbg-container fbg-snap-layout">
            <div className="fbg-snap-feature fbg-fade-in">
              <div className="fbg-eyebrow">05 / PROGRAM NAMES</div>
              <h3  style={{ color: '#fff' }}>SNAP may have a different name in your state.</h3>
              <p>
                Knowing the local program name can make it easier to recognize the right agency or application
                instructions.
              </p>
              <a href="#fbg-state-finder" className="fbg-btn fbg-small">
                Find my state <Ico><ArrowRight /></Ico>
              </a>
            </div>
            <div className="fbg-fade-in">
              <div className="fbg-section-head">
                <h2 style={{ fontSize: 30 }}>Recognize your state&apos;s <span className="fbg-teal">food benefits.</span></h2>
                <p>Some examples of state-specific SNAP names:</p>
              </div>
              <div className="fbg-snap-table">
                <div className="fbg-snap-table-head">
                  <span>State</span>
                  <span>Program name</span>
                </div>
                {SNAP_NAMES.map(([state, name]) => (
                  <div className="fbg-snap-row" key={state}>
                    <span>{state}</span>
                    <span>{name}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 11, marginTop: 12 }}>
                Names are informational examples. Confirm current terminology and application requirements with each
                state agency.
              </p>
            </div>
          </div>
        </section>

        {/* ===== STEPS ===== */}
        <section className="fbg-section fbg-soft">
          <div className="fbg-container">
            <div className="fbg-section-head fbg-fade-in">
              <div className="fbg-eyebrow">06 / YOUR NEXT STEPS</div>
              <h2>From finding your state to <span className="fbg-teal">applying.</span></h2>
              <p>
                Free Benefits Insider helps with research and navigation. Your application is handled through the
                official agency.
              </p>
            </div>
            <div className="fbg-steps">
              {[
                { n: '01', t: 'Select your state', d: 'Open the state directory and choose your location.' },
                { n: '02', t: 'Explore the programs', d: 'Compare benefit categories and read program-specific guides.' },
                { n: '03', t: 'Review the requirements', d: 'Check eligibility, documents, deadlines and application methods.' },
                { n: '04', t: 'Apply through the agency', d: 'Visit the verified official portal or contact the responsible office.' },
              ].map((s) => (
                <div className="fbg-step-card fbg-fade-in" key={s.n}>
                  <div className="fbg-step-num">{s.n}</div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <a className="fbg-btn fbg-primary" href="/apply-for-benefits/">
                View application help <Ico><ArrowRight /></Ico>
              </a>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="fbg-section">
          <div className="fbg-container fbg-faq-layout">
            <div className="fbg-fade-in">
              <div className="fbg-eyebrow">07 / COMMON QUESTIONS</div>
              <h2>Questions, <span className="fbg-teal">answered.</span></h2>
              <p>Key things to understand when exploring government benefits in different states.</p>
            </div>
            <div className="fbg-fade-in">
              {FAQS.map((f) => (
                <details className="fbg-faq" key={f.q}>
                  <summary>
                    {f.q}
                    <span className="fbg-plus">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FINAL CTA ===== */}
        <section className="fbg-final-cta">
          <div className="fbg-container fbg-final-box">
            <div>
              <div className="fbg-eyebrow">FIND HELPFUL RESOURCES</div>
              <h2>Your state is a good <span className="fbg-teal">place to start.</span></h2>
              <p>Explore programs, understand local requirements and continue through the responsible official agency.</p>
            </div>
            <a className="fbg-btn fbg-primary" href="#fbg-state-finder">
              Find benefits in my state <Ico><ArrowRight /></Ico>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}