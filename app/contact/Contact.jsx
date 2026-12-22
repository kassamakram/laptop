'use client';

import { useEffect, useRef, useState } from 'react';
import './contact.css';

/* ===== Static Data ===== */
const CONTACT_TILES = [
  { category: 'General Question', icon: '?', title: 'General Questions', desc: 'Have a question about our website, guides, or published information?', link: 'Ask a question →' },
  { category: 'Report Incorrect Information', icon: '⌁', title: 'Report Incorrect Information', desc: 'Found outdated program details, broken links, or incorrect information?', link: 'Report an issue →' },
  { category: 'Suggest a Resource', icon: '✧', title: 'Suggest a Resource', desc: 'Know a nonprofit, school, library, or organization offering tablet assistance?', link: 'Share a resource →' },
  { category: 'Feedback & Suggestions', icon: '♡', title: 'Feedback & Suggestions', desc: 'Have an idea that could make our website more helpful?', link: 'Share feedback →' },
];

const FAQS = [
  ['How long does it take to receive a response?', 'We review incoming messages and respond when appropriate. Response time depends on the number and type of inquiries. A 2–3 business-day target should only be shown if the team can meet it.'],
  ['Can you help me get a free government iPad?', 'We help you find and understand information about tablet assistance. We do not distribute iPads or approve applications.'],
  ['Can you check my application status?', 'No. Applications are managed by the responsible organization or provider. Please contact that organization directly for updates.'],
  ['Can I suggest a nonprofit organization?', 'Yes. Share its name, official website, location, and relevant program details through the contact form.'],
  ['What should I do if I find incorrect information?', 'Send us the article link and explain what needs to be corrected. An official supporting source is helpful but optional.'],
  ['Do I need to share personal documents?', 'No. Never send Social Security numbers, passwords, benefit account details or sensitive identity documents through our contact form.'],
];

const CATEGORY_OPTIONS = [
  'General Question',
  'Report Incorrect Information',
  'Suggest a Resource',
  'Feedback & Suggestions',
];

const REPORT_BULLETS = [
  'A program is no longer accepting applications',
  'An organization changed its eligibility rules',
  'A website or official application link is broken',
  'A device or offer is no longer available',
  'Published costs or conditions are incorrect',
];

/* ===== Component ===== */
export default function Contact() {
  const [category, setCategory] = useState('General Question');
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    subject: '',
    sourceUrl: '',
    programName: '',
    serviceArea: '',
    message: '',
    privacyAgree: false,
  });
  const [copyStatus, setCopyStatus] = useState('');
  const [copyVisible, setCopyVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const subjectRef = useRef(null);
  const formRef = useRef(null);

  /* Sync URL query params on mount */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const qs = new URLSearchParams(window.location.search);
    const type = qs.get('type');
    if (type) {
      const found = CATEGORY_OPTIONS.find(
        (c) => c.toLowerCase() === type.toLowerCase()
      );
      if (found) setCategory(found);
    }
    const guide = qs.get('guide');
    if (guide) {
      setFormValues((prev) => ({ ...prev, sourceUrl: guide }));
    }
  }, []);

  /* Picking a category + scroll + focus */
  const pickCategory = (value) => {
    setCategory(value);
    if (typeof window === 'undefined') return;
    const formEl = document.getElementById('contact-form');
    if (formEl) {
      formEl.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
    }
    setTimeout(() => subjectRef.current?.focus({ preventScroll: true }), 350);
  };

  /* Field change */
  const setField = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  /* Form submit */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const clean = (key) => String(formValues[key] || '').trim();
    const message = [
      'Free Government iPad Insider — Contact Inquiry',
      'Name: ' + clean('name'),
      'Email: ' + clean('email'),
      'Category: ' + category,
      'Subject: ' + clean('subject'),
      clean('sourceUrl') ? 'Related URL: ' + clean('sourceUrl') : '',
      clean('programName') ? 'Program: ' + clean('programName') : '',
      clean('serviceArea') ? 'Service area: ' + clean('serviceArea') : '',
      'Message:',
      clean('message'),
    ]
      .filter(Boolean)
      .join('\n');

    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(message);
      setCopyStatus(
        'Message copied. You can paste it into an email to the official contact address once it is published. This demo has not sent your message.'
      );
    } catch {
      const blob = new Blob([message], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ipad-insider-contact-message.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setCopyStatus(
        'Your message was saved as a text file. This demonstration has not submitted or sent it.'
      );
    }
    setCopyVisible(true);
  };

  const showSourceField =
    category === 'Report Incorrect Information' || category === 'Suggest a Resource';
  const showProgramField = category === 'Suggest a Resource';

  return (
    <div className="cti-page">
      <main>
        {/* ===== Hero ===== */}
        <section className="cti-hero">
          <div className="cti-container cti-hero-layout">
            <div>
              <div className="cti-eyebrow">Contact Free Government iPad Insider</div>
              <h1 className="cti-headline">
                Have a question?
                <br />
                <em>We&apos;d love to hear from you.</em>
              </h1>
              <p className="cti-lead">
                Looking for information about iPad assistance, nonprofit
                resources, education programs, or affordable tablet options?
              </p>
              <p className="cti-muted">
                Have you found outdated information or know about an organization
                that may help people access tablets? We&apos;re here to listen.
                Send us a message, and our team will review your inquiry.
              </p>
              <div className="cti-actions">
                <a href="#contact-form" className="cti-btn">
                  Send Us a Message <span className="cti-arrow">↗</span>
                </a>
                <a href="/find-government-benefits/" className="cti-btn cti-btn-outline">
                  Explore Benefits <span className="cti-arrow">→</span>
                </a>
              </div>
              <div className="cti-disclosure">
                <span className="cti-info">i</span>
                <span>
                  Free Government iPad Insider is an independent informational
                  website. We do not distribute iPads, approve applications, or
                  process government assistance requests.
                </span>
              </div>
            </div>
            <div
              className="cti-hero-graphic"
              aria-label="Illustration of our contact center with message categories"
              role="img"
            >
              <div className="cti-orbit"></div>
              <div className="cti-device">
                <div className="cti-devicebar">
                  <span></span>
                  <span></span>
                  <span></span>
                  <strong>CONTACT CENTER</strong>
                </div>
                <h3>How can we help?</h3>
                <p>Choose a topic. Share your question. Find clear guidance.</p>
                <div className="cti-message-row">
                  <span className="cti-bubble-icon">✉</span>
                  <div>
                    <b>Send a question</b>
                    <small>Website guides and information</small>
                  </div>
                </div>
                <div className="cti-message-row">
                  <span className="cti-bubble-icon">✓</span>
                  <div>
                    <b>Suggest a program</b>
                    <small>Nonprofits, schools and libraries</small>
                  </div>
                </div>
                <div className="cti-message-row">
                  <span className="cti-bubble-icon">↗</span>
                  <div>
                    <b>Report an update</b>
                    <small>Help keep resources accurate</small>
                  </div>
                </div>
              </div>
              <div className="cti-graphic-tag"><i>✓</i> Clear guidance</div>
              <div className="cti-graphic-tag"><i>✉</i> Your questions matter</div>
              <div className="cti-graphic-tag"><i>✦</i> Independent information</div>
            </div>
          </div>
        </section>

        {/* ===== Contact Options ===== */}
        <section className="cti-section" id="contact-options">
          <div className="cti-container">
            <div className="cti-sec-head">
              <div className="cti-eyebrow">01 / How can we help?</div>
              <h2>
                What would you like to <em>contact us about?</em>
              </h2>
              <p className="cti-muted">
                Select a topic below. We&apos;ll help you get started with the
                right message form.
              </p>
            </div>
            <div className="cti-contact-grid">
              {CONTACT_TILES.map((tile) => (
                <button
                  key={tile.category}
                  type="button"
                  className="cti-contact-choice"
                  aria-pressed={category === tile.category}
                  onClick={() => pickCategory(tile.category)}
                >
                  <span className="cti-tile-icon">{tile.icon}</span>
                  <h3>{tile.title}</h3>
                  <p>{tile.desc}</p>
                  <span className="cti-tile-link">{tile.link}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Contact Form ===== */}
        <section className="cti-section cti-form-section" id="contact-form">
          <div className="cti-container cti-form-layout">
            <div className="cti-form-side">
              <div className="cti-eyebrow">02 / Contact form</div>
              <h2>
                Tell us how <em>we can help.</em>
              </h2>
              <p className="cti-muted">
                Complete the form and provide a few details about your question or
                suggestion. Our team will review your message and respond when
                appropriate.
              </p>
              <div className="cti-aside-note">
                <span className="cti-bubble-icon">ⓘ</span>
                <div>
                  <strong>Your privacy matters.</strong> Do not send Social
                  Security numbers, benefit account details, passwords, or
                  identity documents.
                </div>
              </div>
              <p className="cti-small cti-muted">
                This is a demonstration form. It prepares a message you can copy;
                it does not send information to our team until connected to a
                secure website form service.
              </p>
            </div>

            <div className="cti-form-card">
              <div className="cti-form-head">
                <strong>Send Us a Message</strong>
                <span className="cti-pill">Simple &amp; easy to complete</span>
              </div>
              <form ref={formRef} onSubmit={handleSubmit}>
                <div className="cti-fields">
                  <div className="cti-field">
                    <label htmlFor="cti-fullName">Full Name *</label>
                    <input
                      id="cti-fullName"
                      name="name"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      required
                      maxLength={120}
                      value={formValues.name}
                      onChange={(e) => setField('name', e.target.value)}
                    />
                  </div>
                  <div className="cti-field">
                    <label htmlFor="cti-email">Email Address *</label>
                    <input
                      id="cti-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      maxLength={180}
                      value={formValues.email}
                      onChange={(e) => setField('email', e.target.value)}
                    />
                  </div>
                  <div className="cti-field cti-full">
                    <label htmlFor="cti-category">What is your message about? *</label>
                    <select
                      id="cti-category"
                      name="category"
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      {CATEGORY_OPTIONS.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="cti-field cti-full">
                    <label htmlFor="cti-subject">Subject *</label>
                    <input
                      id="cti-subject"
                      name="subject"
                      ref={subjectRef}
                      placeholder="Write a short subject"
                      required
                      maxLength={160}
                      value={formValues.subject}
                      onChange={(e) => setField('subject', e.target.value)}
                    />
                  </div>
                  {showSourceField && (
                    <div className="cti-field cti-full">
                      <label htmlFor="cti-sourceUrl">
                        Article or Website URL (optional)
                      </label>
                      <input
                        id="cti-sourceUrl"
                        type="url"
                        name="sourceUrl"
                        placeholder="https://example.com/article"
                        value={formValues.sourceUrl}
                        onChange={(e) => setField('sourceUrl', e.target.value)}
                      />
                    </div>
                  )}
                  {showProgramField && (
                    <div className="cti-field cti-full">
                      <label htmlFor="cti-programName">
                        Organization or Program Name (optional)
                      </label>
                      <input
                        id="cti-programName"
                        name="programName"
                        placeholder="Name of the program or organization"
                        value={formValues.programName}
                        onChange={(e) => setField('programName', e.target.value)}
                      />
                      <label htmlFor="cti-serviceArea">
                        State or Service Area (optional)
                      </label>
                      <input
                        id="cti-serviceArea"
                        name="serviceArea"
                        placeholder="For example, California or nationwide"
                        value={formValues.serviceArea}
                        onChange={(e) => setField('serviceArea', e.target.value)}
                      />
                    </div>
                  )}
                  <div className="cti-field cti-full">
                    <label htmlFor="cti-message">Your Message *</label>
                    <textarea
                      id="cti-message"
                      name="message"
                      placeholder="Tell us what you would like to ask, report, or suggest..."
                      required
                      maxLength={5000}
                      value={formValues.message}
                      onChange={(e) => setField('message', e.target.value)}
                    />
                    <div className="cti-helper">
                      Please share useful details, but no sensitive records.
                    </div>
                  </div>
                </div>

                <label className="cti-privacy-check">
                  <input
                    type="checkbox"
                    id="cti-privacyAgree"
                    required
                    checked={formValues.privacyAgree}
                    onChange={(e) => setField('privacyAgree', e.target.checked)}
                  />
                  <span>
                    I have read the{' '}
                    <a href="/privacy-policy/" target="_blank" rel="noopener">
                      Privacy Policy
                    </a>{' '}
                    and understand how my information may be used to respond to
                    this inquiry.
                  </span>
                </label>

                <div className="cti-form-actions">
                  <button className="cti-btn" type="submit">
                    Copy Message to Send <span className="cti-arrow">→</span>
                  </button>
                  <span className="cti-helper">
                    No application or government benefit details needed.
                  </span>
                </div>
                <div
                  className={`cti-alert${copyVisible ? ' cti-visible' : ''}`}
                  role="status"
                  aria-live="polite"
                >
                  {copyStatus}
                </div>
                <p className="cti-form-notice">
                  To receive actual submissions, connect this form to your
                  WordPress form backend or email service before publishing.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* ===== Suggest Program ===== */}
        <section className="cti-section" id="suggest-program">
          <div className="cti-container cti-feature-split">
            <div>
              <div className="cti-eyebrow">03 / Suggest a resource</div>
              <h2>
                Know about a program <em>we should cover?</em>
              </h2>
              <p className="cti-muted">
                We welcome suggestions about organizations and resources that may
                help people access tablets. Tell us about a nonprofit, school,
                library or community provider.
              </p>
              <div className="cti-feature-list">
                <div className="cti-line">
                  <span className="cti-tick">✓</span>Organization or program name
                </div>
                <div className="cti-line">
                  <span className="cti-tick">✓</span>Official website and state or
                  service area
                </div>
                <div className="cti-line">
                  <span className="cti-tick">✓</span>Type of assistance and any
                  supporting source links
                </div>
              </div>
              <div className="cti-actions">
                <button
                  className="cti-btn"
                  type="button"
                  onClick={() => pickCategory('Suggest a Resource')}
                >
                  Suggest a Program <span className="cti-arrow">↗</span>
                </button>
              </div>
            </div>
            <div className="cti-showcase">
              <div className="cti-ornament">Community resources</div>
              <div className="cti-showcase-inner">
                <div className="cti-eyebrow">Resource suggestion</div>
                <h3>Help other readers discover useful support</h3>
                <div className="cti-sample-field">
                  <b>ORGANIZATION NAME</b>Nonprofit, school or library
                </div>
                <div className="cti-sample-field">
                  <b>AREA SERVED</b>State, city or community
                </div>
                <div className="cti-sample-field">
                  <b>ASSISTANCE TYPE</b>Donation, lending, education or affordable
                  purchase
                </div>
                <div className="cti-sample-field">
                  <b>OFFICIAL LINK</b>Source to help us review the information
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Report Issue ===== */}
        <section className="cti-section cti-issue-band" id="report-issue">
          <div className="cti-container cti-issue-layout">
            <div className="cti-checklist">
              <div className="cti-eyebrow">Useful reports</div>
              <h3>What should you report?</h3>
              {REPORT_BULLETS.map((item) => (
                <div className="cti-line" key={item}>
                  <span>✓</span>
                  {item}
                </div>
              ))}
            </div>
            <div>
              <div className="cti-eyebrow">04 / Keep information accurate</div>
              <h2>
                Help us keep our <em>information accurate.</em>
              </h2>
              <p className="cti-muted">
                Program requirements, device availability and application
                procedures can change. If you notice something that needs
                attention, please tell us.
              </p>
              <p className="cti-muted">
                Include the article URL if possible so we can locate and review
                the information quickly.
              </p>
              <div className="cti-actions">
                <button
                  className="cti-btn"
                  type="button"
                  onClick={() => pickCategory('Report Incorrect Information')}
                >
                  Report an Issue <span className="cti-arrow">↗</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Email Us ===== */}
        <section className="cti-section" id="email-us">
          <div className="cti-container">
            <div className="cti-sec-head">
              <div className="cti-eyebrow">05 / Email &amp; inquiries</div>
              <h2>
                Other ways to <em>reach our team.</em>
              </h2>
              <p className="cti-muted">
                Prefer email? Use the official contact address below once it has
                been added by the website owner.
              </p>
            </div>
            <div className="cti-email-layout">
              <div className="cti-email-card">
                <span className="cti-tile-icon" style={{ margin: 0 }}>
                  ✉
                </span>
                <div>
                  <h3>Email Us</h3>
                  <p className="cti-muted cti-small">
                    General questions, corrections and resource suggestions.
                  </p>
                  <span className="cti-email-placeholder">
                    [Insert your verified contact email]
                  </span>
                </div>
              </div>
              <div className="cti-email-card">
                <span className="cti-tile-icon" style={{ margin: 0 }}>
                  ◷
                </span>
                <div>
                  <h3>Response Time</h3>
                  <p className="cti-muted cti-small">
                    Messages are reviewed as capacity allows. Publish a 2–3
                    business-day target only if your team can consistently meet
                    it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Important Info ===== */}
        <section className="cti-section cti-alt" id="important">
          <div className="cti-container">
            <div className="cti-sec-head">
              <div className="cti-eyebrow">06 / Important information</div>
              <h2>
                A few things <em>to know.</em>
              </h2>
              <p className="cti-muted">
                We&apos;re an independent information resource. Here&apos;s what
                our team can and cannot do.
              </p>
            </div>
            <div className="cti-support-columns">
              <div className="cti-support-col">
                <h3>✓ We can help with</h3>
                <ul>
                  <li>Understanding information published on our website</li>
                  <li>Finding relevant resource guides</li>
                  <li>Reporting inaccurate information</li>
                  <li>Suggesting organizations and programs</li>
                </ul>
              </div>
              <div className="cti-support-col cti-negative">
                <h3>— We cannot</h3>
                <ul>
                  <li>Approve government iPad applications</li>
                  <li>Guarantee free devices</li>
                  <li>Check individual application status</li>
                  <li>Access government benefit accounts</li>
                  <li>Decide for nonprofits or providers</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="cti-section" id="faq">
          <div className="cti-container cti-faq-layout">
            <div>
              <div className="cti-eyebrow">07 / Common questions</div>
              <h2>
                Questions, <em>answered.</em>
              </h2>
              <p className="cti-muted">A few helpful answers before you contact us.</p>
            </div>
            <div>
              {FAQS.map(([q, a], i) => (
                <div key={i} className={`cti-faq${openFaq === i ? ' cti-open' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    {q}
                    <span>+</span>
                  </button>
                  <div className="cti-answer">{a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Final CTA ===== */}
        <section className="cti-final-cta">
          <div className="cti-container cti-cta-layout">
            <div>
              <div className="cti-eyebrow">08 / Stay connected</div>
              <h2>
                We&apos;re here to make finding <em>tablet resources easier.</em>
              </h2>
              <p className="cti-muted">
                Whether you have a question, want to suggest a resource, or
                noticed something that needs updating, your feedback helps us
                improve.
              </p>
            </div>
            <a href="#contact-form" className="cti-btn">
              Get in Touch <span className="cti-arrow">↗</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}