'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import './privacy-policy.css';

const FILTER_GROUPS = [
  { value: 'All', label: 'All topics', count: 19 },
  { value: 'Essentials', label: 'The basics', count: 5 },
  { value: 'Cookies & ads', label: 'Cookies & ads', count: 4 },
  { value: 'Tools & security', label: 'Tools & security', count: 5 },
  { value: 'Your rights', label: 'Your rights', count: 5 },
];

const CHAPTERS = [
  {
    group: 'Essentials',
    title: 'Who We Are',
    lead: 'Free Benefits Insider is an independent informational website that helps people explore public benefits and assistance resources.',
    details: [
      { title: 'Our role', text: 'We publish guides covering SNAP, Medicaid, SSI, SSDI, WIC, LIHEAP, housing, education, and related resources. We are not a government agency, do not process benefit applications, and cannot approve or distribute government benefits.' },
      { title: 'Website details', text: 'Website: https://freebenefitsinsider.com/  •  Website owner: [Insert actual legal business name]  •  Privacy email: [Insert privacy contact email]  •  Mailing address: [Add if applicable].' },
    ],
  },
  {
    group: 'Essentials',
    title: 'Information We Collect',
    lead: 'The types of information collected depend on how you use our website.',
    details: [
      { title: 'Information you provide voluntarily', text: 'If you contact us, report an error, suggest a resource, or subscribe to updates where available, you may provide your name, email address, message, subject, and other details you choose to share.' },
      { title: 'Information collected automatically', text: 'Our website, hosting, security, or analytics providers may collect IP address, browser and device information, operating system, pages viewed, referring website, visit dates, time spent on pages, and general interaction data.' },
      { title: 'Cookies and similar technologies', text: 'Cookies, pixels, and similar identifiers may support website functionality, preferences, analytics, and advertising where those services are enabled.' },
      { title: 'Please avoid sensitive submissions', text: 'Do not include Social Security numbers, EBT PINs, bank information, passwords, medical records, or identity documents in ordinary website forms or messages.' },
    ],
  },
  {
    group: 'Essentials',
    title: 'Information You Provide to Us',
    lead: 'We only need limited contact information for ordinary inquiries.',
    details: [
      { title: 'Contact forms and feedback', text: 'Contact messages may contain the name, email address, topic, and details you voluntarily submit. We use these to review suggestions and respond when appropriate.' },
      { title: 'Subscriptions and optional features', text: 'If newsletter subscriptions or other optional features are enabled, we may collect the information needed to deliver the requested service. You can unsubscribe from promotional emails through the available link.' },
      { title: 'No benefit applications', text: 'Do not send benefit-application documents to Free Benefits Insider. Submit documents only to the verified agency or authorized program provider.' },
    ],
  },
  {
    group: 'Essentials',
    title: 'Automatically Collected Information',
    lead: 'Technical information helps operate and protect the site.',
    details: [
      { title: 'What may be logged', text: 'IP address, approximate location derived from IP, browser, device, operating system, referral source, pages visited, timestamps, and interaction data may appear in technical logs.' },
      { title: 'Why it is collected', text: 'We may use this information for site operation, traffic measurement, troubleshooting, abuse prevention, and security monitoring.' },
    ],
  },
  {
    group: 'Essentials',
    title: 'How We Use Your Information',
    lead: 'We use information for defined operational and informational purposes.',
    details: [
      { title: 'Respond and improve', text: 'We may respond to messages, review suggested programs, correct articles, understand navigation, and improve the usefulness of our guides.' },
      { title: 'Operate and protect', text: 'Technical information may be used to maintain performance, prevent spam, investigate abuse, and comply with legal obligations.' },
      { title: 'Advertising and referrals', text: 'When enabled, advertising and affiliate systems may measure impressions, clicks, and qualifying referrals. We do not use website inquiries to approve benefits or make official eligibility decisions.' },
    ],
  },
  {
    group: 'Cookies & ads',
    title: 'Cookies and Similar Technologies',
    lead: 'Cookies are small files that websites can store on a device. Not every type is necessary.',
    details: [
      { title: 'Essential cookies', text: 'Support core functions, website security, and navigation.' },
      { title: 'Preference cookies', text: 'Remember settings and choices where supported.' },
      { title: 'Analytics cookies', text: 'Help understand traffic, engagement, and site usability, when analytics tools are enabled.' },
      { title: 'Advertising and affiliate cookies', text: 'May enable advertisement delivery, frequency measurement, personalization where permitted, and referral attribution.' },
      { title: 'Your choices', text: 'You can manage cookies through browser settings and any cookie-preference controls displayed on the site. Where law requires consent for nonessential tracking, it should be requested before that tracking begins.' },
    ],
  },
  {
    group: 'Cookies & ads',
    title: 'Google AdSense and Advertising Partners',
    lead: 'Our website may display advertising through Google AdSense or other advertising networks.',
    details: [
      { title: 'How advertising can work', text: 'If enabled, advertising partners may use cookies, web beacons, IP addresses, and similar technologies to display ads, measure performance, limit repetition, and personalize ads when permitted.' },
      { title: 'Google resources', text: 'Learn more through the Google Privacy Policy (https://policies.google.com/privacy), Google advertising technologies (https://policies.google.com/technologies/ads), and My Ad Center (https://myadcenter.google.com/).' },
      { title: 'What this does not mean', text: 'Advertising is not a government recommendation or approval. Google AdSense should be described as active only if it is actually installed and enabled.' },
    ],
  },
  {
    group: 'Cookies & ads',
    title: 'Google Analytics and Website Analytics',
    lead: 'We may use Google Analytics or comparable tools to improve the website.',
    details: [
      { title: 'Possible analytics data', text: 'Usage metrics may include page views, traffic sources, engagement, broad location, device or browser type, and website performance.' },
      { title: 'How it helps', text: 'Aggregate reporting helps us understand which topics visitors find useful and where content or navigation needs improvement.' },
      { title: 'Further information', text: 'Google Privacy Policy: https://policies.google.com/privacy. We should disclose the actual analytics services in use before publishing.' },
    ],
  },
  {
    group: 'Cookies & ads',
    title: 'Affiliate Links and Third-Party Websites',
    lead: 'Some guides may link to independent agencies, nonprofits, retailers, or commercial services.',
    details: [
      { title: 'Affiliate disclosures', text: 'Where affiliate links exist, we may earn compensation when a visitor completes a qualifying action. Relevant links should carry clear disclosures.' },
      { title: 'External privacy practices', text: 'When you leave Free Benefits Insider, the other website controls its own forms, privacy policy, terms, and data collection. Review its policies before entering personal information.' },
      { title: 'Program categories', text: 'Not every resource we cover is a government benefit. Some services may come from nonprofits, schools, or private providers.' },
    ],
  },
  {
    group: 'Tools & security',
    title: 'Interactive Tools and Calculators',
    lead: 'Our calculators and checklists are informational tools, not official eligibility determinations.',
    details: [
      { title: 'Examples of interactive resources', text: 'Features may include SNAP estimators, Medicaid and SSI informational tools, state directories, EBT store finders, and benefit-document checklists.' },
      { title: 'What visitors might enter', text: 'State, household size, approximate income, family circumstances, and checklist selections may be used to show general guidance.' },
      { title: 'Local versus server processing', text: 'Where feasible, calculations can run in the visitor\u2019s browser. Whether selections are stored locally or transmitted depends on the actual tool implementation; the website must disclose each real practice accurately.' },
      { title: 'Never submit sensitive records', text: 'Do not enter Social Security numbers, bank credentials, EBT PINs, passwords, identity documents, or medical records. Our tools do not submit official benefit applications or guarantee approval.' },
    ],
  },
  {
    group: 'Tools & security',
    title: 'How We Protect Your Information',
    lead: 'We aim to use reasonable safeguards appropriate for an informational website.',
    details: [
      { title: 'Possible protections', text: 'Safeguards may include HTTPS, limited administrative access, security updates, reputable service providers, and spam or abuse controls.' },
      { title: 'No absolute guarantee', text: 'No internet transmission or electronic storage method can be guaranteed completely secure. We do not claim certifications or controls that are not actually in place.' },
    ],
  },
  {
    group: 'Tools & security',
    title: 'How Long We Retain Information',
    lead: 'Information is kept only as long as reasonably necessary for stated purposes or applicable legal obligations.',
    details: [
      { title: 'Different retention needs', text: 'Contact messages may be kept while answering questions; technical logs for operational and security needs; analytics data according to service settings; and compliance records where required.' },
      { title: 'After the retention period', text: 'When no longer needed, data may be deleted or de-identified, subject to applicable legal requirements. Actual service-specific retention settings should be checked before publication.' },
    ],
  },
  {
    group: 'Tools & security',
    title: 'Sharing Your Information',
    lead: 'We do not sell customer lists for money, but some third-party technology can involve data disclosures.',
    details: [
      { title: 'Who may receive information', text: 'Hosting, email, security, analytics, and advertising partners may receive limited information to perform their services. Information may also be disclosed to comply with law or protect website security.' },
      { title: 'Advertising and privacy laws', text: 'Under certain U.S. state privacy laws, targeted-advertising activity may qualify as a sale or sharing even without a monetary exchange. Applicable notices and opt-out controls must reflect actual practices.' },
      { title: 'Business changes', text: 'Information may be transferred in a lawful business restructuring or transfer, subject to applicable protections.' },
    ],
  },
  {
    group: 'Tools & security',
    title: 'Children\u2019s Privacy',
    lead: 'Free Benefits Insider is intended for a general audience, not children under age 13.',
    details: [
      { title: 'Our approach', text: 'We do not knowingly seek personal information directly from children under 13. A parent or guardian who believes a child has submitted personal information may contact us for review and appropriate action.' },
      { title: 'Additional requirements', text: 'If the website develops child-directed tools or services, additional privacy obligations may apply.' },
    ],
  },
  {
    group: 'Your rights',
    title: 'Your Privacy Rights and Choices',
    lead: 'Depending on applicable law, visitors may have privacy rights concerning their personal information.',
    details: [
      { title: 'Possible rights', text: 'Rights may include access, correction, deletion, portability, withdrawal of consent, and opting out of certain targeted advertising or data disclosures.' },
      { title: 'How to make a request', text: 'Use the official privacy contact address: [Insert privacy contact email]. Include \u201cPrivacy Request\u201d in the subject. We may need to verify your identity and will follow applicable timelines.' },
      { title: 'Cookie settings', text: 'Visitors can also manage browser-based cookie settings and any on-site privacy preference controls.' },
    ],
  },
  {
    group: 'Your rights',
    title: 'U.S. State Privacy Rights',
    lead: 'Some state privacy laws give eligible residents additional rights.',
    details: [
      { title: 'Rights that may apply', text: 'Depending on the state and whether the law applies to our website, rights may include access, deletion, correction, portability, advertising opt-outs, and appeals.' },
      { title: 'California and other jurisdictions', text: 'Some cookie or targeted-advertising practices may require notice at collection and opt-out mechanisms. We will follow applicable law where its requirements apply; not every state law applies to every website.' },
    ],
  },
  {
    group: 'Your rights',
    title: 'International Visitors',
    lead: 'Our content primarily concerns U.S. assistance programs, but the site may be viewed internationally.',
    details: [
      { title: 'Cross-border processing', text: 'Technical or personal information may be processed where our hosting and service providers operate. Where required, we will provide additional notices, choices, or safeguards under applicable law.' },
    ],
  },
  {
    group: 'Your rights',
    title: 'Changes to This Privacy Policy',
    lead: 'We may update this policy as our site, vendors, tools, or legal obligations change.',
    details: [
      { title: 'Last updated', text: 'When we revise this policy, we will update the Last Updated date and provide any additional notice required by applicable law.' },
      { title: 'Review periodically', text: 'Visitors can return to this page to see the current description of our data practices.' },
    ],
  },
  {
    group: 'Your rights',
    title: 'Contact Us About Privacy',
    lead: 'Have a question about your privacy or information held by our website?',
    details: [
      { title: 'Contact details', text: 'Website: Free Benefits Insider \u00b7 Privacy email: [Insert actual privacy contact email] \u00b7 Contact page: /contact/.' },
      { title: 'Before submitting', text: 'Please do not include SSNs, benefit numbers, bank credentials, passwords, identity scans, or medical records in an ordinary inquiry.' },
    ],
  },
];

const pad2 = (n) => String(n).padStart(2, '0');

export default function PrivacyPolicy() {
  const rootRef = useRef(null);
  const chapterRefs = useRef([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeGroup, setActiveGroup] = useState('All');
  const [openMap, setOpenMap] = useState(() => ({ 0: true }));
  const [visibleIndices, setVisibleIndices] = useState(() =>
    CHAPTERS.map((_, i) => i)
  );
  const [textLarge, setTextLarge] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  // Reading progress
  useEffect(() => {
    const update = () => {
      const room =
        document.documentElement.scrollHeight - window.innerHeight;
      setReadingProgress(
        room > 0 ? Math.min(100, (window.scrollY / room) * 100) : 100
      );
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Filter logic — runs whenever search or group changes
  useEffect(() => {
    const term = searchTerm.trim().toLowerCase();
    const next = [];
    CHAPTERS.forEach((ch, i) => {
      if (activeGroup !== 'All' && ch.group !== activeGroup) return;
      if (term) {
        const el = chapterRefs.current[i];
        const text = el ? el.textContent.toLowerCase() : '';
        if (!text.includes(term)) return;
      }
      next.push(i);
    });
    setVisibleIndices(next);

    // Auto-open matches when searching
    if (term) {
      setOpenMap((prev) => {
        const copy = { ...prev };
        next.forEach((i) => {
          copy[i] = true;
        });
        return copy;
      });
    }
  }, [searchTerm, activeGroup]);

  // Deep-link support on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash;
    const match = /^#pp-section-(\d+)$/.exec(hash);
    if (match) {
      const idx = parseInt(match[1], 10) - 1;
      if (idx >= 0 && idx < CHAPTERS.length) {
        setOpenMap((prev) => ({ ...prev, [idx]: true }));
        setTimeout(() => {
          document.getElementById(`pp-section-${idx + 1}`)?.scrollIntoView();
        }, 60);
      }
    }
  }, []);

  const toggleChapter = (i) => {
    setOpenMap((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  const handleExpandAll = () => {
    const anyClosed = visibleIndices.some((i) => !openMap[i]);
    setOpenMap((prev) => {
      const copy = { ...prev };
      visibleIndices.forEach((i) => {
        copy[i] = anyClosed;
      });
      return copy;
    });
  };

  const handlePrint = () => {
    const allOpen = {};
    CHAPTERS.forEach((_, i) => {
      allOpen[i] = true;
    });
    setOpenMap(allOpen);
    setTimeout(() => window.print(), 100);
  };

  const allVisibleOpen =
    visibleIndices.length > 0 &&
    visibleIndices.every((i) => openMap[i]);
  const expandAllLabel = allVisibleOpen ? 'Collapse all' : 'Expand all';

  const pageClass = `pp-page${textLarge ? ' pp-type-large' : ''}`;

  return (
    <div className={pageClass} id="pp-top" ref={rootRef}>
      <div className="pp-reading-line" aria-hidden="true">
        <i style={{ width: `${readingProgress}%` }} />
      </div>

      {/* HERO */}
      <section className="pp-hero">
        <div className="pp-wrap pp-hero-in">
          <div>
            <div className="pp-eyebrow">LEGAL / PRIVACY &amp; TRANSPARENCY</div>
            <h1>
              Privacy,
              <br />
              <span>made clear.</span>
            </h1>
            <p>
              Understand how Free Benefits Insider may collect and use
              information, how third-party tools work, and the choices available
              to you.
            </p>
            <div className="pp-hero-tags">
              <span>Independent information website</span>
              <span>19 clear topics</span>
              <span>Updated Nov 26, 2026</span>
            </div>
            <div className="pp-hero-buttons">
              <a className="pp-btn pp-btn-primary" href="#pp-read-policy">
                Explore the policy ↗
              </a>
              <a className="pp-btn pp-btn-secondary" href="#pp-privacy-summary">
                Quick overview ↓
              </a>
            </div>
          </div>
          <div
            className="pp-visual"
            aria-label="Illustration of privacy protection and information choices"
          >
            <div className="pp-visual-grid" />
            <div className="pp-orbit">
              <div className="pp-core">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M50 8 82 20v27c0 24-16 39-32 46C34 86 18 71 18 47V20Z" />
                  <path d="m34 49 11 11 23-25" />
                </svg>
              </div>
            </div>
            <div className="pp-float-note pp-note1">
              <span>✓</span> Your choices matter
            </div>
            <div className="pp-float-note pp-note2">
              <span>◈</span> Clear disclosure
            </div>
            <div className="pp-float-note pp-note3">
              <span>↗</span> Know where data goes
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="pp-trust-strip">
        <div className="pp-wrap pp-trust-inner">
          <div className="pp-trust-item">
            <span className="pp-trust-icon">◇</span> Independent resource
          </div>
          <div className="pp-trust-item">
            <span className="pp-trust-icon">▤</span> Clear privacy explanations
          </div>
          <div className="pp-trust-item">
            <span className="pp-trust-icon">◎</span> Tools &amp; cookie information
          </div>
          <div className="pp-trust-item">
            <span className="pp-trust-icon">↗</span> Contact for privacy requests
          </div>
        </div>
      </div>

      {/* SUMMARY */}
      <section className="pp-section pp-section-soft" id="pp-privacy-summary">
        <div className="pp-wrap">
          <div className="pp-intro">
            <div className="pp-eyebrow">01 / THE SHORT VERSION</div>
            <h2>
              Understand the essentials <span className="pp-teal">at a glance.</span>
            </h2>
            <p>
              These quick summaries help you find what matters. The complete
              policy below gives the important details and limitations.
            </p>
          </div>
          <div className="pp-tiles">
            <div className="pp-tile">
              <div className="pp-tile-icon">▤</div>
              <b>Information you share</b>
              <p>
                Messages and optional submissions may include contact
                information you choose to provide. Please don&apos;t send
                sensitive benefit or identity records.
              </p>
            </div>
            <div className="pp-tile">
              <div className="pp-tile-icon">◉</div>
              <b>Cookies and other tools</b>
              <p>
                Analytics, advertising and site tools may use technical
                information depending on which services are enabled and your
                privacy settings.
              </p>
            </div>
            <div className="pp-tile">
              <div className="pp-tile-icon">↗</div>
              <b>Your choices and rights</b>
              <p>
                Depending on applicable law, you may have options to manage
                tracking or request access, correction or deletion of personal
                information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* READER */}
      <section className="pp-section" id="pp-read-policy">
        <div className="pp-wrap">
          <div className="pp-reader-head">
            <div className="pp-intro">
              <div className="pp-eyebrow">02 / EXPLORE THE DETAILS</div>
              <h2>
                Find an answer,{' '}
                <span className="pp-teal">not a wall of text.</span>
              </h2>
              <p>
                Browse a topic, search for a term, or expand just the sections
                you need. Nothing is hidden from the full policy—expand all
                whenever you want.
              </p>
            </div>
            <div className="pp-tools">
              <button
                type="button"
                className="pp-tool"
                onClick={handleExpandAll}
              >
                {expandAllLabel}
              </button>
              <button
                type="button"
                className="pp-tool"
                onClick={() => setTextLarge((prev) => !prev)}
                aria-pressed={textLarge}
              >
                {textLarge ? 'A− Normal text' : 'A+ Larger text'}
              </button>
              <button
                type="button"
                className="pp-tool"
                onClick={handlePrint}
              >
                Print policy
              </button>
            </div>
          </div>

          <div className="pp-reader-shell">
            <aside className="pp-reader-controls">
              <h3>Explore by topic</h3>
              <p>
                Select a subject to focus on the parts that matter to you.
              </p>
              <label className="pp-sr" htmlFor="pp-policy-search">
                Search privacy policy
              </label>
              <input
                className="pp-searchbox"
                id="pp-policy-search"
                type="search"
                placeholder="Search e.g. cookies, rights..."
                autoComplete="off"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="pp-filters">
                {FILTER_GROUPS.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    className={
                      'pp-filter' + (activeGroup === f.value ? ' pp-active' : '')
                    }
                    aria-pressed={activeGroup === f.value}
                    onClick={() => setActiveGroup(f.value)}
                  >
                    {f.label} <b>{f.count}</b>
                  </button>
                ))}
              </div>
              <div className="pp-mini-tip">
                <b>Last updated:</b> November 26, 2026
                <br />
                <br />
                Free Benefits Insider is not a government agency and does not
                process benefit applications.
              </div>
            </aside>

            <div className="pp-chapters">
              <div className="pp-results-count">
                Showing {visibleIndices.length} of {CHAPTERS.length} topics
              </div>

              {CHAPTERS.map((ch, i) => {
                const isOpen = !!openMap[i];
                const isVisible = visibleIndices.includes(i);
                return (
                  <article
                    key={i}
                    id={`pp-section-${i + 1}`}
                    className={
                      'pp-chapter' + (isOpen ? ' pp-chapter-open' : '')
                    }
                    hidden={!isVisible}
                    ref={(el) => {
                      chapterRefs.current[i] = el;
                    }}
                  >
                    <button
                      className="pp-chapter-head"
                      aria-expanded={isOpen}
                      aria-controls={`pp-chapter-body-${i}`}
                      onClick={() => toggleChapter(i)}
                    >
                      <span className="pp-chapter-num">{pad2(i + 1)}</span>
                      <span className="pp-chapter-title">
                        <small>{ch.group}</small>
                        <strong>{ch.title}</strong>
                      </span>
                      <span className="pp-chapter-arrow" aria-hidden="true">
                        +
                      </span>
                    </button>
                    <div
                      className="pp-chapter-body"
                      id={`pp-chapter-body-${i}`}
                      hidden={!isOpen}
                    >
                      <p className="pp-section-lead">{ch.lead}</p>
                      <div className="pp-detail-list">
                        {ch.details.map((d, di) => (
                          <div key={di} className="pp-detail">
                            <h3>{d.title}</h3>
                            <p>{d.text}</p>
                          </div>
                        ))}
                      </div>
                      <a className="pp-backtop" href="#pp-top">
                        Back to top ↑
                      </a>
                    </div>
                  </article>
                );
              })}

              {visibleIndices.length === 0 && (
                <div className="pp-empty">
                  No matching topics. Try a different search or category.
                </div>
              )}
            </div>
          </div>

          <div className="pp-end-panel">
            <div>
              <div className="pp-eyebrow">03 / HAVE A QUESTION?</div>
              <h2>Privacy questions deserve clear answers.</h2>
              <p>
                If you have concerns about our information practices or want to
                make a privacy request, contact our team. Replace the
                policy&apos;s contact placeholder with a monitored address
                before publishing.
              </p>
            </div>
            <a className="pp-btn pp-btn-dark" href="/contact/">
              Contact our team ↗
            </a>
          </div>
          <p className="pp-assistive">
            This page is an informational policy presentation. It is not a
            cookie-consent manager and does not change active tracking
            technologies.
          </p>
        </div>
      </section>
    </div>
  );
}