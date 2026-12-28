'use client';

import { useEffect, useMemo, useState } from 'react';
import './find-benefits-you-may-qualify.css';
import { evaluate, money, GUIDES, RULES_MONTH } from './rules';
import { FAQS } from './faqs';

const AUTHOR = ''; // add author name
const REVIEWER = ''; // optional
const LABEL = { likely: 'Likely eligible', possibly: 'Possibly eligible', already: 'You already get this', not: 'Not likely' };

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
  { icon: '🥕', guide: 'snap', title: 'Food & family', text: 'SNAP, WIC, SUN Bucks, school meals and nutrition support.' },
  { icon: '♡', guide: 'medicaid', title: 'Healthcare', text: 'Medicaid, CHIP, Medicare-related assistance and health coverage.' },
  { icon: '⌂', guide: 'housing', title: 'Housing & utilities', text: 'Housing vouchers, rental assistance and energy support.' },
  { icon: '＄', guide: 'tanf', title: 'Cash & disability', text: 'TANF, SSI, SSDI, unemployment and retirement resources.' },
  { icon: '✎', title: 'Education & children', text: 'FAFSA, Pell Grants, childcare and Head Start.' },
  { icon: '▣', title: 'Technology & connectivity', text: 'Lifeline, affordable internet and separate nonprofit device resources.' },
];

/* ---------- Helpers ---------- */
const initialData = {
  cats: [], state: '', size: '', under5: '', kids: '', pregnant: 'skip', sixty: 'skip', disability: 'skip', student: 'none',
  earned: '', unearned: '', frequency: 'monthly', savings: '', status: 'not-sure',
  rent: '', electric: '', heating: '', water: '', phone: '', internet: '', care: '', medical: '', childSupport: '', heatInRent: false, current: [],
};
const BILLS = [['rent','Rent or mortgage'],['electric','Electricity'],['heating','Gas, oil or other heating'],['water','Water and trash'],['phone','Phone'],['internet','Internet'],['care','Child or adult care'],['medical','Medical costs'],['childSupport','Child support you pay']];
const isExternalUrl = (url) => /^https?:\/\//i.test(url || '');
const externalRel = (url, targetBlank = false) => isExternalUrl(url)
  ? [targetBlank ? 'noopener' : '', 'nofollow', targetBlank ? 'noreferrer' : ''].filter(Boolean).join(' ')
  : undefined;

/* ---------- Component ---------- */
export default function FindBenefitsYouMayQualify() {
  const [data, setData] = useState(initialData);
  const [step, setStep] = useState(0);
  const [filter, setFilter] = useState('all');
  const [result, setResult] = useState(null);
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
      const size = Number(data.size);
      if (!Number.isInteger(size) || size < 1 || size > 20 || Number(data.under5) + Number(data.kids) > size) {
        alert('Enter a household size from 1 to 20 that includes any children.');
        return;
      }
    }
    if (step === 5) {
      setResult(evaluate(data));
      setFilter('all');
      setShowResults(true);
      setTimeout(() => document.getElementById('fbmq-resultsSection')?.scrollIntoView({ behavior: 'smooth' }), 50);
      return;
    }
    setStep(step + 1);
  };

  const startOver = () => { setData(initialData); setShowResults(false); goToFinder(); };

  const goToFinder = () => {
    document.getElementById('fbmq-finder')?.scrollIntoView({ behavior: 'smooth' });
    setStep(0);
  };

  const programs = result?.programs || [];
  const count = (s) => programs.filter((x) => x.status === s).length;
  const num = (k, label, hint) => (
    <div className="fbmq-field" key={k}>
      <label htmlFor={`fbmq-${k}`}>{label}</label>
      <input id={`fbmq-${k}`} type="number" min={0} value={data[k]} onChange={(e) => setVal(k, e.target.value)} />
      {hint && <small>{hint}</small>}
    </div>
  );
  const yn = (k, label) => (
    <div className="fbmq-field">
      <label>{label}</label>
      <div className="fbmq-inline-choices">
        {['yes', 'no', 'skip'].map((v) => (
          <button key={v} type="button" aria-pressed={data[k] === v} className={`fbmq-toggle${data[k] === v ? ' fbmq-selected' : ''}`} onClick={() => setVal(k, v)}>
            {v === 'yes' ? 'Yes' : v === 'no' ? 'No' : 'Skip'}
          </button>
        ))}
      </div>
    </div>
  );
  const card = (x) => (
    <article className="fbmq-result-card" key={x.id}>
      <span className={`fbmq-pill fbmq-${x.status}`}>{LABEL[x.status]}</span>
      <h3>{x.title}</h3>
      {x.value && <p><strong>{x.value}</strong></p>}
      <p>{x.reason}</p>
      {x.notes.map((t) => <p key={t}>{t}</p>)}
      {x.url && <a className="fbmq-link" href={x.url} target="_blank" rel={externalRel(x.url, true)}>{x.id === 'snap' ? 'Find your state SNAP office' : 'Official website'}</a>}
      {GUIDES[x.id] && <a className="fbmq-link" href={GUIDES[x.id][1]} rel={externalRel(GUIDES[x.id][1])}>Read: {GUIDES[x.id][0].split('?')[0]}?</a>}
    </article>
  );
  const chosen = (x) => !data.cats.length || data.cats.includes(x.cat);
  const group = (st) => {
    if (filter !== 'all' && filter !== st) return null;
    const list = programs.filter((x) => x.status === st);
    const other = list.filter((x) => !chosen(x));
    return (
      <div key={st}>
        <div className="fbmq-result-list">{list.filter(chosen).map(card)}</div>
        {other.length > 0 && <><h3>Also worth checking</h3><div className="fbmq-result-list">{other.map(card)}</div></>}
      </div>
    );
  };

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
            Your selection helps identify state-specific research needs. A link to your state SNAP office appears with your results.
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
            {num('size', 'People in your household (1–20, required)')}
            {num('under5', 'Children under 5')}
            {num('kids', 'Children ages 5 to 18')}
            {yn('sixty', 'Is anyone 60 or older?')}
            <div className="fbmq-field">
              <label htmlFor="fbmq-student">Education situation</label>
              <select id="fbmq-student" value={data.student} onChange={(e) => setVal('student', e.target.value)}>
                <option value="none">Not applicable</option>
                <option value="school">School student</option>
                <option value="college">College / trade student</option>
                <option value="planning">Planning college</option>
              </select>
            </div>
            {yn('pregnant', 'Is anyone pregnant?')}
            {yn('disability', 'Does anyone have a disability?')}
          </div>
        </>
      );
    }

    if (step === 3) {
      return (
        <>
          <h3>Income and current situation.</h3>
          <p className="fbmq-helper">
            Every field here is optional. Counting rules differ by program and state.
          </p>
          <div className="fbmq-formgrid">
            {num('earned', 'Pay from jobs or self-employment', 'Before taxes')}
            {num('unearned', 'Other income', 'Social Security, SSI, unemployment, child support received')}
            <div className="fbmq-field">
              <label htmlFor="fbmq-frequency">How often</label>
              <select id="fbmq-frequency" value={data.frequency} onChange={(e) => setVal('frequency', e.target.value)}>
                <option value="weekly">Weekly</option>
                <option value="biweekly">Every two weeks</option>
                <option value="semimonthly">Twice a month</option>
                <option value="monthly">Monthly</option>
                <option value="annually">Yearly</option>
              </select>
            </div>
            {num('savings', 'Cash and bank savings', 'An estimate is fine')}
            <div className="fbmq-field">
              <label htmlFor="fbmq-status">Work situation</label>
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
            An estimate is fine. Never enter account numbers, Social Security numbers or PINs.
          </div>
        </>
      );
    }

    if (step === 4) {
      return (
        <>
          <h3>Monthly bills.</h3>
          <p className="fbmq-helper">Optional. Enter monthly amounts.</p>
          <div className="fbmq-formgrid">{BILLS.map(([k, l]) => num(k, l))}</div>
          <label className="fbmq-mini-note">
            <input type="checkbox" checked={data.heatInRent} onChange={(e) => setVal('heatInRent', e.target.checked)} /> My heating is included in my rent
          </label>
        </>
      );
    }

    if (step === 5) {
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
              <h1>Benefits Eligibility Checker: See What Help You May Qualify For</h1>
              <p>Answer a few questions about your household, income and bills. In about 3 minutes, see which programs you may qualify for, including SNAP, Medicaid, WIC, LIHEAP and Lifeline, plus an estimated SNAP amount. Nothing you enter is saved or sent anywhere.</p>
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
                      <span className="fbmq-tag">Likely eligible</span>
                      <strong>Lifeline</strong>
                      <small>Phone & internet service</small>
                    </div>
                    <div className="fbmq-match">
                      <span className="fbmq-tag">Possibly eligible</span>
                      <strong>Food assistance</strong>
                      <small>State-specific eligibility</small>
                    </div>
                    <div className="fbmq-match">
                      <span className="fbmq-tag">Not likely</span>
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

        <div className="fbmq-wrap"><p className="fbmq-byline">{AUTHOR && `By ${AUTHOR} · `}{REVIEWER && `Reviewed by ${REVIEWER} · `}Last updated December 28, 2026 · Income rules updated for FY2027 SNAP and 2026 poverty guidelines</p></div>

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
                Wondering “what benefits do I qualify for”? This government benefits calculator checks your answers and includes a SNAP calculator.
              </p>
            </div>

            <div className="fbmq-wizard-shell">
              <aside className="fbmq-wizard-side">
                <div className="fbmq-micro">Guided discovery</div>
                <h3 style={{ color: '#ffff' }}>Let&apos;s find your next step.</h3>
                <p>Complete the short questionnaire to see suggested resources. We do not submit applications.</p>
                <div className="fbmq-step-list">
                  {['Your needs', 'Where you live', 'Your household', 'Income & savings', 'Monthly bills', 'Current benefits'].map(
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
                  <span className="fbmq-progress-label">Step {step + 1} of 6</span>
                  <span className="fbmq-micro">{Math.round((step + 1) / 6 * 100)}% complete</span>
                </div>
                <div className="fbmq-bar">
                  <div style={{ width: `${(step + 1) / 6 * 100}%` }} />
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
                    {step === 5 ? 'Show Programs Worth Checking →' : 'Continue →'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== RESULTS ===== */}
        {showResults && result && (
          <section className="fbmq-section fbmq-section-alt" id="fbmq-resultsSection">
            <div className="fbmq-wrap">
              <h2>You may qualify for {count('likely') + count('possibly')} programs in {data.state}.</h2>
              <p>Your income: {money(result.inc)} a month, about {Math.round(result.pct)}% of the poverty line for {result.size} {result.size === 1 ? 'person' : 'people'}.</p>
              <div className="fbmq-statrow">
                {['likely', 'possibly', 'already'].map((k) => <div className="fbmq-stat" key={k}><b>{count(k)}</b><span>{k === 'already' ? 'You already get' : LABEL[k]}</span></div>)}
              </div>
              <div className="fbmq-filterrow">
                {[['all', 'All'], ['likely', 'Likely'], ['possibly', 'Possibly'], ['already', 'Already get'], ['not', 'Not likely']].map(([v, l]) => (
                  <button key={v} className={`fbmq-filter${filter === v ? ' fbmq-active' : ''}`} onClick={() => setFilter(v)}>{l}</button>
                ))}
              </div>
              {['likely', 'possibly', 'already'].map(group)}
              {(filter === 'all' || filter === 'not') && (
                <details className="fbmq-panel" open={filter === 'not'}>
                  <summary>Programs that don’t match your answers</summary>
                  <div className="fbmq-result-list">{programs.filter((x) => x.status === 'not').map(card)}</div>
                </details>
              )}
              {result.how.length > 0 && <details className="fbmq-panel"><summary>How we estimated SNAP</summary><ol>{result.how.map((t) => <li key={t}>{t}</li>)}</ol></details>}
              <h3 className="fbmq-sub">What to do next</h3>
              <ol className="fbmq-steps">
                <li><a href="/documents/">Gather documents</a></li>
                <li>Apply on the official site. Call 211 for local help, or see <a href="https://www.healthcare.gov/" rel={externalRel('https://www.healthcare.gov/')}>HealthCare.gov</a> for health coverage.</li>
                <li><a href="/scam/">Watch for scams</a></li>
              </ol>
              <div className="fbmq-result-actions">
                <button className="fbmq-btn fbmq-btn-primary" onClick={() => window.print()}>Print / Save Results as PDF</button>
                <button className="fbmq-btn fbmq-btn-outline" onClick={goToFinder}>Edit my answers</button>
                <button className="fbmq-btn fbmq-btn-outline" onClick={startOver}>Start over</button>
              </div>
              <p className="fbmq-footnote">This is an estimate, not an approval. Only the agency that runs each program decides. Rules checked {RULES_MONTH}.</p>
            </div>
          </section>
        )}

        <section className="fbmq-section fbmq-section-alt"><div className="fbmq-wrap">
          <div className="fbmq-micro">02 / monthly income limits</div>
          <h2>Quick Income Guide <span className="fbmq-accent">for 2027</span></h2>
          <p>Most programs compare your income with the federal poverty line. Here are common monthly limits for the 48 states and D.C.</p>
          <div className="fbmq-table"><table><thead><tr><th>Household</th><th>SNAP gross limit (130%)</th><th>135% (Lifeline)</th><th>185% (WIC, reduced meals)</th></tr></thead><tbody><tr><td>1</td><td>$1,729</td><td>$1,796</td><td>$2,461</td></tr><tr><td>2</td><td>$2,345</td><td>$2,435</td><td>$3,336</td></tr><tr><td>3</td><td>$2,960</td><td>$3,074</td><td>$4,212</td></tr><tr><td>4</td><td>$3,575</td><td>$3,713</td><td>$5,088</td></tr></tbody></table></div>
          <a className="fbmq-btn fbmq-btn-outline" href={GUIDES.snap[1]} rel={externalRel(GUIDES.snap[1])}>See full SNAP income limits by household size</a>
        </div></section>

        {/* ===== HOW IT WORKS ===== */}
        <section className="fbmq-section" id="fbmq-how">
          <div className="fbmq-wrap fbmq-showcase">
            <div>
              <div className="fbmq-micro">03 / how matching works</div>
              <h2>Real checks, <span className="fbmq-accent">using your numbers.</span></h2>
              <p>
                We check your state, household, income, bills and current benefits against each program’s rules.
              </p>
              <div className="fbmq-ticklist">
                <div>Choose the support you need</div>
                <div>Enter household, income and bills</div>
                <div>See a status, a reason and, where possible, an amount</div>
                <div>Continue to an official program or state resource</div>
              </div>
              <a href="#fbmq-finder" className="fbmq-btn fbmq-btn-primary">Explore My Options →</a>
            </div>

            <div className="fbmq-callout-art">
              <div className="fbmq-callout-inner">
                <span className="fbmq-micro">A clear result, not a promise</span>
                <h3>Understand why a program appeared.</h3>
                <div className="fbmq-two-row"><span>Income</span><span>Compared with 2026 poverty guidelines</span></div>
                <div className="fbmq-two-row"><span>SNAP</span><span>FY2027 limits and deductions</span></div>
                <div className="fbmq-two-row"><span>Current benefits</span><span>Used to unlock other programs</span></div>
                <p style={{ fontSize: 11, margin: '14px 0 0' }}>
                  Each result shows a status and a reason. Only the agency decides.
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
                  {c.guide && <a href={GUIDES[c.guide][1]} rel={externalRel(GUIDES[c.guide][1])}>Read the guide</a>}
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

        <section className="fbmq-section"><div className="fbmq-wrap">
          <div className="fbmq-micro">06 / our method</div>
          <h2>How This <span className="fbmq-accent">Checker Works</span></h2>
          <div className="fbmq-cards"><article className="fbmq-info-card"><p>We compare your answers with each program’s published federal rules. SNAP uses USDA’s limits and deductions for October 1, 2026, to September 30, 2027. Other income tests use the 2026 HHS poverty guidelines. Medicaid results use your state’s expansion status.</p></article>
          <article className="fbmq-info-card"><p>States can set their own rules, so a “possibly” result is still worth applying for. We update these numbers every October and every year when new poverty guidelines come out.</p></article></div>
        </div></section>

        {/* ===== FAQ ===== */}
        <section className="fbmq-section fbmq-section-alt">
          <div className="fbmq-wrap fbmq-faq">
            <div>
              <div className="fbmq-micro">07 / common questions</div>
              <h2>Questions, <span className="fbmq-accent">answered clearly.</span></h2>
              <p>Use these answers to understand how screening differs from official approval.</p>
              <a className="fbmq-btn fbmq-btn-outline" href="/how-to-apply/">Explore Application Guides ↗</a>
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

        <section className="fbmq-section fbmq-section-alt"><div className="fbmq-wrap">
          <div className="fbmq-micro">08 / keep reading</div>
          <h2>Related <span className="fbmq-accent">guides</span></h2>
          <ul className="fbmq-cards">{Object.values(GUIDES).map(([t, u]) => <li key={t}><a href={u} rel={externalRel(u)}>{t}</a></li>)}<li><a href="/documents/">Documents checklist</a></li><li><a href="/scam/">Scam alerts</a></li></ul>
          <h3 className="fbmq-sub">Official sources</h3>
          <ul className="fbmq-chips">{['USDA Food and Nutrition Service: SNAP Cost-of-Living Adjustment, FY2027','U.S. Department of Health and Human Services: 2026 Poverty Guidelines','KFF: Status of State Medicaid Expansion Decisions','USDA: SUN Bucks (Summer EBT)','USDA: Child Nutrition Income Eligibility Guidelines','Universal Service Administrative Company: Lifeline eligibility','HHS Administration for Children and Families: LIHEAP','HUD: Housing Choice Vouchers'].map((t) => <li key={t}>{t}</li>)}</ul>
        </div></section>

        </main>
    </div>
  );
}