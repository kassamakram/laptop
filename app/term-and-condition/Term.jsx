'use client';

import { useEffect, useRef, useState } from 'react';
import './term.css';

const CATS = {
  0: { title: 'Start with the essentials', count: 4 },
  1: { title: 'Guidance, tools and responsibilities', count: 4 },
  2: { title: 'External providers and disclosures', count: 3 },
  3: { title: 'Your information and protections', count: 3 },
  4: { title: 'Changes, governing law and questions', count: 3 },
};

const CHAPTERS = [
  { no: 0, title: 'Basics', sub: 'Start with the essentials' },
  { no: 1, title: 'Using the website', sub: 'Guidance, tools and responsibilities' },
  { no: 2, title: 'Offers & partners', sub: 'External providers and disclosures' },
  { no: 3, title: 'Privacy & safety', sub: 'Your information and protections' },
  { no: 4, title: 'Legal details', sub: 'Changes, governing law and questions' },
];

const TERMS = [
  {
    id: 1,
    group: 0,
    title: 'About Free Benefits Insider',
    subtitle: 'Who We Are',
    content: (
      <>
        <p>
          Free Benefits Insider is an independent informational website that
          helps visitors discover government assistance programs, nonprofit
          resources, educational opportunities, and other support services in
          the United States.
        </p>
        <p>Our website provides information about:</p>
        <ul>
          <li>SNAP, EBT, WIC, and food assistance</li>
          <li>Medicaid, Medicare, SSI, and SSDI</li>
          <li>Housing and rental assistance</li>
          <li>Utility assistance and LIHEAP</li>
          <li>Education grants and financial assistance</li>
          <li>Free and low-cost laptop, iPad, and phone resources</li>
          <li>State-specific benefit programs</li>
          <li>Application instructions, eligibility information, and document preparation</li>
        </ul>
        <p>
          <strong>
            We do not operate government programs, approve applications, or
            distribute benefits.
          </strong>
        </p>
      </>
    ),
  },
  {
    id: 2,
    group: 0,
    title: 'Acceptance of Terms',
    subtitle: 'Agreement to Use Our Website',
    content: (
      <>
        <p>By accessing Free Benefits Insider, you confirm that:</p>
        <ul>
          <li>You have read and understood these Terms and Conditions.</li>
          <li>You agree to use the website responsibly.</li>
          <li>You will not use our website for unlawful activities.</li>
          <li>
            You understand that our information is educational and not an
            official government decision.
          </li>
        </ul>
        <p>
          If you do not agree with these terms, you should discontinue using our
          website.
        </p>
      </>
    ),
  },
  {
    id: 3,
    group: 0,
    title: 'Website Content and Informational Purpose',
    subtitle: 'Our Content Is for General Information',
    content: (
      <>
        <p>
          All articles, guides, program descriptions, eligibility information,
          and resources published on Free Benefits Insider are intended for
          general educational and informational purposes. We aim to make
          complicated program information easier to understand.
        </p>
        <p>However:</p>
        <ul>
          <li>Program requirements may change.</li>
          <li>Eligibility rules may differ between states.</li>
          <li>Funding and program availability may change.</li>
          <li>Some information may become outdated.</li>
          <li>Individual circumstances may affect eligibility.</li>
        </ul>
        <p>
          Visitors should always confirm important details with the relevant
          government agency or authorized program provider before applying.
        </p>
        <p>
          <a className="terms-text-link" href="/disclaimer/">
            Review our Disclaimer <span aria-hidden="true">↗</span>
          </a>
        </p>
      </>
    ),
  },
  {
    id: 4,
    group: 0,
    title: 'No Government Affiliation',
    subtitle: 'We Are Not a Government Agency',
    content: (
      <>
        <p>
          Free Benefits Insider is an independent website. We are not affiliated
          with or endorsed by the U.S. government, any federal agency, state
          agency, or local government department.
        </p>
        <p>We do not:</p>
        <ul>
          <li>Process government applications</li>
          <li>Approve or deny benefits</li>
          <li>Provide official eligibility decisions</li>
          <li>Issue EBT cards or benefit payments</li>
          <li>Distribute free devices or government grants</li>
        </ul>
        <p>
          Official government websites and agencies are responsible for their
          own programs and decisions.
        </p>
      </>
    ),
  },
  {
    id: 5,
    group: 1,
    title: 'Eligibility Information and Calculators',
    subtitle: 'Rules for Using Our Online Tools',
    content: (
      <>
        <p>
          Our website may provide calculators, eligibility checkers, document
          checklists, and other informational tools. Examples include SNAP and
          EBT calculators, Medicaid eligibility tools, SSI and SSDI information
          tools, WIC and LIHEAP guidance, state benefit finders, and document
          preparation checklists.
        </p>
        <p>By using these tools, you understand that:</p>
        <ol>
          <li>Results are estimates or general guidance.</li>
          <li>Results are not official eligibility decisions.</li>
          <li>Information may depend on the accuracy of the details entered.</li>
          <li>Government agencies make final eligibility decisions.</li>
          <li>You should verify your results with the relevant agency.</li>
        </ol>
        <p>
          <a className="terms-text-link" href="/calculators/">
            Explore our informational tools <span aria-hidden="true">↗</span>
          </a>
        </p>
      </>
    ),
  },
  {
    id: 6,
    group: 1,
    title: 'User Responsibilities',
    subtitle: 'How You Must Use Our Website',
    content: (
      <>
        <p>When using Free Benefits Insider, you agree not to:</p>
        <ul>
          <li>Use the website for illegal activities.</li>
          <li>Submit false or misleading information through website forms.</li>
          <li>Attempt to hack, damage, or disrupt the website.</li>
          <li>Upload malicious software or harmful files.</li>
          <li>Copy or republish our content without permission.</li>
          <li>Use automated systems to scrape or misuse website content.</li>
          <li>Impersonate another person or organization.</li>
          <li>Attempt to access restricted website systems or user information.</li>
        </ul>
        <p>
          You are responsible for ensuring that your use of the website complies
          with applicable laws.
        </p>
      </>
    ),
  },
  {
    id: 7,
    group: 1,
    title: 'Intellectual Property and Content Ownership',
    subtitle: 'Ownership of Website Content',
    content: (
      <>
        <p>
          Unless otherwise stated, the content published on Free Benefits
          Insider, including original articles, written guides, graphics,
          website design elements, and other materials, belongs to Free Benefits
          Insider or its respective rights holders.
        </p>
        <div className="terms-do-dont">
          <div>
            <strong>✓ You may</strong>
            <ul>
              <li>Read and use content for personal informational purposes</li>
              <li>Share links to our articles</li>
              <li>Reference our information with appropriate attribution</li>
            </ul>
          </div>
          <div>
            <strong>× You may not</strong>
            <ul>
              <li>Republish complete articles without written permission</li>
              <li>Copy content for commercial use</li>
              <li>Sell or redistribute our original materials</li>
              <li>Use our branding, logo, or design without authorization</li>
            </ul>
          </div>
        </div>
        <p>
          Government documents, official program names, logos, and third-party
          materials remain the property of their respective owners.
        </p>
      </>
    ),
  },
  {
    id: 8,
    group: 1,
    title: 'Third-Party Websites and External Links',
    subtitle: 'Links to Other Websites',
    content: (
      <>
        <p>
          Our website may link to government agencies, nonprofit organizations,
          schools, service providers, and other third-party websites. These
          links are provided for convenience and informational purposes.
        </p>
        <p>We do not control external websites and are not responsible for:</p>
        <ul>
          <li>Their content or accuracy</li>
          <li>Their privacy practices</li>
          <li>Their application processes</li>
          <li>Their products or services</li>
          <li>Their availability or security</li>
        </ul>
        <p>
          When you visit an external website, its own terms and privacy policies
          apply. Always verify that you are using the correct official website
          before sharing personal information or submitting an application.
        </p>
      </>
    ),
  },
  {
    id: 9,
    group: 2,
    title: 'Free Laptop, iPad, and Phone Resources',
    subtitle: 'Device Offers and Assistance Programs',
    content: (
      <>
        <p>
          Free Benefits Insider may publish information about free or low-cost
          technology opportunities from government programs, schools, nonprofit
          organizations, libraries, and private companies.
        </p>
        <p>
          <strong>
            We do not guarantee that any visitor will receive a free laptop,
            iPad, smartphone, or internet service.
          </strong>
        </p>
        <p>You understand that:</p>
        <ul>
          <li>Programs may have limited funding.</li>
          <li>Availability may vary by location.</li>
          <li>Providers may change their requirements.</li>
          <li>Some opportunities may involve fees or deposits.</li>
          <li>Applications and approvals are controlled by the relevant provider.</li>
        </ul>
        <p>
          Visitors should confirm all offer details directly with the
          organization providing the opportunity.
        </p>
      </>
    ),
  },
  {
    id: 10,
    group: 2,
    title: 'Advertising and Affiliate Links',
    subtitle: 'Commercial Content and Disclosures',
    content: (
      <>
        <h3>Advertisements on Our Website</h3>
        <p>
          Free Benefits Insider may display advertisements from third-party
          advertising providers, including Google AdSense. We do not necessarily
          endorse every product or service shown in advertisements.
        </p>
        <h3>Affiliate Links</h3>
        <p>
          Some pages may include affiliate links. We may earn a commission when
          visitors make qualifying purchases or complete certain actions through
          these links.
        </p>
        <p>
          Affiliate relationships do not guarantee that a product or service is
          suitable for every visitor. We aim to identify commercial
          relationships clearly and provide useful information to our readers.
        </p>
        <div className="terms-notice terms-notice-compact">
          <span className="terms-symbol">i</span>
          <span>
            <strong>Publishing note:</strong> Include advertising and affiliate
            disclosures only when those arrangements are actually in use.
          </span>
        </div>
      </>
    ),
  },
  {
    id: 11,
    group: 2,
    title: 'Website Availability and Changes',
    subtitle: 'Website Access and Maintenance',
    content: (
      <>
        <p>
          We aim to keep Free Benefits Insider accessible and useful. However,
          we cannot guarantee that the website will always be available without
          interruptions.
        </p>
        <p>We may:</p>
        <ul>
          <li>Update or modify website content.</li>
          <li>Add or remove features.</li>
          <li>Change website tools or services.</li>
          <li>Temporarily suspend access for maintenance.</li>
          <li>Remove outdated or inaccurate information.</li>
        </ul>
        <p>
          We are not responsible for interruptions caused by technical problems,
          hosting providers, maintenance, or circumstances beyond our reasonable
          control.
        </p>
      </>
    ),
  },
  {
    id: 12,
    group: 3,
    title: 'Limitation of Liability',
    subtitle: 'Your Use of Our Website',
    content: (
      <>
        <p>
          To the extent permitted by applicable law, Free Benefits Insider and
          its owners, operators, contributors, and representatives are not
          liable for losses or damages arising from:
        </p>
        <ul>
          <li>Reliance on information published on our website</li>
          <li>Errors, omissions, or outdated content</li>
          <li>Decisions made using our calculators or eligibility tools</li>
          <li>Changes to government programs or assistance opportunities</li>
          <li>Third-party websites, services, or application processes</li>
          <li>Temporary website interruptions or technical issues</li>
        </ul>
        <p>
          Nothing in these Terms excludes liability where applicable law does
          not permit such exclusion.
        </p>
      </>
    ),
  },
  {
    id: 13,
    group: 3,
    title: 'Privacy and Personal Information',
    subtitle: 'How We Handle Your Information',
    content: (
      <>
        <p>
          Your use of Free Benefits Insider is also subject to our{' '}
          <a className="terms-text-link" href="/privacy-policy/">
            Privacy Policy ↗
          </a>
          .
        </p>
        <p>
          Our Privacy Policy explains how we may collect, use, store, and share
          information through website forms, cookies, analytics, advertisements,
          and other technologies.
        </p>
        <p>We encourage visitors to review it before using our website.</p>
        <a className="terms-action-light" href="/privacy-policy/">
          Read Our Privacy Policy <span aria-hidden="true">↗</span>
        </a>
      </>
    ),
  },
  {
    id: 14,
    group: 3,
    title: "Children's Use of the Website",
    subtitle: 'Information for Parents and Guardians',
    content: (
      <>
        <p>
          Free Benefits Insider is intended for a general audience and is not
          specifically directed toward children under the age of 13.
        </p>
        <p>
          Children should not submit personal information through our website
          without appropriate parental involvement.
        </p>
        <p>
          If you believe a child has submitted personal information
          inappropriately, please contact us.
        </p>
        <p>
          Ensure this section matches the website’s actual audience, data
          practices, and applicable children&apos;s privacy requirements.
        </p>
      </>
    ),
  },
  {
    id: 15,
    group: 4,
    title: 'Changes to These Terms',
    subtitle: 'Updates to Our Terms and Conditions',
    content: (
      <>
        <p>
          We may revise these Terms and Conditions when our website, services,
          or legal requirements change.
        </p>
        <p>
          Updated terms will be published on this page with a revised
          last-updated date.
        </p>
        <p>
          By continuing to use the website after updated terms become effective,
          you agree to the revised terms to the extent permitted by applicable
          law.
        </p>
      </>
    ),
  },
  {
    id: 16,
    group: 4,
    title: 'Governing Law',
    subtitle: 'Applicable Laws',
    content: (
      <>
        <p>
          These Terms and Conditions are subject to the laws applicable to the
          website operator and its activities, without regard to conflict-of-law
          principles where applicable.
        </p>
        <p>
          The appropriate governing law and jurisdiction should be specified
          after confirming the website owner&apos;s legal location, business
          structure, and applicable legal requirements.
        </p>
        <div className="terms-notice terms-notice-compact">
          <span className="terms-symbol">!</span>
          <span>
            <strong>Before publishing:</strong> Confirm the governing law with a
            legal professional. Do not select a state or jurisdiction without a
            valid basis.
          </span>
        </div>
      </>
    ),
  },
  {
    id: 17,
    group: 4,
    title: 'Contact Us',
    subtitle: 'Questions About Our Terms?',
    content: (
      <>
        <p>
          If you have questions about these Terms and Conditions, need
          clarification, or want to report a problem with our website, please
          contact our team.
        </p>
        <a className="terms-action-light" href="/contact-us/">
          Contact Us <span aria-hidden="true">↗</span>
        </a>
      </>
    ),
  },
];

const RELATED = [
  { href: '/privacy-policy/', title: 'Privacy Policy ↗', desc: 'How information and cookies may be used' },
  { href: '/disclaimer/', title: 'Disclaimer ↗', desc: 'Understand the limits of our informational resources' },
  { href: '/government-benefits/', title: 'Find Government Benefits ↗', desc: 'Explore programs and official information resources' },
];

export default function TermsAndConditions() {
  const [activeGroup, setActiveGroup] = useState(0);
  const [allMode, setAllMode] = useState(false);
  const [query, setQuery] = useState('');
  const [openStates, setOpenStates] = useState(() => ({ 1: true }));
  const [searchVisibleIds, setSearchVisibleIds] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const itemRefs = useRef({});

  // Determine if a term should be visible
  const isVisible = (term) => {
    if (query.trim()) {
      return searchVisibleIds ? searchVisibleIds.has(term.id) : true;
    }
    if (allMode) return true;
    return term.group === activeGroup;
  };

  // Search — read DOM textContent so body content is searchable
  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setSearchVisibleIds(null);
      return;
    }
    const visible = new Set();
    TERMS.forEach((t) => {
      const el = itemRefs.current[t.id];
      const text = el ? el.textContent.toLowerCase() : '';
      if (text.includes(q)) visible.add(t.id);
    });
    setSearchVisibleIds(visible);
  }, [query]);

  // Hash-based deep link on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hash.startsWith('#term-')) {
      const id = parseInt(window.location.hash.replace('#term-', ''), 10);
      if (id >= 1 && id <= TERMS.length) {
        setAllMode(true);
        setOpenStates({ [id]: true });
        setTimeout(() => {
          document.getElementById(`term-${id}`)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, []);

  const selectGroup = (group) => {
    setActiveGroup(group);
    setAllMode(false);
    setQuery('');
    setSearchVisibleIds(null);
    const firstIdx = TERMS.findIndex((t) => t.group === group);
    setOpenStates(firstIdx >= 0 ? { [TERMS[firstIdx].id]: true } : {});
    if (typeof document !== 'undefined') {
      document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleAllTopics = () => {
    setAllMode((prev) => !prev);
    setQuery('');
    setSearchVisibleIds(null);
  };

  const toggleExpandVisible = () => {
    const visibleIds = TERMS.filter(isVisible).map((t) => t.id);
    const anyClosed = visibleIds.some((id) => !openStates[id]);
    const next = { ...openStates };
    visibleIds.forEach((id) => {
      next[id] = anyClosed;
    });
    setOpenStates(next);
  };

  const handlePrint = () => {
    const saved = { ...openStates };
    const allOpen = {};
    TERMS.forEach((t) => {
      allOpen[t.id] = true;
    });
    setOpenStates(allOpen);
    setTimeout(() => {
      window.print();
      setOpenStates(saved);
    }, 150);
  };

  const copyLink = async (id) => {
    const url =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}#term-${id}`
        : `#term-${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
    } catch {
      // eslint-disable-next-line no-alert
      window.prompt('Copy link:', url);
      setCopiedId(id);
    }
    setTimeout(() => {
      setCopiedId((cur) => (cur === id ? null : cur));
    }, 1400);
  };

  const setDetailsOpen = (id, isOpen) => {
    setOpenStates((prev) => {
      if (prev[id] === isOpen) return prev;
      return { ...prev, [id]: isOpen };
    });
  };

  // Derived UI strings
  const shown = TERMS.filter(isVisible).length;
  const isSearching = query.trim().length > 0;
  const groupTitle = isSearching
    ? 'Search results'
    : allMode
    ? 'All terms & conditions'
    : CATS[activeGroup].title;
  const groupEyebrow = isSearching
    ? 'Search across 17 sections'
    : allMode
    ? 'Complete reading view'
    : `Topic 0${activeGroup + 1} / 05`;
  const groupCount = `${shown} section${shown === 1 ? '' : 's'}`;
  const showAllLabel = allMode ? 'Show selected topic' : 'Show all topics';

  const visibleIds = TERMS.filter(isVisible).map((t) => t.id);
  const anyVisibleClosed = visibleIds.some((id) => !openStates[id]);
  const expandLabel = anyVisibleClosed ? 'Expand visible' : 'Collapse visible';

  return (
    <div className="terms-page">
      {/* HERO */}
      <section className="terms-hero">
        <div className="terms-shell terms-hero-grid">
          <div className="terms-hero-copy">
            <div className="terms-eyebrow">Website policies / reader information</div>
            <h1>
              Terms &amp;
              <br />
              <span className="terms-accent">Conditions.</span>
            </h1>
            <p>
              Simple rules for using Free Benefits Insider, its benefit guides,
              interactive tools and linked resources. Explore the topics below
              to understand what you can expect from our website.
            </p>
            <div className="terms-hero-actions">
              <a href="#explore" className="terms-btn terms-btn-primary">
                Explore the terms <span>↗</span>
              </a>
              <a href="/privacy-policy/" className="terms-btn terms-btn-light">
                Privacy Policy <span>↗</span>
              </a>
            </div>
            <div className="terms-last">
              <span>●</span>
              <span>
                <strong>Last updated</strong> November 26, 2026
              </span>
              <span>·</span>
              <span>17 sections</span>
            </div>
          </div>
          <div className="terms-hero-art">
            <div className="terms-visual">
              <div className="terms-curve" />
              <div className="terms-visual-top">
                <span>FREE BENEFITS INSIDER</span>
                <span>POLICY / 01</span>
              </div>
              <div className="terms-symbol">
                <svg width="47" height="47" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <rect x="10" y="4" width="28" height="40" rx="4" stroke="#8ee4e2" strokeWidth="2" />
                  <path d="M17 15h14M17 23h14M17 31h8" stroke="#8ee4e2" strokeWidth="2" strokeLinecap="round" />
                  <path d="m27 32 3 3 6-7" stroke="#ffd48a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3  style={{ color: '#ffff' }}>
                Clear expectations.
                <br />
                Confident browsing.
              </h3>
              <p>
                Know your rights, how our information works, and why official
                agencies always make the final decisions.
              </p>
              <div className="terms-visual-bottom">
                <span>Easy to read. Easy to navigate.</span>
                <b>01—17</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFO STRIP */}
      <div className="terms-info-strip">
        <div className="terms-shell terms-strip-inner">
          <div className="terms-fact">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M12 3 4 7v5c0 5 3 8 8 9 5-1 8-4 8-9V7l-8-4Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <div>
              <b>Independent informational resource</b>
              We are not a government agency or official benefits administrator.
            </div>
          </div>
          <div className="terms-fact">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M8 3v4m8-4v4M4 10h16" />
            </svg>
            <div>
              <b>Current information can change</b>
              Always confirm deadlines and rules directly with the program.
            </div>
          </div>
          <div className="terms-fact">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M12 3 3 7v10l9 4 9-4V7l-9-4Z" />
              <path d="M12 12v9m0-9L3 7m9 5 9-5" />
            </svg>
            <div>
              <b>Tools are informational</b>
              Checklists and calculators do not determine eligibility.
            </div>
          </div>
        </div>
      </div>

      {/* INTRO */}
      <section className="terms-intro">
        <div className="terms-shell terms-intro-top">
          <div>
            <div className="terms-eyebrow">Your guide to site usage</div>
            <h2>
              Everything you need to know,
              <br />
              <span className="terms-accent">organized your way.</span>
            </h2>
          </div>
          <p>
            No endless wall of legal text. Choose a topic, expand a question, or
            search for specific rules. All 17 sections are available below.
          </p>
        </div>
      </section>

      {/* EXPLORER */}
      <section className="terms-explorer" id="explore">
        <div className="terms-shell terms-explorer-grid">
          <aside className="terms-topics">
            <div className="terms-topics-head">BROWSE BY TOPIC</div>
            {CHAPTERS.map((c) => {
              const isActive = !allMode && !isSearching && activeGroup === c.no;
              return (
                <button
                  key={c.no}
                  type="button"
                  className={
                    'terms-chapter-tab' + (isActive ? ' terms-chapter-tab-active' : '')
                  }
                  aria-pressed={isActive}
                  onClick={() => selectGroup(c.no)}
                >
                  <span className="terms-tab-no">0{c.no + 1}</span>
                  <span>
                    <b>{c.title}</b>
                    <small>{c.sub}</small>
                  </span>
                  <span className="terms-tab-arrow">↗</span>
                </button>
              );
            })}
            <div className="terms-tip">
              Tip: Select a topic to focus on the rules that matter to you. You
              can view every section at any time.
            </div>
          </aside>

          <div className="terms-read-panel">
            <div className="terms-panel-head">
              <div>
                <small>{groupEyebrow}</small>
                <h2>{groupTitle}</h2>
              </div>
              <p>{groupCount}</p>
            </div>

            <div className="terms-toolbar">
              <label className="terms-search">
                <span aria-hidden="true">⌕</span>
                <input
                  aria-label="Search the terms"
                  placeholder="Search the terms, e.g. eligibility, privacy..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (e.target.value.trim()) setAllMode(true);
                  }}
                />
              </label>
              <button type="button" className="terms-toolbtn" onClick={toggleAllTopics}>
                {showAllLabel}
              </button>
              <button type="button" className="terms-toolbtn" onClick={toggleExpandVisible}>
                {expandLabel}
              </button>
              <button type="button" className="terms-toolbtn" onClick={handlePrint}>
                Print
              </button>
            </div>

            <div>
              {TERMS.map((term) => {
                const visible = isVisible(term);
                const open = !!openStates[term.id];
                return (
                  <details
                    key={term.id}
                    id={`term-${term.id}`}
                    className="terms-term-item"
                    open={open}
                    hidden={!visible}
                    ref={(el) => {
                      itemRefs.current[term.id] = el;
                    }}
                    onToggle={(e) => {
                      const nextOpen = e.currentTarget.open;
                      if (nextOpen !== open) setDetailsOpen(term.id, nextOpen);
                    }}
                  >
                    <summary>
                      <span className="terms-item-index">
                        {String(term.id).padStart(2, '0')}
                      </span>
                      <span className="terms-item-label">
                        <strong>{term.title}</strong>
                        <span>{term.subtitle}</span>
                      </span>
                      <span className="terms-plus" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <div className="terms-item-body">
                      <div className="terms-copy-content">{term.content}</div>
                      <div className="terms-item-bottom">
                        <button
                          className="terms-copybtn"
                          type="button"
                          onClick={() => copyLink(term.id)}
                        >
                          {copiedId === term.id ? (
                            'Link copied ✓'
                          ) : (
                            <>
                              Copy section link <span aria-hidden="true">↗</span>
                            </>
                          )}
                        </button>
                        <span>
                          Section {term.id} of {TERMS.length}
                        </span>
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>

            <div
              className={
                'terms-empty' + (shown === 0 ? ' terms-empty-active' : '')
              }
            >
              No sections match your search. Try a different word or show all
              topics.
            </div>
          </div>
        </div>
      </section>

      {/* ENDCAP */}
      <section className="terms-endcap">
        <div className="terms-shell terms-endcap-inner">
          <div>
            <div className="terms-eyebrow">Questions about the website?</div>
            <h2>
              We believe clear information
              <br />
              <span className="terms-accent">builds better decisions.</span>
            </h2>
            <p>
              Have a question about these terms or noticed a broken link? Our
              contact page is the right place to reach us. We do not handle or
              approve benefits applications.
            </p>
          </div>
          <a href="/contact-us/" className="terms-btn terms-btn-primary">
            Contact our team ↗
          </a>
        </div>
      </section>

      {/* RELATED */}
      <section className="terms-related">
        <div className="terms-shell">
          <div className="terms-eyebrow">Keep exploring</div>
          <h2>Helpful pages and policies.</h2>
          <div className="terms-related-row">
            {RELATED.map((r) => (
              <a key={r.href} href={r.href}>
                <b>{r.title}</b>
                <span>{r.desc}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}