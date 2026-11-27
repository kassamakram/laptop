'use client';

import { useEffect, useRef, useState } from 'react';
import './disclaimer.css';

const MINI_CARDS = [
  { tag: '01 · Understand', title: 'Who we are', desc: 'Learn that Free Benefits Insider is an independent informational website.' },
  { tag: '02 · Clarify', title: 'What we do not do', desc: 'We do not approve applications, distribute benefits, or guarantee eligibility.' },
  { tag: '03 · Check', title: 'Use official sources', desc: 'Always confirm application details directly with the responsible agency or provider.' },
  { tag: '04 · Review', title: 'Third-party links', desc: 'External websites have their own content, privacy policies, and application rules.' },
];

const QUICK_CARDS = [
  { num: '01', title: 'Independent Website', desc: 'We are an independent informational resource, not a government website.' },
  { num: '02', title: 'No Direct Assistance', desc: 'We do not approve applications, provide benefits, or distribute devices or funds.' },
  { num: '03', title: 'Use Official Sources', desc: 'Always verify eligibility rules, deadlines, and application steps with the actual agency.' },
  { num: '04', title: 'Educational Guidance', desc: 'Our tools, checklists, and guides provide general information, not official decisions.' },
];

const TOC_ITEMS = [
  'Independent Website',
  'No Direct Assistance',
  'Eligibility Information',
  'Accuracy & Updates',
  'Third-Party Links',
  'Device Assistance',
  'Online Tools',
  'Advertising',
  'Affiliate Disclosure',
  'No Professional Advice',
  'Limitation of Liability',
  'Changes & Contact',
];

const SUMMARY_ITEMS = [
  { title: 'How we help', desc: 'We help visitors understand programs, prepare documents, and find official resources.' },
  { title: 'What we do not do', desc: 'We do not approve applications, distribute benefits, or guarantee program acceptance.' },
  { title: 'Best next step', desc: 'Use our guides as a starting point, then confirm everything on the official website.' },
];

const CHECK_ITEMS = [
  'Explain benefits in simple language',
  'Highlight common eligibility factors',
  'Share application guidance and document tips',
  'Link to official agencies and program websites',
];

const MINI_STATS = [
  { title: 'Eligibility changes', desc: 'Requirements may vary by program, household situation, and state.' },
  { title: 'Offers can change', desc: 'Funding, deadlines, and availability may be updated without notice.' },
  { title: 'External websites', desc: 'Third-party websites have their own privacy policies, terms, and application rules.' },
];

const TILES_SECTION_5 = [
  { title: 'Government & nonprofit resources', desc: 'Federal and state government websites, nonprofit organizations, educational institutions, and community assistance groups.' },
  { title: 'Private providers', desc: 'Wireless companies, technology providers, or other third-party services mentioned for informational purposes.' },
];

const FAQ_ITEMS = [
  { q: 'Is Free Benefits Insider a government website?', a: 'No. Free Benefits Insider is an independent informational website and is not operated by a government agency.' },
  { q: 'Can Free Benefits Insider approve my application?', a: 'No. We do not process, approve, or deny applications. Only the relevant agency or authorized program administrator can do that.' },
  { q: 'Do your calculators confirm eligibility?', a: 'No. Our tools provide informational estimates or educational guidance only. They are not official decisions.' },
  { q: 'Are third-party offers guaranteed?', a: 'No. Device offers, discounts, or service promotions vary by provider and may change. Always confirm details directly with the responsible organization.' },
];

const CONTACT_LINES = [
  { chip: 'About Us', text: 'Learn about Free Benefits Insider' },
  { chip: 'Find Benefits', text: 'Explore available benefit programs' },
  { chip: 'Benefits by State', text: 'Find benefits in your state' },
  { chip: 'Eligibility Tools', text: 'Explore our eligibility tools' },
  { chip: 'Apply for Benefits', text: 'Learn how to apply' },
];

export default function Disclaimer() {
  const pageRef = useRef(null);
  const [activeToc, setActiveToc] = useState('');
  const [faqOpen, setFaqOpen] = useState(() => FAQ_ITEMS.map(() => false));

  // Enable smooth scrolling for anchor links while mounted
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'smooth';
    return () => {
      root.style.scrollBehavior = prev;
    };
  }, []);

  // Reveal-on-scroll
  useEffect(() => {
    if (typeof window === 'undefined' || !pageRef.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('disc-reveal-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    pageRef.current.querySelectorAll('.disc-reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // TOC scroll-spy
  useEffect(() => {
    if (typeof window === 'undefined' || !pageRef.current) return;
    const handleScroll = () => {
      let current = '';
      pageRef.current.querySelectorAll('.disc-section-card[id]').forEach((el) => {
        if (el.getBoundingClientRect().top <= 140) {
          current = '#' + el.id;
        }
      });
      setActiveToc(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFaq = (index, isOpen) => {
    setFaqOpen((prev) => {
      const next = [...prev];
      next[index] = isOpen;
      return next;
    });
  };

  return (
    <div className="disc-page" ref={pageRef}>
      {/* HERO */}
      <div className="disc-hero-wrap">
        <section className="disc-hero disc-reveal">
          <div>
            <div className="disc-eyebrow">Disclaimer</div>
            <h1>
              Important website <span className="disc-accent">information</span>, clearly explained.
            </h1>
            <p>
              Welcome to Free Benefits Insider. The information on this website is
              provided for general educational and informational purposes. Please
              read this disclaimer before using our website or relying on any
              information published here.
            </p>
            <div className="disc-hero-actions">
              <a className="disc-btn disc-btn-primary" href="#main-disclaimer">
                Read the disclaimer
              </a>
              <a className="disc-btn disc-btn-secondary" href="#contact">
                Contact our team
              </a>
            </div>
            <div className="disc-hero-notes">
              <span>
                <i className="disc-dot" /> Independent website
              </span>
              <span>
                <i className="disc-dot" /> Not a government agency
              </span>
              <span>
                <i className="disc-dot" /> Educational guidance only
              </span>
            </div>
          </div>

          <div className="disc-hero-panel">
            <div className="disc-glass-card">
              <div className="disc-glass-head">
                <strong>How to use this page</strong>
                <div className="disc-pills">
                  <span className="disc-pill">Simple</span>
                  <span className="disc-pill">Readable</span>
                </div>
              </div>
              <div className="disc-panel-grid">
                {MINI_CARDS.map((card) => (
                  <div key={card.tag} className="disc-mini-card">
                    <div className="disc-mini-tag">{card.tag}</div>
                    <h4>{card.title}</h4>
                    <p>{card.desc}</p>
                  </div>
                ))}
              </div>
              <div className="disc-notice-strip">
                <div className="disc-notice-icon">!</div>
                <div>
                  <strong>Last Updated: November 26, 2026</strong>
                  <p>
                    This page is designed to help visitors quickly understand our
                    role, limits, and important website disclosures.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* QUICK STRIP */}
      <div className="disc-quick-strip">
        <div className="disc-quick-grid disc-reveal">
          {QUICK_CARDS.map((card) => (
            <div key={card.num} className="disc-quick-card">
              <div className="disc-quick-num">{card.num}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN PAGE GRID */}
      <main className="disc-page-grid" id="main-disclaimer">
        <aside className="disc-sidebar">
          <section className="disc-panel disc-toc disc-reveal">
            <div className="disc-panel-body">
              <h3>On this page</h3>
              <div className="disc-toc-list">
                {TOC_ITEMS.map((item, i) => (
                  <a
                    key={item}
                    href={`#section-${i + 1}`}
                    className={
                      activeToc === `#section-${i + 1}` ? 'disc-active' : undefined
                    }
                  >
                    <span className="disc-toc-index">{i + 1}</span>
                    <span>{item}</span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="disc-panel disc-summary disc-reveal">
            <div className="disc-panel-body">
              <h3>Quick summary</h3>
              <div className="disc-badge-row">
                {SUMMARY_ITEMS.map((item) => (
                  <div key={item.title} className="disc-summary-item">
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </aside>

        <div className="disc-content">
          {/* Message card */}
          <section className="disc-message-card disc-reveal">
            <small>Important notice</small>
            <h2>Free Benefits Insider is an independent information website.</h2>
            <p>
              We publish educational content about benefits, assistance programs,
              application steps, and related resources. We are not affiliated with,
              endorsed by, or operated by the U.S. government or any federal,
              state, or local agency.
            </p>
          </section>

          {/* Info band */}
          <section className="disc-info-band disc-reveal">
            <div className="disc-info-left">
              <div className="disc-section-label">How we help</div>
              <h3>We simplify complex information.</h3>
              <p>
                Our content is designed to help visitors understand assistance
                options and find the next best official resource.
              </p>
              <div className="disc-check-list">
                {CHECK_ITEMS.map((item) => (
                  <div key={item}>
                    <span className="disc-check-icon">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="disc-info-right">
              <div className="disc-section-label">What to remember</div>
              <h3>Use this site as a starting point.</h3>
              <p>
                Only the responsible government agency, nonprofit organization,
                school, or provider can make official decisions.
              </p>
              <div className="disc-stack">
                {MINI_STATS.map((stat) => (
                  <div key={stat.title} className="disc-mini-stat">
                    <strong>{stat.title}</strong>
                    <span>{stat.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 1 */}
          <section className="disc-section-card disc-reveal" id="section-1">
            <h2>1. Independent Website – Not a Government Website</h2>
            <h3>Free Benefits Insider Is an Independent Information Resource</h3>
            <p>
              Free Benefits Insider is an independent informational website. We
              are not affiliated with, endorsed by, or operated by the U.S.
              government, any federal agency, state government, or government
              department.
            </p>
            <p>We do not represent agencies such as:</p>
            <ul>
              <li>Social Security Administration (SSA)</li>
              <li>Centers for Medicare &amp; Medicaid Services (CMS)</li>
              <li>U.S. Department of Agriculture (USDA)</li>
              <li>Department of Housing and Urban Development (HUD)</li>
              <li>Federal Communications Commission (FCC)</li>
              <li>State or local benefit agencies</li>
            </ul>
            <div className="disc-callout disc-callout-info">
              <div className="disc-icon-box">i</div>
              <div>
                <strong>Important clarification</strong>
                <p>
                  Government program names, logos, and trademarks belong to their
                  respective owners.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="disc-section-card disc-reveal" id="section-2">
            <h2>2. No Government Benefits or Direct Assistance</h2>
            <h3>We Do Not Approve or Distribute Benefits</h3>
            <p>Free Benefits Insider does not:</p>
            <ul>
              <li>Approve or deny government benefit applications.</li>
              <li>
                Provide SNAP, EBT, Medicaid, SSI, SSDI, or other government
                benefits.
              </li>
              <li>
                Distribute free laptops, iPads, phones, or financial assistance.
              </li>
              <li>Process government applications on behalf of visitors.</li>
              <li>
                Guarantee acceptance into any government or nonprofit program.
              </li>
            </ul>
            <p>
              Our purpose is to help visitors understand available programs,
              review common requirements, prepare for applications, and locate
              official resources.
            </p>
          </section>

          {/* Section 3 */}
          <section className="disc-section-card disc-reveal" id="section-3">
            <h2>3. Eligibility Information Is Not an Official Decision</h2>
            <h3>Program Eligibility Depends on Your Circumstances</h3>
            <p>
              We publish educational information about eligibility requirements
              for programs such as SNAP, Medicaid, WIC, SSI, SSDI, Section 8,
              LIHEAP, and other assistance resources.
            </p>
            <p>However:</p>
            <ul>
              <li>Eligibility rules may change.</li>
              <li>Requirements can vary by state and program.</li>
              <li>
                Household income, size, residency, age, and other circumstances
                may affect eligibility.
              </li>
              <li>
                Only the relevant government agency or authorized program
                administrator can make an official eligibility decision.
              </li>
            </ul>
            <div className="disc-callout disc-callout-warn">
              <div className="disc-icon-box">!</div>
              <div>
                <strong>Guidance only</strong>
                <p>
                  Our eligibility guides, calculators, and checklists provide
                  general guidance only. They do not guarantee that you qualify
                  for a program.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="disc-section-card disc-reveal" id="section-4">
            <h2>4. Accuracy and Updates</h2>
            <h3>We Work to Keep Information Accurate and Updated</h3>
            <p>
              Our team makes reasonable efforts to research information using
              official government websites, agency publications, and other
              reliable sources. However, we cannot guarantee that every page is
              always complete, current, or free from errors.
            </p>
            <p>
              Program requirements, funding, application deadlines, availability,
              and contact details may change without notice.
            </p>
            <h3>What visitors should do</h3>
            <ol>
              <li>Review the latest information on our website.</li>
              <li>Visit the official government or program website.</li>
              <li>Confirm current eligibility and document requirements.</li>
              <li>
                Contact the relevant agency if you have questions about your
                situation.
              </li>
            </ol>
          </section>

          {/* Section 5 */}
          <section className="disc-section-card disc-reveal" id="section-5">
            <h2>5. Third-Party Websites and External Links</h2>
            <h3>Links to Other Websites</h3>
            <p>Our website may include links to third-party websites, including:</p>
            <div className="disc-grid-2">
              {TILES_SECTION_5.map((tile) => (
                <div key={tile.title} className="disc-tile">
                  <div className="disc-tile-icon">↗</div>
                  <h4>{tile.title}</h4>
                  <p>{tile.desc}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 16 }}>
              These links are provided to help visitors find additional
              information and resources. Free Benefits Insider does not control
              third-party websites, their content, privacy policies, application
              processes, or services.
            </p>
            <p>
              Always review the terms and privacy policies of third-party
              websites before sharing personal information.
            </p>
          </section>

          {/* Section 6 */}
          <section className="disc-section-card disc-reveal" id="section-6">
            <h2>6. Free Laptop, iPad, and Phone Program Disclaimer</h2>
            <h3>Device Assistance Is Not Guaranteed</h3>
            <p>
              Free Benefits Insider may publish information about opportunities to
              obtain free or low-cost laptops, iPads, tablets, smartphones, and
              internet services.
            </p>
            <p>These opportunities may come from:</p>
            <ul>
              <li>Government-funded initiatives</li>
              <li>Nonprofit organizations</li>
              <li>Schools and educational institutions</li>
              <li>Libraries and community programs</li>
              <li>Private companies and wireless providers</li>
            </ul>
            <div className="disc-callout disc-callout-info">
              <div className="disc-icon-box">i</div>
              <div>
                <strong>Please verify the offer</strong>
                <p>
                  Not every opportunity is a government program. Availability,
                  eligibility, device models, costs, and application requirements
                  vary by provider.
                </p>
              </div>
            </div>
            <p>
              We do not own, distribute, or guarantee any devices listed on our
              website. Visitors should verify offers directly with the
              organization or provider before applying.
            </p>
          </section>

          {/* Section 7 */}
          <section className="disc-section-card disc-reveal" id="section-7">
            <h2>7. Calculators, Eligibility Checkers, and Online Tools</h2>
            <h3>Our Tools Provide Estimates, Not Official Decisions</h3>
            <p>Free Benefits Insider may provide informational tools, including:</p>
            <ul>
              <li>SNAP and EBT calculators</li>
              <li>Medicaid eligibility guides and checkers</li>
              <li>SSI and SSDI estimation tools</li>
              <li>WIC and LIHEAP guidance tools</li>
              <li>State benefit finders</li>
              <li>Document preparation checklists</li>
            </ul>
            <p>
              These tools are designed to help visitors understand general
              program information. Their results are estimates or educational
              guidance, not official eligibility determinations, benefit
              approvals, or financial advice.
            </p>
            <div className="disc-callout disc-callout-warn">
              <div className="disc-icon-box">!</div>
              <div>
                <strong>Official decisions come from the agency</strong>
                <p>
                  For an official decision, contact the relevant agency. Our
                  tools are informational only.
                </p>
              </div>
            </div>
          </section>

          {/* Section 8 */}
          <section className="disc-section-card disc-reveal" id="section-8">
            <h2>8. Advertising Disclaimer</h2>
            <h3>Advertisements on Our Website</h3>
            <p>
              Free Benefits Insider may display advertisements from third-party
              advertising networks, including Google AdSense.
            </p>
            <p>
              Advertisements may be selected based on factors such as website
              content, user interests, or advertising settings. We do not
              necessarily endorse every product, service, or company displayed in
              advertisements.
            </p>
            <p>
              Visitors should independently evaluate advertised products and
              services before making decisions.
            </p>
          </section>

          {/* Section 9 */}
          <section className="disc-section-card disc-reveal" id="section-9">
            <h2>9. Affiliate Disclosure</h2>
            <h3>Some Links May Be Affiliate Links</h3>
            <p>
              Some pages on Free Benefits Insider may contain affiliate links.
              This means we may receive a commission if a visitor clicks an
              affiliate link and makes a qualifying purchase or completes another
              eligible action. This may happen at no additional cost to the
              visitor.
            </p>
            <p>
              Affiliate relationships do not guarantee that a product, provider,
              or service is suitable for every visitor. We aim to provide useful
              information and make any relevant commercial relationships clear.
            </p>
            <div className="disc-callout disc-callout-info">
              <div className="disc-icon-box">i</div>
              <div>
                <strong>Publish only if applicable</strong>
                <p>
                  Only publish this section if the website actually uses
                  affiliate links.
                </p>
              </div>
            </div>
          </section>

          {/* Section 10 */}
          <section className="disc-section-card disc-reveal" id="section-10">
            <h2>10. No Professional Advice</h2>
            <h3>Information Is Not Legal, Financial, Medical, or Tax Advice</h3>
            <p>
              The information on Free Benefits Insider is not a substitute for
              professional advice.
            </p>
            <p>Our content should not be treated as:</p>
            <ul>
              <li>Legal advice</li>
              <li>Financial or tax advice</li>
              <li>Medical advice</li>
              <li>Professional benefits counseling</li>
              <li>An official government determination</li>
            </ul>
            <p>
              For advice about your individual circumstances, consult a qualified
              professional or the relevant government agency.
            </p>
          </section>

          {/* Section 11 */}
          <section className="disc-section-card disc-reveal" id="section-11">
            <h2>11. Limitation of Liability</h2>
            <h3>Your Use of This Website</h3>
            <p>
              You use Free Benefits Insider and rely on its information at your
              own discretion. To the extent permitted by applicable law, Free
              Benefits Insider and its owners, contributors, and operators are
              not liable for losses or damages resulting from reliance on website
              information, errors or omissions, changes to third-party programs,
              external website content, or decisions made using our informational
              tools.
            </p>
            <p>
              Nothing in this disclaimer excludes liability where applicable law
              does not permit such exclusion.
            </p>
          </section>

          {/* Section 12 */}
          <section className="disc-section-card disc-reveal" id="section-12">
            <h2>12. Changes to This Disclaimer and Contact Information</h2>
            <h3>Updates to Our Disclaimer</h3>
            <p>
              We may update this disclaimer when our website, services, or
              applicable requirements change. Any updates will be published on
              this page with a revised &ldquo;Last Updated&rdquo; date.
            </p>
            <p>We encourage visitors to review this page periodically.</p>
            <h3>Questions About This Disclaimer?</h3>
            <p>
              If you have questions about this disclaimer, notice outdated
              information, or want to report an error, please contact our team.
            </p>
          </section>

          {/* FAQ */}
          <section className="disc-section-card disc-reveal">
            <h2>Frequently Asked Questions</h2>
            <div className="disc-faq">
              {FAQ_ITEMS.map((faq, i) => (
                <details
                  key={faq.q}
                  className="disc-faq-item"
                  onToggle={(e) => toggleFaq(i, e.currentTarget.open)}
                >
                  <summary>
                    <span>{faq.q}</span>
                    <span className="disc-plus" aria-hidden="true">
                      {faqOpen[i] ? '–' : '+'}
                    </span>
                  </summary>
                  <div className="disc-answer">{faq.a}</div>
                </details>
              ))}
            </div>
          </section>

          {/* CTA banner */}
          <section className="disc-cta-banner disc-reveal" id="contact">
            <div>
              <div className="disc-section-label">Need more clarity?</div>
              <h3>Have a question about this disclaimer?</h3>
              <p>
                If you notice outdated information or want to report an error,
                contact our team. You can also review our related policy pages for
                more information.
              </p>
              <div className="disc-cta-actions">
                <a className="disc-btn disc-btn-primary" href="/contact-us/">
                  Contact Us
                </a>
                <a className="disc-btn disc-btn-secondary" href="/privacy-policy/">
                  Privacy Policy
                </a>
                <a
                  className="disc-btn disc-btn-secondary"
                  href="/terms-and-conditions/"
                >
                  Terms &amp; Conditions
                </a>
              </div>
            </div>
            <div className="disc-contact-card">
              <h4>Related resources</h4>
              <p>Useful pages visitors often view alongside this disclaimer.</p>
              <div className="disc-contact-lines">
                {CONTACT_LINES.map((line) => (
                  <span key={line.chip}>
                    <span className="disc-chip">{line.chip}</span> {line.text}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}