'use client';

import { useEffect, useMemo, useState } from 'react';
import './find-benefits-you-may-qualify.css';

/* ---------- Data ---------- */
const STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware',
  'Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana',
  'Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana',
  'Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina',
  'North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina',
  'South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia',
  'Wisconsin','Wyoming','Washington, D.C.',
];

const CATEGORIES = [
  ['food', '🥕', 'Food & groceries'],
  ['health', '♡', 'Healthcare'],
  ['cash', '＄', 'Cash assistance'],
  ['housing', '⌂', 'Housing & rent'],
  ['utility', '⚡', 'Energy & utilities'],
  ['family', '♧', 'Babies & children'],
  ['education', '✎', 'College & education'],
  ['connect', '▣', 'Phone & internet'],
  ['technology', '⌘', 'Laptops & tablets'],
  ['jobs', '▤', 'Jobs & training'],
  ['senior', '✦', 'Seniors & disability'],
];

const BENEFITS = [
  ['snap', 'SNAP / EBT'],
  ['tanf', 'TANF / cash assistance'],
  ['wic', 'WIC'],
  ['school', 'School meals'],
  ['sun', 'SUN Bucks'],
  ['medicaid', 'Medicaid'],
  ['chip', 'CHIP'],
  ['medicare', 'Medicare'],
  ['ssi', 'SSI'],
  ['ssdi', 'SSDI'],
  ['retirement', 'Social Security retirement'],
  ['unemployment', 'Unemployment benefits'],
  ['veterans', 'Veterans Pension'],
  ['housing', 'Housing voucher / public housing'],
  ['liheap', 'LIHEAP'],
  ['pell', 'Pell Grant / student aid'],
  ['headstart', 'Head Start'],
];

const INFO_CARDS = [
  { icon: '🥕', title: 'Food & family', text: 'SNAP, WIC, SUN Bucks, school meals and nutrition support.' },
  { icon: '♡', title: 'Healthcare', text: 'Medicaid, CHIP, Medicare-related assistance and health coverage.' },
  { icon: '⌂', title: 'Housing & utilities', text: 'Housing vouchers, rental assistance and energy support.' },
  { icon: '＄', title: 'Cash & disability', text: 'TANF, SSI, SSDI, unemployment and retirement resources.' },
  { icon: '✎', title: 'Education & children', text: 'FAFSA, Pell Grants, childcare and Head Start.' },
  { icon: '▣', title: 'Technology & connectivity', text: 'Lifeline, affordable internet and separate nonprofit device resources.' },
];

const FAQS = [
  { q: 'Does this checker tell me whether I am approved?', a: 'No. It helps you identify relevant program information and possible pathways. Only a government agency or authorized administrator can determine eligibility.' },
  { q: 'If I receive SNAP, what else should I check?', a: 'SNAP participation can be a qualifying pathway for Lifeline and an income-eligibility pathway for WIC, but additional conditions apply. It may also relate to SUN Bucks and school meals for eligible children under applicable rules.' },
  { q: 'Does Medicaid automatically qualify me for WIC?', a: 'Medicaid participation can establish WIC income eligibility, but WIC also has participant-category, residency, and nutrition-related requirements.' },
  { q: 'Can I receive more than one benefit?', a: 'Sometimes. Each program has its own rules, and some benefits interact. Check the relevant agency\'s guidance.' },
  { q: 'Is Lifeline a free laptop or tablet program?', a: 'No. Lifeline helps eligible households with qualifying phone or internet service costs. Separate providers, schools or nonprofits may offer devices under their own terms.' },
  { q: 'Does this site store my income or benefit details?', a: 'This demonstration processes your selections in your browser while this page is open. It does not send questionnaire responses to a server or store them in your browser\'s persistent storage. Your browser or hosting provider may still process standard website technical data.' },
];

/* ---------- Helpers ---------- */
const initialData = {
  cats: [],
  state: '',
  size: 1,
  children: 0,
  age: '18–64',
  pregnant: 'not-sure',
  disability: 'not-sure',
  student: 'none',
  status: 'not-sure',
  income: '',
  frequency: 'monthly',
  current: [],
};

const P = (id, title, cat, tag, reason, url) => ({ id, title, cat, tag, reason, url });

function getPrograms(data) {
  const cur = new Set(data.current);
  const cats = new Set(data.cats);
  const all = !cats.size;
  const has = (...x) => x.some((v) => cur.has(v));
  const include = (...x) => all || x.some((v) => cats.has(v));
  const r = [];
  const add = (...x) => r.push(P(...x));

  if (include('food', 'family', 'senior')) {
    add('snap', 'SNAP / Food Assistance', 'food', 'check',
      'Food assistance eligibility depends on state rules, household composition, income, deductions and other factors.',
      'https://www.fns.usda.gov/snap/state-directory');
    if (data.children > 0 || data.pregnant === 'yes' || has('snap', 'medicaid', 'tanf'))
      add('wic', 'WIC Nutrition Assistance', 'food',
        has('snap', 'medicaid', 'tanf') ? 'strong' : 'check',
        has('snap', 'medicaid', 'tanf')
          ? 'Your selected benefit may establish WIC income eligibility; an eligible participant category, residency and nutrition assessment also apply.'
          : 'WIC serves eligible pregnant, postpartum or breastfeeding women, infants and children under age five; the household answers do not establish individual age eligibility.',
        'https://www.fns.usda.gov/wic');
    if (data.children > 0)
      add('sun', 'SUN Bucks / Summer EBT', 'food', 'check',
        'This program concerns eligible children, with state, school, age and program-year requirements; SNAP or qualifying Medicaid may support a pathway.',
        'https://www.fns.usda.gov/summer/sunbucks');
    if (data.age === '65 or older')
      add('csfp', 'Senior Food Assistance (CSFP)', 'food', 'check',
        'CSFP may assist eligible adults age 60 or older; income and local service availability matter.',
        'https://www.fns.usda.gov/csfp');
  }

  if (include('health', 'family', 'senior')) {
    add('medicaid', 'Medicaid', 'health', 'check',
      'State-specific eligibility depends on coverage group, household information and applicable income-counting rules.',
      'https://www.medicaid.gov/');
    if (data.children > 0)
      add('chip', 'CHIP – Children\u2019s Coverage', 'health', 'check',
        'Children\u2019s coverage uses state-specific income and eligibility standards.',
        'https://www.medicaid.gov/chip');
    if (data.age === '65 or older' || has('medicare'))
      add('msp', 'Medicare Savings Programs', 'health', 'check',
        'May help some Medicare beneficiaries with costs; income and resource standards vary.',
        'https://www.medicare.gov/basics/costs/help/medicare-savings-programs');
  }

  if (include('cash', 'senior', 'jobs')) {
    add('tanf', 'TANF / State Cash Assistance', 'cash', 'check',
      'TANF is state- or Tribal-administered. Family, income and other requirements must be checked.',
      'https://www.usa.gov/welfare-benefits');
    if (data.disability === 'yes' || data.age === '65 or older')
      add('ssi', 'Supplemental Security Income (SSI)', 'cash', 'check',
        'SSI has individual income/resource and age, blindness or disability rules.',
        'https://www.ssa.gov/ssi');
    if (data.disability === 'yes')
      add('ssdi', 'Social Security Disability Insurance (SSDI)', 'cash', 'check',
        'SSDI eligibility depends on disability and insured work history, not simply household income.',
        'https://www.ssa.gov/disability');
    if (data.status === 'unemployed')
      add('ui', 'Unemployment Insurance', 'cash', 'check',
        'State rules consider work history, reason for separation and other factors.',
        'https://www.dol.gov/general/topic/unemployment-insurance');
  }

  if (include('housing'))
    add('housing', 'Housing Vouchers & Local Housing Assistance', 'housing', 'check',
      'Local income limits, housing authority rules, screening and waitlists may apply.',
      'https://www.hud.gov/topics/housing_choice_voucher_program_section_8');

  if (include('utility', 'housing'))
    add('liheap', 'LIHEAP / Energy Assistance', 'utility', 'check',
      'Assistance with eligible energy costs depends on state plans, income, season and funding.',
      'https://www.acf.hhs.gov/ocs/programs/liheap');

  if (include('family', 'education')) {
    if (data.children > 0 || data.pregnant === 'yes')
      add('headstart', 'Head Start / Early Head Start', 'family',
        has('snap', 'tanf', 'ssi') ? 'strong' : 'check',
        has('snap', 'tanf', 'ssi')
          ? 'Participation in certain programs may support Head Start eligibility, subject to the child\u2019s age and local enrollment decisions.'
          : 'Head Start serves eligible young children and pregnant families; local program requirements apply.',
        'https://www.headstart.gov/');
    if (data.children > 0)
      add('childcare', 'Child Care Assistance', 'family', 'check',
        'State childcare subsidies may depend on work or school status, family income and available funding.',
        'https://childcare.gov/');
  }

  if (include('education') || data.student === 'college' || data.student === 'planning') {
    add('fafsa', 'FAFSA & Federal Student Aid', 'education', 'check',
      'FAFSA is the starting point for federal college aid. Awards require additional student and school information.',
      'https://studentaid.gov/');
    add('pell', 'Federal Pell Grants', 'education', 'check',
      'Pell eligibility is determined using FAFSA information and federal rules, not by SNAP or Medicaid receipt alone.',
      'https://studentaid.gov/understand-aid/types/grants/pell');
  }

  if (include('connect'))
    add('lifeline', 'Lifeline Phone / Internet Discount', 'connect',
      has('snap', 'medicaid', 'ssi', 'housing', 'veterans') ? 'strong' : 'check',
      has('snap', 'medicaid', 'ssi', 'housing', 'veterans')
        ? 'Your selected benefits may provide a Lifeline qualifying-program pathway. Official verification, household and provider rules still apply.'
        : 'Lifeline may be available through certain qualifying programs or an income pathway; official verification is required.',
      'https://www.lifelinesupport.org/');

  if (include('technology'))
    add('tech', 'Community Laptop & Tablet Resources', 'technology', 'other',
      'Schools, libraries, nonprofits and sellers may offer device support. There is no universal federal free laptop or iPad benefit.',
      '/government-benefits/');

  if (include('jobs'))
    add('jobs', 'Workforce & Job Training Resources', 'jobs', 'other',
      'State and local workforce centers offer training and job-search services.',
      'https://www.careeronestop.org/');

  if (!r.length)
    add('general', 'Browse the Government Benefits Directory', 'general', 'other',
      'Explore the full directory and check each program\u2019s official criteria.',
      '/government-benefits/');

  return r;
}

/* ---------- Component ---------- */
export default function FindBenefitsYouMayQualify() {
  const [data, setData] = useState(initialData);
  const [step, setStep] = useState(0);
  const [filter, setFilter] = useState('all');
  const [resultData, setResultData] = useState([]);
  const [showResults, setShowResults] = useState(false);

  /* Toggle helpers */
  const toggleValue = (kind, id) => {
    setData((prev) => {
      const arr = prev[kind];
      const next = arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];
      return { ...prev, [kind]: next };
    });
  };
  const setVal = (k, v) => setData((prev) => ({ ...prev, [k]: v }));

  /* Navigation */
  const previousStep = () => { if (step > 0) setStep(step - 1); };

  const nextStep = () => {
    if (step === 1 && !data.state) {
      alert('Please choose a state to continue.');
      return;
    }
    if (step === 2) {
      const size = Number(data.size) || 1;
      const children = Number(data.children) || 0;
      if (size < 1 || children < 0 || children > size) {
        alert('Please check household size and number of children.');
        return;
      }
      setData((prev) => ({ ...prev, size, children }));
    }
    if (step === 4) {
      showResultsHandler();
      return;
    }
    setStep(step + 1);
  };

  const showResultsHandler = () => {
    const programs = getPrograms(data);
    setResultData(programs);
    setFilter('all');
    setShowResults(true);
    setTimeout(() => {
      document.getElementById('fbmq-resultsSection')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const goToFinder = () => {
    document.getElementById('fbmq-finder')?.scrollIntoView({ behavior: 'smooth' });
    setStep(0);
  };

  /* Derived */
  const strongCount = resultData.filter((x) => x.tag === 'strong').length;
  const checkCount = resultData.filter((x) => x.tag === 'check').length;
  const otherCount = resultData.filter((x) => x.tag === 'other').length;

  const filteredResults = useMemo(
    () => resultData.filter((x) => filter === 'all' || x.tag === filter),
    [resultData, filter]
  );

  /* Render wizard content */
  const renderStep = () => {
    if (step === 0) {
      return (
        <>
          <h3>What kind of help are you looking for?</h3>
          <p className="fbmq-helper">
            Choose one or more. If you are open to all options, you can leave everything unselected.
          </p>
          <div className="fbmq-tile-grid">
            {CATEGORIES.map(([id, ico, label]) => (
              <button
                key={id}
                type="button"
                className={`fbmq-choice${data.cats.includes(id) ? ' fbmq-selected' : ''}`}
                aria-pressed={data.cats.includes(id)}
                onClick={() => toggleValue('cats', id)}
              >
                <span className="fbmq-ico">{ico}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
          <div className="fbmq-mini-note">
            You can select multiple categories to explore several types of assistance.
          </div>
        </>
      );
    }

    if (step === 1) {
      return (
        <>
          <h3>Where do you live?</h3>
          <p className="fbmq-helper">
            Your state matters because eligibility rules and application offices vary.
          </p>
          <div className="fbmq-formgrid">
            <div className="fbmq-field fbmq-wide">
              <label htmlFor="fbmq-state-select">Select your state</label>
              <select
                id="fbmq-state-select"
                value={data.state}
                onChange={(e) => setVal('state', e.target.value)}
              >
                <option value="">Choose your state</option>
                {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="fbmq-mini-note">
            Your selection helps identify state-specific research needs. This demo does not contain a live database of
            state application portals.
          </div>
        </>
      );
    }

    if (step === 2) {
      return (
        <>
          <h3>A few things about your household.</h3>
          <p className="fbmq-helper">
            General household information helps narrow the kinds of programs worth researching. Program-specific
            household definitions differ.
          </p>
          <div className="fbmq-formgrid">
            <div className="fbmq-field">
              <label htmlFor="fbmq-size">People in your household</label>
              <input
                id="fbmq-size"
                type="number"
                min={1}
                max={30}
                value={data.size}
                onChange={(e) => setVal('size', e.target.value)}
              />
            </div>
            <div className="fbmq-field">
              <label htmlFor="fbmq-children">Children in your household</label>
              <input
                id="fbmq-children"
                type="number"
                min={0}
                max={30}
                value={data.children}
                onChange={(e) => setVal('children', e.target.value)}
              />
            </div>
            <div className="fbmq-field">
              <label htmlFor="fbmq-age">Your age group</label>
              <select id="fbmq-age" value={data.age} onChange={(e) => setVal('age', e.target.value)}>
                {['Under 18', '18–64', '65 or older', 'Prefer not to say'].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>
            <div className="fbmq-field">
              <label htmlFor="fbmq-student">Education situation</label>
              <select id="fbmq-student" value={data.student} onChange={(e) => setVal('student', e.target.value)}>
                <option value="none">Not applicable</option>
                <option value="school">School student</option>
                <option value="college">College / trade student</option>
                <option value="planning">Planning college</option>
              </select>
            </div>
            <div className="fbmq-field">
              <label>Pregnant or caring for an infant?</label>
              <div className="fbmq-inline-choices">
                {['yes', 'no', 'not-sure'].map((v) => (
                  <button
                    key={v}
                    className={`fbmq-toggle${data.pregnant === v ? ' fbmq-selected' : ''}`}
                    onClick={() => setVal('pregnant', v)}
                  >
                    {v === 'not-sure' ? 'Skip / unsure' : v === 'yes' ? 'Yes' : 'No'}
                  </button>
                ))}
              </div>
            </div>
            <div className="fbmq-field">
              <label>Disability-related assistance relevant?</label>
              <div className="fbmq-inline-choices">
                {['yes', 'no', 'not-sure'].map((v) => (
                  <button
                    key={v}
                    className={`fbmq-toggle${data.disability === v ? ' fbmq-selected' : ''}`}
                    onClick={() => setVal('disability', v)}
                  >
                    {v === 'not-sure' ? 'Skip / unsure' : v === 'yes' ? 'Yes' : 'No'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      );
    }

    if (step === 3) {
      return (
        <>
          <h3>Income and current situation.</h3>
          <p className="fbmq-helper">
            Income is optional. This version does not make numerical income-eligibility decisions; official income
            counting and limits differ by program and state.
          </p>
          <div className="fbmq-formgrid">
            <div className="fbmq-field">
              <label htmlFor="fbmq-income">Approximate household income, before taxes (optional)</label>
              <input
                id="fbmq-income"
                type="number"
                min={0}
                placeholder="e.g. 2500"
                value={data.income}
                onChange={(e) => setVal('income', e.target.value)}
              />
            </div>
            <div className="fbmq-field">
              <label htmlFor="fbmq-frequency">Income frequency</label>
              <select id="fbmq-frequency" value={data.frequency} onChange={(e) => setVal('frequency', e.target.value)}>
                <option value="weekly">Weekly</option>
                <option value="biweekly">Every two weeks</option>
                <option value="semimonthly">Twice monthly</option>
                <option value="monthly">Monthly</option>
                <option value="annually">Annually</option>
              </select>
            </div>
            <div className="fbmq-field fbmq-wide">
              <label htmlFor="fbmq-status">Employment situation (optional)</label>
              <select id="fbmq-status" value={data.status} onChange={(e) => setVal('status', e.target.value)}>
                <option value="not-sure">Prefer not to say</option>
                <option value="employed">Employed</option>
                <option value="self">Self-employed</option>
                <option value="unemployed">Unemployed</option>
                <option value="retired">Retired</option>
                <option value="student">Student</option>
              </select>
            </div>
          </div>
          <div className="fbmq-mini-note">
            Do not enter exact account balances, Social Security numbers, medical details, or other sensitive
            information. Income entered here is used only on this page during your visit.
          </div>
        </>
      );
    }

    if (step === 4) {
      return (
        <>
          <h3>Which benefits do you currently receive?</h3>
          <p className="fbmq-helper">
            Select all that apply. Some program participation can be a qualifying pathway for certain other
            programs—but it never guarantees approval.
          </p>
          <div className="fbmq-benefit-grid">
            {BENEFITS.map(([id, name]) => (
              <button
                key={id}
                type="button"
                className={`fbmq-benefit-chip${data.current.includes(id) ? ' fbmq-selected' : ''}`}
                aria-pressed={data.current.includes(id)}
                onClick={() => toggleValue('current', id)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="fbmq-mini-note">
            If none apply, leave them unselected. We do not request EBT card numbers, account IDs or verification
            documents.
          </div>
        </>
      );
    }

    return null;
  };

  /* Render */
  return (
    <div className="fbmq-body">
      <main>
        {/* ===== HERO ===== */}
        <section className="fbmq-hero">
          <div className="fbmq-wrap fbmq-hero-inner">
            <div>
              <div className="fbmq-micro">Your benefits, made clearer</div>
              <h1>
                Find benefits <span className="fbmq-accent">worth checking</span> for your household.
              </h1>
              <p>
                A simple, guided way to explore food, healthcare, housing, income support, education and more—based on
                your circumstances.
              </p>
              <div className="fbmq-hero-actions">
                <a className="fbmq-btn fbmq-btn-primary" href="#fbmq-finder">Start My Benefits Finder <span>↗</span></a>
                <a className="fbmq-btn fbmq-btn-outline" href="#fbmq-how">See how it works ↓</a>
              </div>
              <div className="fbmq-hero-trust">
                <span>No account required</span>
                <span>No documents uploaded</span>
                <span>Informational results</span>
              </div>
            </div>

            <div className="fbmq-hero-board" aria-label="Illustration of a benefits matching dashboard">
              <div className="fbmq-float-pill fbmq-one"><span>✧</span> Explore programs for your needs</div>
              <div className="fbmq-screen">
                <div className="fbmq-screen-top">
                  <div><span style={{ color: 'var(--fbmq-teal)' }}>✥</span> YOUR BENEFITS OVERVIEW</div>
                  <div className="fbmq-dots"><i /><i /><i /></div>
                </div>
                <div className="fbmq-screen-body">
                  <div className="fbmq-mock-left">
                    <b>About your household</b>
                    <div className="fbmq-smallbars" />
                    <div className="fbmq-smallbars fbmq-short" />
                    <div className="fbmq-mock-progress" />
                    <div className="fbmq-checkrow"><span className="fbmq-circle">✓</span> Where you live</div>
                    <div className="fbmq-checkrow"><span className="fbmq-circle">✓</span> Household details</div>
                    <div className="fbmq-checkrow"><span className="fbmq-circle">✓</span> Current benefits</div>
                  </div>
                  <div className="fbmq-mock-right">
                    <b>Programs worth exploring</b>
                    <div className="fbmq-match">
                      <span className="fbmq-tag">Program pathway</span>
                      <strong>Lifeline</strong>
                      <small>Phone & internet service</small>
                    </div>
                    <div className="fbmq-match">
                      <span className="fbmq-tag">Check requirements</span>
                      <strong>Food assistance</strong>
                      <small>State-specific eligibility</small>
                    </div>
                    <div className="fbmq-match">
                      <span className="fbmq-tag">Other resources</span>
                      <strong>Technology support</strong>
                      <small>Community & nonprofit programs</small>
                    </div>
                  </div>
                </div>
              </div>
              <div className="fbmq-float-pill fbmq-two">
                <span style={{ color: 'var(--fbmq-teal)' }}>✓</span> Official resources, not promises
              </div>
            </div>
          </div>
        </section>

        {/* ===== NOTICE ===== */}
        <div className="fbmq-notice-strip">
          <div className="fbmq-wrap fbmq-notice-content">
            <span className="fbmq-notice-symbol">ⓘ</span>
            <div>
              <strong>Important:</strong> This tool helps you explore programs, not determine official eligibility. Each
              government agency or provider makes its own decisions. Do not enter Social Security numbers, EBT PINs, or
              account passwords.
            </div>
          </div>
        </div>

        {/* ===== FINDER WIZARD ===== */}
        <section className="fbmq-section" id="fbmq-finder">
          <div className="fbmq-wrap">
            <div className="fbmq-section-head">
              <div className="fbmq-micro">01 / interactive benefits finder</div>
              <h2>Your needs. <span className="fbmq-accent">A clearer starting point.</span></h2>
              <p>
                Answer a few questions and see the types of programs that may be relevant to you. Choose only the
                information you&apos;re comfortable sharing.
              </p>
            </div>

            <div className="fbmq-wizard-shell">
              <aside className="fbmq-wizard-side">
                <div className="fbmq-micro">Guided discovery</div>
                <h3 style={{ color: '#ffff' }}>Let&apos;s find your next step.</h3>
                <p>Complete the short questionnaire to see suggested resources. We do not submit applications.</p>
                <div className="fbmq-step-list">
                  {['Your needs', 'Where you live', 'Your household', 'Income & situation', 'Current benefits'].map(
                    (name, i) => (
                      <div
                        key={i}
                        className={`fbmq-step-item${step === i ? ' fbmq-active' : ''}${i < step ? ' fbmq-done' : ''}`}
                      >
                        <span className="fbmq-number">{String(i + 1).padStart(2, '0')}</span>
                        <span className="fbmq-step-name">{name}</span>
                      </div>
                    )
                  )}
                </div>
                <div style={{ borderTop: '1px solid #355464', paddingTop: 18, color: '#b6cfd7', fontSize: 11 }}>
                  🔒 Your answers stay in this page while you&apos;re using it. Nothing here is sent to an eligibility
                  agency.
                </div>
              </aside>

              <div className="fbmq-wiz-card">
                <div className="fbmq-wiz-top">
                  <span className="fbmq-progress-label">Step {step + 1} of 5</span>
                  <span className="fbmq-micro">{(step + 1) * 20}% complete</span>
                </div>
                <div className="fbmq-bar">
                  <div style={{ width: `${(step + 1) * 20}%` }} />
                </div>
                <div className="fbmq-wiz-content">{renderStep()}</div>
                <div className="fbmq-wizard-foot">
                  <button
                    className="fbmq-btn fbmq-btn-outline"
                    onClick={previousStep}
                    disabled={step === 0}
                    style={{ opacity: step === 0 ? 0.35 : 1 }}
                  >
                    ← Back
                  </button>
                  <button className="fbmq-btn fbmq-btn-primary" onClick={nextStep}>
                    {step === 4 ? 'Show Programs Worth Checking →' : 'Continue →'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== RESULTS ===== */}
        {showResults && (
          <section className="fbmq-section fbmq-section-alt" id="fbmq-resultsSection">
            <div className="fbmq-wrap">
              <div className="fbmq-result-top">
                <div>
                  <div className="fbmq-micro">02 / your preliminary screening</div>
                  <h2>Programs <span className="fbmq-accent">worth checking.</span></h2>
                  <p>
                    For {data.state || 'your selected state'}, explore these resources based on your chosen needs and
                    circumstances. No official eligibility determination has been made.
                  </p>
                </div>
                <button className="fbmq-btn fbmq-btn-outline" onClick={goToFinder}>Edit my answers ↗</button>
              </div>

              <div className="fbmq-statrow">
                <div className="fbmq-stat"><b>{strongCount}</b><span>Potential qualifying pathways</span></div>
                <div className="fbmq-stat"><b>{checkCount}</b><span>Check additional requirements</span></div>
                <div className="fbmq-stat"><b>{otherCount}</b><span>Other useful resources</span></div>
              </div>

              <div className="fbmq-mini-note">
                <strong>Reading the labels:</strong> &quot;Potential qualifying pathway&quot; means one of your answers
                may satisfy a recognized pathway, but does not mean approval. &quot;Check requirements&quot; means more
                facts are needed. &quot;Other resources&quot; means no eligibility match has been established.
              </div>

              <div className="fbmq-filterrow">
                {[
                  ['all', 'All'],
                  ['strong', 'Potential pathways'],
                  ['check', 'Check requirements'],
                  ['other', 'Other resources'],
                ].map(([v, l]) => (
                  <button
                    key={v}
                    className={`fbmq-filter${filter === v ? ' fbmq-active' : ''}`}
                    onClick={() => setFilter(v)}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <div className="fbmq-result-list">
                {filteredResults.length ? (
                  filteredResults.map((x) => (
                    <article className="fbmq-result-card" key={x.id}>
                      <span className={`fbmq-pill${x.tag !== 'strong' ? ` fbmq-${x.tag}` : ''}`}>
                        {x.tag === 'strong'
                          ? 'Potential qualifying pathway'
                          : x.tag === 'check'
                          ? 'Check requirements'
                          : 'Other resource'}
                      </span>
                      <h3>{x.title}</h3>
                      <p>{x.reason}</p>
                      <a
                        className="fbmq-link"
                        href={x.url}
                        {...(x.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {x.url.startsWith('http') ? 'Visit official resource ↗' : 'Explore resources ↗'}
                      </a>
                    </article>
                  ))
                ) : (
                  <p>No resources in this filter. Select another tab to see options.</p>
                )}
              </div>

              <div className="fbmq-result-actions">
                <button className="fbmq-btn fbmq-btn-primary" onClick={() => window.print()}>
                  Print / Save Results as PDF ↗
                </button>
                <a className="fbmq-btn fbmq-btn-outline" href="/documents-required-for-benefits/">Prepare documents ↗</a>
                <a className="fbmq-btn fbmq-btn-outline" href="/apply-for-benefits/">How to apply ↗</a>
              </div>
              <p className="fbmq-footnote">
                Results are an educational starting point only, not a benefits determination. No live state eligibility
                rules or household-income thresholds are checked in this demo. Verify requirements on official
                websites.
              </p>
            </div>
          </section>
        )}

        {/* ===== HOW IT WORKS ===== */}
        <section className="fbmq-section" id="fbmq-how">
          <div className="fbmq-wrap fbmq-showcase">
            <div>
              <div className="fbmq-micro">03 / how matching works</div>
              <h2>One question at a time. <span className="fbmq-accent">No complicated forms.</span></h2>
              <p>
                We organize assistance options around your needs, where you live, household situation and the benefits
                you already receive.
              </p>
              <div className="fbmq-ticklist">
                <div>Choose the support you need</div>
                <div>Share general household and income details</div>
                <div>See potential pathways and additional requirements</div>
                <div>Continue to an official program or state resource</div>
              </div>
              <a href="#fbmq-finder" className="fbmq-btn fbmq-btn-primary">Explore My Options →</a>
            </div>

            <div className="fbmq-callout-art">
              <div className="fbmq-callout-inner">
                <span className="fbmq-micro">A clear result, not a promise</span>
                <h3>Understand why a program appeared.</h3>
                <div className="fbmq-two-row"><span>SNAP participation</span><span>Provided ✓</span></div>
                <div className="fbmq-two-row"><span>Lifeline program pathway</span><span>Worth verifying ↗</span></div>
                <div className="fbmq-two-row"><span>Official decision</span><span>Agency / verifier</span></div>
                <p style={{ fontSize: 11, margin: '14px 0 0' }}>
                  Different programs use different rules. We explain the distinction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CATEGORIES ===== */}
        <section className="fbmq-section fbmq-section-alt">
          <div className="fbmq-wrap">
            <div className="fbmq-section-head">
              <div className="fbmq-micro">04 / assistance categories</div>
              <h2>Help for different <span className="fbmq-accent">parts of life.</span></h2>
              <p>Explore general program categories. These are not guarantees of eligibility or current availability.</p>
            </div>
            <div className="fbmq-info-grid">
              {INFO_CARDS.map((c) => (
                <article className="fbmq-info-card" key={c.title}>
                  <div className="fbmq-iconbox">{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SPLIT BAND ===== */}
        <section className="fbmq-section">
          <div className="fbmq-wrap fbmq-split-band">
            <div className="fbmq-darkbox">
              <div className="fbmq-micro">05 / independent information</div>
              <h2 style={{ color: '#ffff' }}>Guidance, <span style={{ color: '#8be2de' }}>not approval.</span></h2>
              <p>
                Free Benefits Insider is not a government agency. We do not determine eligibility, distribute
                assistance, accept applications or guarantee outcomes.
              </p>
              <a className="fbmq-btn fbmq-btn-outline" href="/disclaimer/">Read Our Disclaimer ↗</a>
            </div>
            <div className="fbmq-whitebox">
              <div className="fbmq-micro">What to know</div>
              <h3>Different programs. Different rules.</h3>
              <div className="fbmq-ticklist">
                <div>Lifeline has qualifying program and income pathways.</div>
                <div>WIC also requires an eligible participant category and other conditions.</div>
                <div>Medicaid, TANF and housing rules depend on the state or local program.</div>
                <div>Student aid uses FAFSA and applicable federal aid rules.</div>
                <div>Free device resources are often nonprofit or provider specific.</div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="fbmq-section fbmq-section-alt">
          <div className="fbmq-wrap fbmq-faq">
            <div>
              <div className="fbmq-micro">06 / common questions</div>
              <h2>Questions, <span className="fbmq-accent">answered clearly.</span></h2>
              <p>Use these answers to understand how screening differs from official approval.</p>
              <a className="fbmq-btn fbmq-btn-outline" href="/apply-for-benefits/">Explore Application Guides ↗</a>
            </div>
            <div>
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FINAL CTA ===== */}
        <section className="fbmq-section">
          <div className="fbmq-wrap fbmq-final">
            <div>
              <div className="fbmq-micro">07 / your next step</div>
              <h2>Start with your needs. <span className="fbmq-accent">Move forward with clarity.</span></h2>
              <p>Discover programs to research, compare the requirements, and use official channels to apply.</p>
            </div>
            <a href="#fbmq-finder" className="fbmq-btn fbmq-btn-primary">Start the Benefits Finder ↗</a>
          </div>
        </section>
      </main>
    </div>
  );
}