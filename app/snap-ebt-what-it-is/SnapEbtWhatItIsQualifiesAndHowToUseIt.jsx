// SnapEbtWhatItIsQualifiesAndHowToUseIt.jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import './snap-ebt-what-it-is.css';

function removeHashFromUrl() {
  if (!window.location.hash) return;
  window.history.replaceState(
    window.history.state,
    '',
    `${window.location.pathname}${window.location.search}`,
  );
}

const SECTIONS = [
  { id: 'sbi-difference', title: 'Programs explained' },
  { id: 'sbi-eligibility', title: 'Eligibility' },
  { id: 'sbi-income', title: 'Income limits' },
  { id: 'sbi-deductions', title: 'Deductions' },
  { id: 'sbi-maximum', title: 'Benefit amounts' },
  { id: 'sbi-foods', title: 'Eligible foods' },
  { id: 'sbi-programs', title: 'Related programs' },
  { id: 'sbi-application', title: 'How to apply' },
  { id: 'sbi-conclusion', title: 'Conclusion' },
  { id: 'sbi-faqs', title: 'FAQs' },
];

const HOUSEHOLD_SIZES = ['1', '2', '3', '4', '5', '6', '7', '8'];
const ADDITIONAL = 'Each additional member';

function Select({ options, value, onChange, label, testId }) {
  return (
    <label className="sbi-table-label">
      <span>{label}</span>
      <select
        className="sbi-select"
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-testid={testId}
      >
        <option value="">All households</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function CopyButton({ tableRef, testId }) {
  const [text, setText] = useState('Copy table');

  const handleCopy = async () => {
    const table = tableRef.current;
    if (!table) return;
    const value = Array.from(table.querySelectorAll('tr'))
      .map((row) =>
        Array.from(row.cells)
          .map((cell) => cell.textContent.trim())
          .join('\t')
      )
      .join('\n');
    try {
      await navigator.clipboard.writeText(value);
      setText('Copied!');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setText('Copied!');
      } catch {
        setText('Copy unavailable');
      }
      ta.remove();
    }
    setTimeout(() => setText('Copy table'), 1600);
  };

  return (
    <button type="button" className="sbi-table-btn" onClick={handleCopy} data-testid={testId}>
      {text}
    </button>
  );
}

function DataTable({ headers, rows, numeric = false, selectOptions, ariaLabel, testId }) {
  const tableRef = useRef(null);
  const [selected, setSelected] = useState('');

  return (
    <div className={`sbi-table-panel${numeric ? ' sbi-table-numeric' : ''}`}>
      <div className="sbi-table-tools">
        <span className="sbi-table-tools-label">Household reference table</span>
        {selectOptions ? (
          <Select
            options={selectOptions}
            value={selected}
            onChange={setSelected}
            label="Highlight household size"
            testId={`${testId}-select`}
          />
        ) : null}
        <CopyButton tableRef={tableRef} testId={`${testId}-copy`} />
      </div>
      <div
        className="sbi-table-scroll"
        tabIndex={0}
        role="region"
        aria-label={ariaLabel}
      >
        <table ref={tableRef} className="sbi-table">
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr
                key={ri}
                data-key={row.key}
                className={selected && row.key === selected ? 'sbi-row-highlight' : undefined}
              >
                <th scope="row">{row.head}</th>
                {row.cells.map((c, ci) => (
                  <td key={ci}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Step({ number, title, children, stepId }) {
  const [done, setDone] = useState(false);
  const inputRef = useRef(null);

  return (
    <div className={`sbi-step${done ? ' sbi-step-complete' : ''}`} data-step={stepId}>
      <span className="sbi-step-num">{number}.</span>
      <div className="sbi-step-copy">
        <strong>{title}</strong>
        {children}
      </div>
      <label className="sbi-step-check">
        <input
          ref={inputRef}
          type="checkbox"
          checked={done}
          onChange={(e) => setDone(e.target.checked)}
          aria-label={`Mark application step ${number} complete`}
        />
        <span>Done</span>
      </label>
    </div>
  );
}

function Faq({ summary, children }) {
  return (
    <details className="sbi-faq">
      <summary className="sbi-faq-summary">{summary}</summary>
      <div className="sbi-faq-answer">{children}</div>
    </details>
  );
}

export default function SnapEbtGuide() {
  const [active, setActive] = useState(0);
  const [allMode, setAllMode] = useState(true);
  const [fontSize, setFontSize] = useState(17);
  const [query, setQuery] = useState('');
  const [topicLinks, setTopicLinks] = useState([]);
  const guideRef = useRef(null);
  const chapterRefs = useRef({});
  const navRef = useRef(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const idx = SECTIONS.findIndex((s) => s.id === hash);
    if (idx >= 0) {
      setActive(idx);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'auto'
              : 'smooth',
            block: 'start',
          });
        });
      });
    }
    removeHashFromUrl();
  }, []);

  useEffect(() => {
    const section = chapterRefs.current[SECTIONS[active]?.id];
    if (!section) return;
    const heads = Array.from(
      section.querySelectorAll('h3, h4, summary')
    );
    const links = heads.map((h, i) => {
      if (!h.id) h.id = `${SECTIONS[active].id}-q${i}`;
      return { id: h.id, text: h.textContent };
    });
    setTopicLinks(links);
  }, [active, allMode]);

  const go = (id, scroll = true) => {
    const idx = SECTIONS.findIndex((s) => s.id === id);
    if (idx < 0) return;
    setActive(idx);
    setAllMode(false);
    if (scroll) {
      removeHashFromUrl();
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'auto'
              : 'smooth',
            block: 'start',
          });
        });
      });
    }
  };

  const prev = () => {
    if (active > 0) go(SECTIONS[active - 1].id);
  };
  const next = () => {
    if (active < SECTIONS.length - 1) go(SECTIONS[active + 1].id);
  };

  const toggleAll = () => {
    if (allMode) {
      setAllMode(false);
      return;
    }
    setAllMode(true);
  };

  const searchResults = query.trim()
    ? SECTIONS.filter((s) => {
        const el = chapterRefs.current[s.id];
        return el && el.textContent.toLowerCase().includes(query.trim().toLowerCase());
      })
    : [];

  const showAll = allMode;

  return (
    <main
      className="sbi-main"
      ref={guideRef}
      style={{ '--sbi-size': `${fontSize}px` }}
      data-testid="snap-ebt-guide"
    >
      <div className="sbi-wrap">
        <nav className="sbi-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>›</span>
          <a href="/blog/">Blog &amp; Guides</a>
          <span>›</span>
          <strong>SNAP EBT: What It Is, Who Qualifies &amp; How to Use It</strong>
        </nav>

        <section className="sbi-hero">
          <div className="sbi-hero-copy">
            <div className="sbi-eyebrow">Food &amp; nutrition assistance</div>
            <h1 className="sbi-h1">
              SNAP EBT: What It Is, Who Qualifies &amp; How to Use It
            </h1>
            <p className="sbi-hero-p">
              Understand the programs, compare household income limits and learn
              how to apply for food assistance.
            </p>
            <div className="sbi-hero-actions">
              <button
                className="sbi-btn sbi-btn-primary"
                onClick={() => go('sbi-eligibility')}
              >
                Check eligibility →
              </button>
              <button
                className="sbi-btn sbi-btn-outline"
                onClick={() => go('sbi-income')}
              >
                View income limits
              </button>
            </div>
          </div>
          <div className="sbi-hero-image">
            <img
              src="/assets/snap-ebt-what-it-is.webp"
              alt="SNAP EBT food assistance guide"
            />
            <div className="sbi-image-caption">
              <b>Food assistance, explained.</b>
              Explore the FY 2027 income and benefit tables in this guide.
            </div>
          </div>
        </section>

        <section className="sbi-guidebar" id="sbi-guide">
          <div className="sbi-guidehead">
            <h2 className="sbi-h2">Explore the guide</h2>
            {(allMode || SECTIONS[active]?.id !== 'sbi-difference') && (
              <span className="sbi-status" data-testid="sbi-chapter-status">
                {allMode ? 'Full article' : SECTIONS[active].title}
              </span>
            )}
          </div>
          <div className="sbi-chapter-nav" aria-label="Article chapters" ref={navRef}>
            {SECTIONS.filter((s) => s.id !== 'sbi-difference').map((s) => (
              <button
                key={s.id}
                type="button"
                className={`sbi-chapter-btn${!allMode && s.id === SECTIONS[active]?.id ? ' sbi-chapter-btn-active' : ''}`}
                onClick={() => go(s.id)}
                aria-pressed={!allMode && s.id === SECTIONS[active]?.id}
                data-testid={`sbi-chapter-btn-${s.id}`}
              >
                {s.title}
              </button>
            ))}
          </div>
        </section>

        <div className="sbi-reading">
          <article className="sbi-article-card" data-testid="sbi-article">
            <div className="sbi-article-tools">
              <div className="sbi-toolgroup">
                <strong data-testid="sbi-progress-text">
                  {allMode
                    ? 'Full article'
                    : `Chapter ${active + 1} of ${SECTIONS.length}`}
                </strong>
                <div className="sbi-progress" aria-hidden="true">
                  <span
                    className="sbi-progress-fill"
                    style={{ width: allMode ? '100%' : `${((active + 1) / SECTIONS.length) * 100}%` }}
                  />
                </div>
              </div>
              <div className="sbi-toolgroup">
                <button
                  type="button"
                  className="sbi-tool-btn"
                  aria-label="Decrease text size"
                  onClick={() => setFontSize((s) => Math.max(15, s - 1))}
                >
                  A−
                </button>
                <button
                  type="button"
                  className="sbi-tool-btn"
                  aria-label="Increase text size"
                  onClick={() => setFontSize((s) => Math.min(23, s + 1))}
                >
                  A+
                </button>
                <button
                  type="button"
                  className="sbi-tool-btn"
                  onClick={toggleAll}
                >
                  {allMode ? 'Chapter view' : 'Read full article'}
                </button>
              </div>
            </div>

            {showAll ? (
              <div className="sbi-all-chapters">
                {SECTIONS.map((s, i) => (
                  <ChapterContent
                    key={s.id}
                    id={s.id}
                    active={i === active}
                    refCb={(el) => (chapterRefs.current[s.id] = el)}
                    alwaysShow
                  />
                ))}
              </div>
            ) : (
              <ChapterContent
                key={SECTIONS[active].id}
                id={SECTIONS[active].id}
                active
                refCb={(el) => (chapterRefs.current[SECTIONS[active].id] = el)}
              />
            )}

            {!allMode && (
              <div className="sbi-pager">
                <button
                  type="button"
                  className="sbi-btn sbi-btn-outline"
                  onClick={prev}
                  disabled={active === 0}
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  className="sbi-btn sbi-btn-primary"
                  onClick={next}
                  disabled={active === SECTIONS.length - 1}
                >
                  {active === SECTIONS.length - 1
                    ? 'End of guide'
                    : `Next: ${SECTIONS[active + 1].title} →`}
                </button>
              </div>
            )}
          </article>

          <aside className="sbi-side">
            <div className="sbi-side-card">
              <h3 className="sbi-side-h3">In this chapter</h3>
              <div className="sbi-topic-links">
                {topicLinks.length ? (
                  topicLinks.map((t) => (
                    <a
                      key={t.id}
                      href={`#${t.id}`}
                      className="sbi-topic-link"
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById(t.id);
                        if (el) {
                          if (el.tagName === 'SUMMARY') el.parentElement.open = true;
                          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                    >
                      {t.text}
                    </a>
                  ))
                ) : (
                  <p className="sbi-side-p">
                    Read the chapter for details and next steps.
                  </p>
                )}
              </div>
            </div>

            <div className="sbi-side-card">
              <h3 className="sbi-side-h3">Find an answer</h3>
              <div className="sbi-searchbox">
                <input
                  type="search"
                  className="sbi-search-input"
                  placeholder="Search this guide…"
                  aria-label="Search this guide"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="sbi-search-results" aria-live="polite">
                {query.trim() && searchResults.length === 0 && (
                  <p className="sbi-side-p">No matching chapters.</p>
                )}
                {searchResults.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="sbi-search-result-btn"
                    onClick={() => go(s.id)}
                  >
                    {s.title} →
                  </button>
                ))}
              </div>
            </div>

            <div className="sbi-side-card sbi-action-card">
<h3 className="sbi-side-h3" style={{ color: '#fff' }}>
  Ready to get started?
</h3>              <p className="sbi-side-p">
                See the application steps and keep track of documents and tasks
                as you go.
              </p>
              <button
                type="button"
                className="sbi-btn sbi-btn-primary sbi-btn-block"
                onClick={() => go('sbi-application')}
              >
                Application checklist →
              </button>
            </div>

            <div className="sbi-side-card">
              <div className="sbi-byline">
                <span className="sbi-mark">F</span>
                <div>
                  <strong>Free Benefits Insider</strong>
                  <p className="sbi-side-p">Independent benefits guide</p>
                  <p className="sbi-side-p">Updated Dec 25, 2026</p>
                </div>
              </div>
              <p className="sbi-side-p sbi-side-note">
                Check your state&apos;s official requirements before applying.
                This article is not an official government application.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function ChapterContent({ id, active, refCb, alwaysShow }) {
  const common = { id, ref: refCb, 'data-chapter': id, className: 'sbi-chapter' };

  const wrap = (children) => (
    <section {...common} hidden={!alwaysShow && !active}>
      {children}
    </section>
  );

  switch (id) {
    case 'sbi-difference':
      return wrap(
        <>
          <div className="sbi-opening-copy">
            <p>
              Millions of Americans rely on food assistance to keep their
              grocery costs under control. But still many eligible individuals
              and families don&apos;t apply because they don&apos;t understand
              how SNAP works. Sometimes they assume their income is too high to
              qualify.
            </p>
            <p>
              The confusion often starts with three related terms like SNAP, EBT
              and Summer EBT. Although they are connected, every benefit has a
              different purpose. SNAP helps eligible households buy groceries
              throughout the year while EBT is used to deliver these benefits.
              Summer EBT provides extra food support to children during school
              breaks.
            </p>
            <p>
              But who can qualify for these programs? How much income can you
              earn and still receive benefits? And how do you apply and use your
              EBT card? This guide answers these questions and covers 2026
              income limits, eligibility rules, benefit amounts and application
              process.
            </p>
          </div>
          <h2 className="sbi-chapter-h2">
            What&apos;s the Difference Between SNAP, EBT, Summer EBT and EBT
            Cash:
          </h2>
          <p className="sbi-p">
            Although these terms are related, they don&apos;t all refer to the
            same type of assistance. Here&apos;s how each one works:
          </p>
          <DataTable
            ariaLabel="Article comparison table 1"
            testId="sbi-table-1"
            headers={['Feature', 'SNAP', 'EBT', 'Summer EBT', 'EBT Cash']}
            rows={[
              {
                key: 'What is it',
                head: 'What is it',
                cells: [
                  'Federal food assistance program',
                  'Electronic system used to access benefits',
                  'Seasonal food assistance for eligible children',
                  'Cash benefits delivered through EBT card',
                ],
              },
              {
                key: 'Main purpose',
                head: 'Main purpose',
                cells: [
                  'Help households buy groceries',
                  'Transfer +access benefits',
                  'Help families buy food during summer',
                  'Help eligible households cover basic expenses',
                ],
              },
              {
                key: 'Who can receive it',
                head: 'Who can receive it',
                cells: [
                  'Eligible low income individuals and families',
                  'People enrolled in programs that use EBT',
                  'Eligible school age children',
                  'People receiving qualifying cash assistance',
                ],
              },
              {
                key: 'How is it provided',
                head: 'How is it provided',
                cells: [
                  'Through EBT card',
                  'Through EBT card',
                  'Usually through an EBT card or similar benefit card',
                  'Through an EBT card',
                ],
              },
              {
                key: 'What can you buy',
                head: 'What can you buy',
                cells: [
                  'Approved food items',
                  'Depends on the benefit loaded onto the card',
                  'Approved food items',
                  'Eligible everyday goods and services, depending on state rules',
                ],
              },
              {
                key: 'Available benefits',
                head: 'Available benefits',
                cells: [
                  'Monthly',
                  'Depends on the program',
                  'Usually during summer',
                  'Depends on payment schedule',
                ],
              },
            ]}
          />
          <p className="sbi-p">
            Make sure to remember that EBT is not a separate assistance
            program. It is an electronic system used to deliver benefits.
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-difference-topic-0">
            Is EBT the Same as SNAP?
          </h3>
          <p className="sbi-p">
            No, SNAP is a food assistance program while EBT is a system used to
            get benefits. It is similar to a debit card so you can use it to
            access your SNAP funds. The same card may also carry cash benefits
            from programs such as TANF depending on state.
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-difference-topic-1">
            Can You Receive SNAP and TANF Benefits on the Same EBT Card?
          </h3>
          <p className="sbi-p">
            Yes,If you qualify for both programs then your state may load SNAP
            food benefits and TANF cash onto the same EBT card. However, funds
            are kept in separate accounts and have different spending rules.
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-difference-topic-2">
            Can You Withdraw Cash From an EBT Card?
          </h3>
          <p className="sbi-p">
            You can withdraw cash from a cash assistance account if your card
            has TANF or other cash benefits. However, SNAP benefits cannot be
            withdrawn as cash or used at ATMs.
          </p>
        </>
      );

    case 'sbi-eligibility':
      return wrap(
        <>
          <h2 className="sbi-chapter-h2">Who Is Eligible for SNAP Benefits?</h2>
          <p className="sbi-p">
            People who meet basic eligibility criteria and income standards
            often qualify for SNAP benefits. These includes:
          </p>
          <ul className="sbi-card-list">
            {[
              'Low gross and net income',
              'Limited assets',
              'Green card holder immigrants',
              'People with an SSN',
              'Pregnant women',
              'Disabled people',
              'Elderly above 50-60',
              'People who meet the 80 hours work requirements (exceptions for special people)',
            ].map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          <h3 className="sbi-chapter-h3" id="sbi-eligibility-topic-0">
            What Are the SNAP Asset and Resource Limits?
          </h3>
          <p className="sbi-p">
            SNAP considers more than just your monthly income. Programs also
            check your financial resources such as cash and money in bank
            accounts in some states.
          </p>
          <p className="sbi-p">
            The standard federal resource limits for fiscal year 2027 are:
          </p>
          <DataTable
            ariaLabel="Article comparison table 2"
            testId="sbi-table-2"
            headers={['Household category', 'Asset limit']}
            rows={[
              {
                key: 'Households without elderly or disabled member',
                head: 'Households without elderly or disabled member',
                cells: ['$3,000'],
              },
              {
                key: 'Households with at least one member aged 60 or older or with qualifying disability',
                head: 'Households with at least one member aged 60 or older or with qualifying disability',
                cells: ['$4,750'],
              },
            ]}
          />
          <p className="sbi-p">
            These limits apply from October 1, 2026 through September 30, 2027
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-eligibility-topic-1">
            Can You Get SNAP If You Have $3,000 in Savings or Property?
          </h3>
          <p className="sbi-p">
            Yes. Having $3,000 in savings does not automatically make you
            ineligible for SNAP. Many states use BBCE rules which may allow
            households to qualify without meeting standard federal asset limits.
          </p>
          <p className="sbi-p">
            Your primary home and certain other resources may also be excluded
            from asset calculation. However, rules depend on where you live and
            type of property or savings you own.
          </p>
          <p className="sbi-p">
            If your savings are above the standard limit then don&apos;t assume
            you cannot qualify. Check your state&apos;s SNAP resource rules
            before deciding whether to apply.
          </p>
        </>
      );

    case 'sbi-income':
      return wrap(
        <>
          <h2 className="sbi-chapter-h2">
            What Are the SNAP Income Limits for 2027?
          </h2>
          <p className="sbi-p">
            SNAP income limits are updated every year as per cost of living.
            There are two main income tests you should understand before
            applying:
          </p>
          <ul className="sbi-list">
            <li>
              <strong>Gross monthly income:</strong> This is your total income
              before taxes and deductions. The standard limit is 130% of FPL.
            </li>
            <li>
              <strong>Net monthly income:</strong> This is the amount left
              after subtracting approved deductions from your gross income. The
              standard limit is 100% of FPL.
            </li>
          </ul>
          <p className="sbi-p">
            Most households must meet both income tests to qualify under
            standard rules. However, households with an elderly or disabled
            member may follow different rules. States that use BBCE may also
            have higher gross income limits.
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-income-topic-0">
            SNAP Income Limits for 48 States
          </h3>
          <p className="sbi-p">
            The table below shows standard monthly income limits in 48
            contiguous states and Washington DC. These figures also apply to
            Guam and the US Virgin Islands.
          </p>
          <DataTable
            ariaLabel="Article comparison table 3"
            testId="sbi-table-3"
            numeric
            selectOptions={[...HOUSEHOLD_SIZES, ADDITIONAL]}
            headers={[
              'Household size',
              'Gross monthly income (130% FPL)',
              'Net monthly income (100% FPL)',
            ]}
            rows={[
              { key: '1', head: '1', cells: ['$1,729', '$1,330'] },
              { key: '2', head: '2', cells: ['$2,345', '$1,804'] },
              { key: '3', head: '3', cells: ['$2,960', '$2,277'] },
              { key: '4', head: '4', cells: ['$3,575', '$2,750'] },
              { key: '5', head: '5', cells: ['$4,191', '$3,224'] },
              { key: '6', head: '6', cells: ['$4,806', '$3,697'] },
              { key: '7', head: '7', cells: ['$5,421', '$4,170'] },
              { key: '8', head: '8', cells: ['$6,037', '$4,644'] },
              {
                key: ADDITIONAL,
                head: 'Each additional member',
                cells: ['+$616', '+$474'],
              },
            ]}
          />
          <p className="sbi-p">
            For example a family of four generally needs gross monthly income of
            $3,575 or less and net monthly income of $2,750 or less to meet
            standard income tests.
          </p>
          <p className="sbi-p">
            These limits are effective from October 1, 2026 through September
            30, 2027.
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-income-topic-1">
            SNAP Income Limits in Alaska and Hawaii for 2027
          </h3>
          <p className="sbi-p">
            Alaska and Hawaii have different SNAP income limits because their
            COLA is higher. Use following figures to check your household&apos;s
            income in these states:
          </p>
          <DataTable
            ariaLabel="Article comparison table 4"
            testId="sbi-table-4"
            numeric
            selectOptions={[...HOUSEHOLD_SIZES, ADDITIONAL]}
            headers={[
              'Household size',
              'Alaska gross income',
              'Alaska net income',
              'Hawaii gross income',
              'Hawaii net income',
            ]}
            rows={[
              { key: '1', head: '1', cells: ['$2,162', '$1,663', '$1,989', '$1,530'] },
              { key: '2', head: '2', cells: ['$2,931', '$2,255', '$2,697', '$2,075'] },
              { key: '3', head: '3', cells: ['$3,700', '$2,846', '$3,404', '$2,619'] },
              { key: '4', head: '4', cells: ['$4,469', '$3,438', '$4,112', '$3,163'] },
              { key: '5', head: '5', cells: ['$5,238', '$4,030', '$4,819', '$3,707'] },
              { key: '6', head: '6', cells: ['$6,008', '$4,621', '$5,527', '$4,251'] },
              { key: '7', head: '7', cells: ['$6,777', '$5,213', '$6,234', '$4,795'] },
              { key: '8', head: '8', cells: ['$7,546', '$5,805', '$6,941', '$5,340'] },
              {
                key: ADDITIONAL,
                head: 'Each additional member',
                cells: ['+$770', '+$592', '+$708', '+$545'],
              },
            ]}
          />
          <h3 className="sbi-chapter-h3" id="sbi-income-topic-2">
            Are There Different SNAP Income Limits for Elderly and Disabled
            People?
          </h3>
          <p className="sbi-p">
            Yes, SNAP has special income rules for households with elderly or
            disabled members. These households generally do not have to meet the
            standard gross income test. But they must meet the net income limit
            after eligible deductions.
          </p>
          <p className="sbi-p">
            However, there is also a separate 165% poverty level gross income
            standard for certain elderly or disabled people who qualify as
            separate SNAP households.
          </p>
          <p className="sbi-p">
            Here are FY 2027 gross monthly income limits under that 165%
            standard:
          </p>
          <DataTable
            ariaLabel="Article comparison table 5"
            testId="sbi-table-5"
            numeric
            selectOptions={[...HOUSEHOLD_SIZES, ADDITIONAL]}
            headers={['Household size', '48 States & D.C.', 'Alaska', 'Hawaii']}
            rows={[
              { key: '1', head: '1', cells: ['$2,195', '$2,744', '$2,525'] },
              { key: '2', head: '2', cells: ['$2,976', '$3,720', '$3,423'] },
              { key: '3', head: '3', cells: ['$3,757', '$4,696', '$4,321'] },
              { key: '4', head: '4', cells: ['$4,538', '$5,672', '$5,219'] },
              { key: '5', head: '5', cells: ['$5,319', '$6,649', '$6,116'] },
              { key: '6', head: '6', cells: ['$6,100', '$7,625', '$7,014'] },
              { key: '7', head: '7', cells: ['$6,881', '$8,601', '$7,912'] },
              { key: '8', head: '8', cells: ['$7,662', '$9,577', '$8,810'] },
              {
                key: ADDITIONAL,
                head: 'Each additional member',
                cells: ['+$781', '+$977', '+$898'],
              },
            ]}
          />
          <p className="sbi-p">
            This table is not a general income limit for every person with a
            disability. Your household arrangement and applicable state rules
            matter when determining eligibility.
          </p>
        </>
      );

    case 'sbi-deductions':
      return wrap(
        <>
          <h2 className="sbi-chapter-h2">
            What Expenses Can You Deduct When Applying for SNAP?
          </h2>
          <p className="sbi-p">
            You can deduct some expenses from your gross income when calculating
            your net income. The main deductions include:
          </p>
          <ul className="sbi-card-list">
            {[
              '20% of your income from work',
              'Fixed amount based on household size and location',
              'Eligible daycare and dependent care expenses',
              'Qualifying medical costs above $35 for elderly or disabled members',
              'Legally required child support payments',
              'Eligible rent, mortgage interest, property taxes and utility costs',
            ].map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          <p className="sbi-p">
            These deductions reduce your countable income and may help you meet
            SNAP net income limit..
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-deductions-topic-0">
            What Is the Standard SNAP Deduction for 2027?
          </h3>
          <p className="sbi-p">
            It is fixed amount that SNAP subtracts from your income during
            eligibility calculation. The amount depends on your household size
            and location. Here are standard deductions for fiscal year 2027:
          </p>
          <DataTable
            ariaLabel="Article comparison table 6"
            testId="sbi-table-6"
            numeric
            selectOptions={['1–3', '4', '5', '6 or more']}
            headers={[
              'Household size',
              '48 States & D.C.',
              'Alaska',
              'Guam',
              'Hawaii',
              'U.S. Virgin Islands',
            ]}
            rows={[
              { key: '1–3', head: '1–3', cells: ['$217', '$371', '$435', '$306', '$191'] },
              { key: '4', head: '4', cells: ['$229', '$371', '$457', '$306', '$229'] },
              { key: '5', head: '5', cells: ['$268', '$371', '$536', '$309', '$268'] },
              { key: '6 or more', head: '6 or more', cells: ['$308', '$385', '$614', '$354', '$308'] },
            ]}
          />
          <p className="sbi-p">
            The standard deduction is only one part of SNAP income calculation.
            Your other eligible expenses may also reduce your countable income.
          </p>
        </>
      );

    case 'sbi-maximum':
      return wrap(
        <>
          <h2 className="sbi-chapter-h2">
            What Is the Maximum Monthly SNAP Benefit in 2026?
          </h2>
          <p className="sbi-p">
            The amount of SNAP benefits you receive depends on your household
            size, income and eligible deductions. The program sets a maximum
            monthly benefit for each household size. However, most households do
            not receive the full amount.
          </p>
          <p className="sbi-p">
            Generally, SNAP expects households to spend about 30% of their net
            monthly income on groceries. This amount is subtracted from maximum
            benefit to calculate your monthly payment.
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-maximum-topic-0">
            SNAP Maximum Monthly Allotments 2027
          </h3>
          <p className="sbi-p">
            Here are maximum monthly SNAP allotments for FY 2027(October 1,
            2026- September 30, 2027):
          </p>
          <DataTable
            ariaLabel="Article comparison table 7"
            testId="sbi-table-7"
            numeric
            selectOptions={[...HOUSEHOLD_SIZES, 'Each additional member (9–17)']}
            headers={[
              'Household size',
              '48 States & D.C.',
              'Alaska (Urban)',
              'Alaska (Rural 1)',
              'Alaska (Rural 2)',
            ]}
            rows={[
              { key: '1', head: '1', cells: ['$306', '$392', '$499', '$608'] },
              { key: '2', head: '2', cells: ['$562', '$718', '$916', '$1,115'] },
              { key: '3', head: '3', cells: ['$808', '$1,032', '$1,316', '$1,602'] },
              { key: '4', head: '4', cells: ['$1,023', '$1,306', '$1,666', '$2,027'] },
              { key: '5', head: '5', cells: ['$1,217', '$1,555', '$1,982', '$2,413'] },
              { key: '6', head: '6', cells: ['$1,463', '$1,868', '$2,382', '$2,900'] },
              { key: '7', head: '7', cells: ['$1,616', '$2,064', '$2,632', '$3,204'] },
              { key: '8', head: '8', cells: ['$1,841', '$2,352', '$2,999', '$3,650'] },
              {
                key: 'Each additional member (9–17)',
                head: 'Each additional member (9–17)',
                cells: ['+$225', '+$287', '+$366', '+$446'],
              },
            ]}
          />
          <h3 className="sbi-chapter-h3" id="sbi-maximum-topic-1">
            SNAP Allotments for Hawaii, Guam &amp; Virgin Islands 2027
          </h3>
          <p className="sbi-p">
            Below are the SNAP allotments for Hawaii, Guam &amp; Virgin Islands
            for FY 2027:
          </p>
          <DataTable
            ariaLabel="Article comparison table 8"
            testId="sbi-table-8"
            numeric
            selectOptions={[...HOUSEHOLD_SIZES, 'Each additional member (9–17)']}
            headers={['Household size', 'Hawaii', 'Guam', 'Virgin Islands']}
            rows={[
              { key: '1', head: '1', cells: ['$496', '$452', '$394'] },
              { key: '2', head: '2', cells: ['$910', '$829', '$723'] },
              { key: '3', head: '3', cells: ['$1,307', '$1,191', '$1,039'] },
              { key: '4', head: '4', cells: ['$1,655', '$1,507', '$1,315'] },
              { key: '5', head: '5', cells: ['$1,969', '$1,794', '$1,565'] },
              { key: '6', head: '6', cells: ['$2,367', '$2,156', '$1,880'] },
              { key: '7', head: '7', cells: ['$2,615', '$2,382', '$2,078'] },
              { key: '8', head: '8', cells: ['$2,979', '$2,714', '$2,367'] },
              {
                key: 'Each additional member (9–17)',
                head: 'Each additional member (9–17)',
                cells: ['+$364', '+$331', '+$289'],
              },
            ]}
          />
          <p className="sbi-p">
            For example, a family of four in 48 states can receive a maximum of
            $1,023. If its calculated net monthly income is $500:
          </p>
          <ul className="sbi-list">
            <li>30% of $500 = $150</li>
            <li>$1,023- $150 = $873 in monthly SNAP benefits</li>
          </ul>
        </>
      );

    case 'sbi-foods':
      return wrap(
        <>
          <h2 className="sbi-chapter-h2">What Can You Get With SNAP Benefits</h2>
          <p className="sbi-p">
            Here is list of foods that you can get with SNAP EBT card in 2027:
          </p>
          <ul className="sbi-card-list">
            {[
              'Protein (Meat/poultry/fish, eggs, beans and nut butters)',
              'Dairy (Milk, cheese, yogurt and non dairy substitutes)',
              'Grains (Bread, cereal, pasta, rice, tortillas, and flour)',
              'Seeds & Plants (Any seeds or plants that produce food like tomato plants',
              'Healthy Drinks (100% fruit juice, milk based drinks and water)',
              'Cold Prepared Foods (Deli salads and cold sandwiches)',
            ].map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          <h3 className="sbi-chapter-h3" id="sbi-foods-topic-0">
            What Foods Can You Not Buy With SNAP EBT in 2026?
          </h3>
          <p className="sbi-p">
            SNAP benefits usually cover a wide range of grocery items. But some
            states have introduced new food restrictions under USDA approved
            SNAP Food Restriction Waivers.
          </p>
          <p className="sbi-p">
            These changes are not a nationwide ban on sugary foods. They apply
            only in states that have received approval and restricted items vary
            by state. You can also check if your state has been listed or not yet
            at the USDA{' '}
            <a
              className="sbi-link"
              href="https://www.fns.usda.gov/snap/waivers/foodrestriction"
              target="_blank"
              rel="noopener noreferrer"
            >
              food restriction
            </a>{' '}
            site.
          </p>
          <p className="sbi-p">
            You may not be able to use SNAP benefits to buy depending on your
            state:
          </p>
          <ul className="sbi-card-list">
            <li>
              <strong>Soda and sweetened drinks:</strong> Some states restrict
              regular soda, diet drinks and other sweetened beverages. Certain
              rules also cover drinks with specific amounts of added sugar or
              artificial sweeteners.
            </li>
            <li>
              <strong>Candy:</strong> Restrictions may include chocolate bars,
              gummies, hard candy, gum, mints and other products sold as candy.
            </li>
            <li>
              <strong>Energy drinks:</strong> Some states prohibit energy drinks
              and similar products containing caffeine or other stimulants.
            </li>
            <li>
              <strong>Prepared desserts</strong>: Certain rules also cover ready
              to eat or shelf-stable desserts such as snack cakes and cookies.
            </li>
          </ul>
          <p className="sbi-p">
            The exact definition of each restricted food depends on the
            state&apos;s waiver. For example, some states allow certain bakery
            products or drinks with a high percentage of fruit juice.
          </p>
        </>
      );

    case 'sbi-programs':
      return wrap(
        <>
          <h2 className="sbi-chapter-h2">
            Umbrella Programs Connected to SNAP?
          </h2>
          <p className="sbi-p">
            SNAP includes more than regular food benefits. It also has programs
            that support people during emergencies and help households build
            healthy eating habits. Below are two programs that serve different
            purposes and do not provide same type of assistance:
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-programs-topic-0">
            1. Disaster SNAP (D-SNAP)
          </h3>
          <p className="sbi-p">
            Disaster SNAP also called D-SNAP provides temporary food assistance
            to people affected by major disasters. It is generally available
            after disasters when people face food related needs or unexpected
            expenses due to hurricanes, floods or wildfires.
          </p>
          <p className="sbi-p">
            D-SNAP has special eligibility rules. People who may not qualify for
            regular SNAP could still be eligible if they meet the disaster
            program&apos;s requirements. The income limits and other rules
            depend on disaster and state. People generally receive one time
            benefit based on maximum SNAP allotment for their household size.
          </p>
          <h4 className="sbi-chapter-h4" id="sbi-programs-topic-1">
            Who Can Qualify for D-SNAP?
          </h4>
          <p className="sbi-p">
            You may qualify if the disaster caused financial losses or
            unexpected costs such as:
          </p>
          <ul className="sbi-list">
            <li>
              Losing income because your workplace closed or you could not work
            </li>
            <li>Paying for temporary housing after leaving your home</li>
            <li>Facing expenses to repair damage or replace essential items</li>
            <li>
              Losing food because of power outage or damage to your home.
            </li>
          </ul>
          <p className="sbi-p">
            However, remember that D-SNAP income limits are not the same
            nationwide.
          </p>
          <h3 className="sbi-chapter-h3" id="sbi-programs-topic-2">
            2. SNAP-Ed
          </h3>
          <p className="sbi-p">
            SNAP-Ed was a nutrition education program to help people with
            limited incomes make healthier food choices. This program was never
            for providing extra money or food benefits. But it offered guidance
            on meal planning, grocery shopping, cooking and healthy eating on
            budget.
          </p>
          <p className="sbi-p">Its activities included:</p>
          <ul className="sbi-list">
            <li>Cooking lessons and ideas for preparing affordable meals</li>
            <li>
              Tips for planning grocery trips and making food budgets last
              longer
            </li>
            <li>
              Nutrition information to help families make informed food choices
            </li>
            <li>
              Educational materials about balanced meals and healthy eating
            </li>
          </ul>
          <p className="sbi-p">
            However, federal funding for SNAP-Ed ended on September 30, 2025.
            So this program doesn&apos;t work anymore. But some educational
            materials may still be available.
          </p>
        </>
      );

    case 'sbi-application':
      return wrap(
        <>
          <h2 className="sbi-chapter-h2">
            How to Apply for SNAP Benefits in 2027?
          </h2>
          <p className="sbi-p">
            Applying for SNAP does not require you to visit the office in every
            case. Most states let you complete the process online but you can
            also apply by phone, mail or in person. Follow these steps to get
            started:
          </p>
          <Step number={1} title="Find Your State's SNAP Office:" stepId="step-1">
            {' '}
            Visit USDA SNAP state directory and select your state to find its
            official application website and contact details.
          </Step>
          <Step number={2} title="Choose How to Apply:" stepId="step-2">
            {' '}
            Complete application online if your state offers that option.
            Otherwise contact your local SNAP office to ask about applying by
            phone, mail or in person.
          </Step>
          <Step number={3} title="Complete Application Form" stepId="step-3">
            {': Provide details about your household members, income, living'}
            arrangements and monthly expenses. Make sure information is accurate.
          </Step>
          <Step number={4} title="Gather Supporting Documents" stepId="step-4">
            {': Your state may ask for documents such as:'}
            <ul className="sbi-list sbi-step-list">
              <li>Proof of identity and address.</li>
              <li>Recent pay stubs or other income records.</li>
              <li>Rent or mortgage and utility bills.</li>
              <li>Records of eligible childcare or medical expenses if applicable.</li>
            </ul>
          </Step>
          <Step number={5} title="Complete Eligibility Interview" stepId="step-5">
            {': A SNAP worker will usually arrange an interview to review your'}
            application and ask about your household and financial situation.
            The interview may take place by phone or in person.
          </Step>
          <Step number={6} title="Wait for Decision" stepId="step-6">
            {': Most applicants receive a decision within 30 days of submitting'}
            their application. Your state will notify you if you qualify and
            explain your benefit amount.
          </Step>
          <Step number={7} title="Receive & Activate Your EBT Card" stepId="step-7">
            {': If approved then you will receive an EBT card with your benefits.'}
            Follow your state&apos;s instructions to activate it and set up your
            PIN before shopping.
          </Step>
          <h3 className="sbi-chapter-h3" id="sbi-application-topic-0">
            Can You Get SNAP Benefits Faster in an Emergency?
          </h3>
          <p className="sbi-p">
            Yes, if your household has very little income cash available then
            you can qualify for expedited SNAP benefits. You can receive
            assistance within seven days instead of waiting for the standard 30
            day processing period. However, meeting specific income or financial
            conditions is necessary.
          </p>
        </>
      );

    case 'sbi-conclusion':
      return wrap(
        <>
          <h2 className="sbi-chapter-h2">Conclusion</h2>
          <p className="sbi-p">
            SNAP helps eligible individuals and families manage grocery costs
            and keep food on the table. People often confuse SNAP EBT with Cash
            EBT or other such benefits. You cannot use SNAP EBT benefits to buy
            anything else but only approved foods. So all of these benefits
            differ but EBT is like a debit card system.
          </p>
          <p className="sbi-p">
            The difference between SNAP, EBT and other assistance programs can
            make it easier to know what support is available. However, SNAP
            income limits, property and resource limits vary in 2027. So check
            your state&apos;s SNAP requirements before submitting an application.
            Even a small amount of monthly food assistance can help ease your
            grocery expenses.
          </p>
        </>
      );

    case 'sbi-faqs':
      return wrap(
        <>
          <h2 className="sbi-chapter-h2">FAQs</h2>
          <Faq summary="1. Do SNAP benefits roll over if you don't use them every month?">
            <p className="sbi-p">
              Yes. Unused SNAP benefits usually stay in your EBT account and
              carry over to the next month. However, your state may remove
              benefits if your card remains inactive for a certain period.
            </p>
          </Faq>
          <Faq summary="2. Can someone else use your ebt card to buy groceries for you?">
            <p className="sbi-p">
              Yes. You can allow a trusted person to shop for you using your EBT
              card and PIN. Some states also let you appoint an authorized
              representative to help manage your SNAP benefits.
            </p>
          </Faq>
          <Faq summary="3. Can you use your SNAP EBT card in another state?">
            <p className="sbi-p">
              Yes. You can generally use your SNAP EBT card at authorized
              grocery stores and retailers across the United States, even when
              you are traveling or temporarily staying in another state.
            </p>
          </Faq>
        </>
      );

    default:
      return null;
  }
}