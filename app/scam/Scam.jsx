'use client';

import { useEffect, useRef, useState } from 'react';
import './scam.css';

const SIGNALS = [
  { num: '01', title: 'Guaranteed Approval', desc: 'Claims like “Everyone qualifies” or “Instant approval” without checking eligibility are major warning signs.' },
  { num: '02', title: 'Pay First Then Benefits', desc: 'Requests for gift cards, cryptocurrency, wire transfers or upfront payments to release government benefits are a serious red flag.' },
  { num: '03', title: 'Creating Panic For A Quick Decision', desc: 'Messages threatening benefit cancellation, legal trouble or arrest unless you respond immediately are designed to scare you into acting.' },
  { num: '04', title: 'Requests for sensitive information', desc: 'Be suspicious of unexpected requests for your EBT PIN, account passwords, Social Security details or one time verification codes.' },
  { num: '05', title: 'Fake websites & impersonation', desc: "Scammers can copy government logos, agency names and website designs. Always check web address and verify it through the agency's official website." },
  { num: '06', title: 'Free Money With No Strings Attached', desc: 'Be cautious of promises of free cash, expensive devices or guaranteed benefits for everyone without eligibility rules or clear program details.' },
];

const OFFER_OPTIONS = [
  {
    id: 'pin',
    label: 'They asked for my EBT PIN, password or verification code.',
    outcome: 'Never share these details. Contact your benefits provider through its official website or phone number.',
  },
  {
    id: 'fee',
    label: 'They asked for a fee to release benefits or a free device.',
    outcome: "Don't pay yet. Verify the program's fees and payment requirements directly with the official provider.",
  },
  {
    id: 'urgency',
    label: 'They said I must act immediately or lose benefits.',
    outcome: 'Ignore the pressure and contact the responsible agency using its verified contact details.',
  },
  {
    id: 'unknown',
    label: 'The website or organization is unfamiliar.',
    outcome: 'Check its official website, contact information and program details before sharing anything.',
  },
  {
    id: 'none',
    label: 'None of these, I just want to verify safely.',
    outcome: 'Find the program through an official government or provider website instead of following an unsolicited link.',
  },
];

const SCAM_TABS = [
  { id: 'ebt', label: 'SNAP & EBT' },
  { id: 'social', label: 'SSI & SSDI' },
  { id: 'device', label: 'Free devices' },
  { id: 'medical', label: 'Medicaid' },
  { id: 'grants', label: 'Fake Grants' },
  { id: 'charity', label: 'Charities' },
];

const SCAM_DATA = {
  ebt: {
    label: 'SNAP & EBT',
    title: 'Fake messages about a locked EBT card',
    desc: 'A message claims your benefits are frozen and asks you to enter your card number or PIN through a link.',
    quote: '“Your EBT benefits are on hold. Verify now.”',
    items: [
      'Never share your EBT PIN in response to a text or email.',
      "Use the verified number on your card or your state's official benefits website.",
      'Review recent transactions and report any suspicious activity.',
    ],
  },
  social: {
    label: 'SSI & SSDI',
    title: 'Social Security Suspension Warnings',
    desc: 'A fake caller, text or email claims your Social Security benefits will be suspended unless you verify your identity or pay an urgent fee.',
    quote: '“Your Social Security benefits will be suspended.”',
    items: [
      'Never pay anyone to prevent a supposed benefit suspension.',
      "Don't share your Social Security number or verification codes with unexpected callers.",
      'Contact the SSA through its official website or verified phone number.',
    ],
  },
  device: {
    label: 'Free devices',
    title: 'Fake Free Phone And Laptop Giveaways',
    desc: 'A website or social media post promises a free iPhone, laptop or tablet but asks for an upfront payment or personal details to claim it.',
    quote: '“Everyone with EBT gets a free iPad today.”',
    items: [
      "Don't pay unexpected fees to claim a supposedly free device.",
      'Verify the offer directly with the organization or provider.',
      'Avoid websites that request unnecessary personal or financial information.',
    ],
  },
  medical: {
    label: 'Medicaid',
    title: 'Fake Medicaid Renewal And Eligibility Alerts',
    desc: 'A message claims your Medicaid coverage is expiring and asks you to click a link, pay a fee or provide personal information to renew it.',
    quote: '“Your Medicaid coverage is expiring. Renew now.”',
    items: [
      "Don't follow unexpected renewal links or share personal details through them.",
      "Check your coverage through your state's official Medicaid agency.",
      'Report suspicious messages to your state Medicaid office.',
    ],
  },
  grants: {
    label: 'Fake Grants',
    title: 'False Government Grant Approval Notices',
    desc: "A caller or message claims you've been selected for a government grant even though you never applied and asked for a processing fee or banking details.",
    quote: '“Pay the release fee to receive your grant.”',
    items: [
      'Be suspicious of grants you supposedly won without applying.',
      'Never pay upfront fees to receive a government grant.',
      'Verify grant opportunities through official government agencies offering them.',
    ],
  },
  charity: {
    label: 'Charities',
    title: 'Fake Charities Collecting Donations',
    desc: 'Scammers create fake charity websites or impersonate genuine organizations to collect donations for people in need.',
    quote: '“Donate today by gift card to help families in need.”',
    items: [
      'Research charity before making a donation.',
      'Check its registration and legitimacy through trusted charity databases.',
      'Avoid pressure to donate through gift cards, cryptocurrency or personal payment accounts.',
    ],
  },
};

const COMPARE_BAD = [
  'Trust a logo, website design or padlock icon without checking the source.',
  'Open application links from unexpected texts, emails or social media posts.',
  'Pay suspicious processing, release or verification fees.',
  'Send identity documents or financial details to unknown people or accounts.',
];

const COMPARE_GOOD = [
  'Search for the organization and verify its exact website address.',
  'Find programs through an official agency or trusted provider directory.',
  'Check eligibility rules, available benefits, conditions and all applicable costs.',
  "Apply only through the provider's verified website or authorized application process.",
];

const RESPOND_STEPS = [
  { title: 'Cut Off Contact', desc: "Stop responding to calls, texts or emails. Don't click more links, download files or follow further instructions." },
  { title: 'Stop All Payments', desc: "Don't send more money even if the scammer promises to refund you or release your benefits." },
  { title: 'Lock Down Your Accounts', desc: 'Change affected passwords and PINs through official websites. Contact your bank or benefits provider if your financial details were exposed.' },
  { title: 'Contact The Real Organization', desc: 'Reach out to the agency or provider using its verified phone number or official website, not the contact details in suspicious messages.' },
  { title: 'Report The Incident And Stay Alert', desc: 'Report the scam through the appropriate official channel. Check your accounts and transactions regularly for unauthorized activity.' },
];

const RECOVERY_TABS = [
  { id: 'ebt', label: 'EBT Card or PIN' },
  { id: 'ssn', label: 'Social Security number' },
  { id: 'money', label: 'Money or bank details' },
  { id: 'file', label: 'Suspicious file' },
];

const RECOVERY_DATA = {
  ebt: {
    title: 'If You Shared Your EBT Card Details',
    intro: "Contact your state's EBT agency or card issuer immediately using a verified phone number.",
    steps: [
      'Ask how to lock or replace your card and change your PIN.',
      'Review recent transactions for unfamiliar purchases or withdrawals.',
      'Report unauthorized activity and ask about available benefit replacement options.',
    ],
  },
  ssn: {
    title: 'If You Shared Your Social Security Number',
    intro: 'Contact the Social Security Administration and take steps to protect your identity.',
    steps: [
      'Visit the official SSA website to review your account and check for suspicious activity.',
      'Consider placing a fraud alert or credit freeze with the major credit bureaus.',
      "Report suspected identity theft through the Federal Trade Commission's IdentityTheft.gov service.",
    ],
  },
  money: {
    title: 'If You Shared Bank Details Or Sent Money',
    intro: 'Contact your bank or payment provider immediately to protect your funds.',
    steps: [
      'Ask the bank to block unauthorized transactions and secure your account.',
      'Report payment and ask if it can be stopped, reversed or disputed.',
      'Change your banking passwords and monitor statements for unfamiliar activity.',
    ],
  },
  file: {
    title: 'If You Opened Or Downloaded A Suspicious File',
    intro: 'Act quickly to protect your device and any accounts accessed through it.',
    steps: [
      'Disconnect the affected device from the internet if you suspect malware.',
      'Run a security scan using trusted antivirus software.',
      'Change exposed passwords from separate device and seek technical help.',
    ],
  },
};

const OFFICIAL_SOURCES = [
  { href: 'https://reportfraud.ftc.gov/', title: 'Federal Trade Commission (FTC)', desc: 'Report fraud, deceptive offer and government impersonation scams.' },
  { href: 'https://www.fns.usda.gov/snap/scam-alerts', title: 'USDA SNAP Scam Alerts', desc: 'Learn about EBT card theft, phishing messages, fake SNAP offers and card protection.' },
  { href: 'https://www.ssa.gov/scams/', title: 'Social Security Administration (SSA)', desc: 'Learn how to recognize Social Security fraud and report suspicious activity.' },
  { href: 'https://www.identitytheft.gov/', title: 'IdentityTheft.gov', desc: 'Get a personalized recovery plan if someone has stolen or misused your personal information.' },
  { href: 'https://www.usa.gov/imposter-scams', title: 'USA.gov', desc: 'Find guidance on government impersonation, common scams and where to report fraud.' },
  { href: 'https://www.ic3.gov/', title: 'FBI Internet Crime Complaint Center (IC3)', desc: 'Submit a complaint about online scams, phishing and internet related financial fraud.' },
  { href: 'https://www.consumerfinance.gov/', title: 'Consumer Financial Protection Bureau (CFPB)', desc: 'Get help with financial scams, unauthorized transactions, suspicious payments and problems involving banks or financial companies.' },
];

const FAQS = [
  { q: 'How do I know if a benefits offer is real?', a: 'Verify the organization, website address, eligibility rules and offer details through official sources.' },
  { q: 'Is every free laptop or an iPad offer a scam?', a: 'No, legitimate assistance programs exist but always check the provider, eligibility requirements and actual costs.' },
  { q: 'Should I pay to unlock government benefits?', a: 'No, never pay suspicious upfront fees to release government benefits or claim supposed rewards.' },
  { q: 'What if I shared my EBT PIN?', a: "Contact your state's EBT agency immediately to secure your card, change your PIN and report unauthorized transactions." },
  { q: 'What if I shared my Social Security number?', a: 'Visit IdentityTheft.gov to create a recovery plan and take steps to protect your identity.' },
  { q: 'Can Free Benefits Insider investigate an offer for me?', a: "No, we provide independent information and scam awareness guidance but don't investigate individual offers or verify specific claims." },
];

export default function Scam() {
  const pageRef = useRef(null);
  const [offerChoice, setOfferChoice] = useState(null);
  const [activeScamTab, setActiveScamTab] = useState('ebt');
  const [activeRecoveryTab, setActiveRecoveryTab] = useState('ebt');

  // Enable smooth scrolling only while this page is mounted
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'smooth';
    return () => {
      root.style.scrollBehavior = prev;
    };
  }, []);

  const scrollToOfferCheck = () => {
    document
      .getElementById('scam-offer-check')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const scam = SCAM_DATA[activeScamTab];
  const recovery = RECOVERY_DATA[activeRecoveryTab];
  const selectedOutcome =
    OFFER_OPTIONS.find((o) => o.id === offerChoice)?.outcome || '';

  return (
    <div className="scam-page" ref={pageRef}>
      {/* ============ HERO ============ */}
      <section className="scam-hero" id="scam-top">
        <div className="scam-wrap scam-hero-grid">
          <div>
            <div className="scam-eyebrow">Safety &amp; Awareness</div>
            <h1>
              Spot Scams{' '}
              <span className="scam-accent">Before They Catch You Off Guard</span>
            </h1>
            <p>
              Scammers know how to make fake offers look convincing. They may
              impersonate government agencies, SNAP and EBT services, Social
              Security or legitimate benefit programs. Know warning signs before
              you click a link, pay a fee or hand over personal information.
            </p>
            <div className="scam-actions">
              <a
                className="scam-btn scam-btn-primary scam-btn-arrow"
                href="#scam-offer-check"
              >
                Check An Offer
              </a>
              <a className="scam-btn scam-btn-arrow" href="#scam-respond">
                I Think I Found A Scam
              </a>
            </div>
            <div className="scam-hero-note">
              Free Benefits Insider is an independent information resource. We do
              not approve benefits, recover funds, or investigate crimes.
            </div>
          </div>

          <div className="scam-hero-visual">
            <div className="scam-halo" />
            <div className="scam-inspector">
              <div className="scam-inspector-head">
                <div className="scam-shield">♧</div>
                <div>
                  <strong>Pause. Check. Protect.</strong>
                  <small>A simple example of a suspicious message</small>
                </div>
              </div>
              <div className="scam-sample">
                <div className="scam-sample-label">
                  Example message · Not a real offer
                </div>
                <blockquote>
                  “Your benefits expire today. Confirm your PIN now to keep them
                  active.”
                </blockquote>
              </div>
              <div className="scam-risk">
                <i /> Urgency + PIN request = important warning signs
              </div>
              <button type="button" onClick={scrollToOfferCheck}>
                Check the warning signs ↗
              </button>
            </div>
            <div className="scam-float-note">
              ✓ Verify through official sources
            </div>
          </div>
        </div>
      </section>

      {/* ============ SIGNALS ============ */}
      <section className="scam-section" id="scam-signals">
        <div className="scam-wrap">
          <div className="scam-introline">
            <div>
              <div className="scam-eyebrow">Know the signs</div>
              <h2>
                Six Red Flags
                <br />
                <span className="scam-accent">You Shouldn&apos;t Ignore.</span>
              </h2>
            </div>
            <p>
              You don&apos;t need to be a scam expert to spot a suspicious offer.
              A few warning signs can tell you when something isn&apos;t right.
              If you notice any of these, pause, verify the source and
              don&apos;t share your information just yet.
            </p>
          </div>
          <div className="scam-checks">
            {SIGNALS.map((s) => (
              <div key={s.num} className="scam-warning">
                <div className="scam-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OFFER CHECK (interactive) ============ */}
      <section
        className="scam-section scam-interactive"
        id="scam-offer-check"
      >
        <div className="scam-wrap scam-tool-layout">
          <div className="scam-sticky">
            <div className="scam-eyebrow">Interactive safety check</div>
            <h2>Put It To The Test Before You Trust It</h2>
            <p>
              Select the warning signs you&apos;ve noticed. We&apos;ll help you
              understand what they could mean and what steps to take next. No
              links, names, PINs or personal documents required.
            </p>
            <p style={{ fontSize: 13 }}>
              This tool helps identify warning signs. It cannot determine whether
              a specific offer is fraudulent.
            </p>
          </div>
          <div className="scam-stage">
            <div className="scam-stage-head">
              <strong>Quick Offer Check</strong>
              <span className="scam-mini-tag">No personal details needed</span>
            </div>
            <div className="scam-question">Situation You Faced:</div>
            <div className="scam-options">
              {OFFER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={
                    'scam-choice' +
                    (offerChoice === opt.id ? ' scam-choice-active' : '')
                  }
                  onClick={() => setOfferChoice(opt.id)}
                  aria-pressed={offerChoice === opt.id}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div
              className={
                'scam-result' + (offerChoice ? ' scam-result-show' : '')
              }
              role="status"
              aria-live="polite"
            >
              <strong>Recommended next step</strong>
              <p>{selectedOutcome}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SCAM TYPES (tabs) ============ */}
      <section
        className="scam-section scam-tabs-bg"
        id="scam-types"
      >
        <div className="scam-wrap">
          <div className="scam-section-heading">
            <div className="scam-eyebrow">Common scam types</div>
            <h2>
              Same Deceptive Tricks
              <br />
              <span className="scam-accent">For Different Benefits</span>
            </h2>
            <p>
              Scammers use different tactics to make fake benefit offers look
              legitimate. Explore common scam examples, learn how they work and
              learn what to watch out for before you get caught off guard.
            </p>
          </div>
          <div className="scam-tabrow" role="tablist" aria-label="Scam types">
            {SCAM_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeScamTab === t.id}
                className={
                  'scam-tab' +
                  (activeScamTab === t.id ? ' scam-tab-active' : '')
                }
                onClick={() => setActiveScamTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="scam-feature" role="tabpanel">
            <div>
              <div className="scam-eyebrow">{scam.label}</div>
              <h3>{scam.title}</h3>
              <p>{scam.desc}</p>
              <ul>
                {scam.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                className="scam-btn scam-btn-arrow"
                href="#scam-official-resources"
              >
                Find official help
              </a>
            </div>
            <div className="scam-illustration">
              <div className="scam-device">
                <small>EXAMPLE / FAKE MESSAGE</small>
                <b>{scam.quote}</b>
                <div className="scam-line" />
                <div className="scam-line scam-line-sm" />
                <span>Pause and verify independently</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ COMPARE ============ */}
      <section
        className="scam-section scam-compare-bg"
        id="scam-verify"
      >
        <div className="scam-wrap">
          <div className="scam-section-heading">
            <div className="scam-eyebrow">Verify before applying</div>
            <h2>
              One Wrong Click
              <br />
              <span className="scam-accent">Can Cost You</span>
            </h2>
            <p>
              A professional looking website doesn&apos;t guarantee a legitimate
              offer. Scammers can copy official logos, create convincing
              application pages and imitate real organizations. Make sure
              you&apos;re dealing with the actual provider before submitting an
              application:
            </p>
          </div>
          <div className="scam-compare-grid">
            <div className="scam-compare-panel scam-compare-panel-bad">
              <div className="scam-eyebrow" style={{ color: '#ad7253' }}>
                Risky approach
              </div>
              <h3>Here’s what you SHOULDN&apos;T do:</h3>
              <ul>
                {COMPARE_BAD.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="scam-compare-panel scam-compare-panel-good">
              <div className="scam-eyebrow">Safer approach</div>
              <h3>Here is what you SHOULD do:</h3>
              <ul>
                {COMPARE_GOOD.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ RESPOND ============ */}
      <section className="scam-section" id="scam-respond">
        <div className="scam-wrap scam-flow-layout">
          <div>
            <div className="scam-eyebrow">Take action</div>
            <h2>Take Action Before More Damage Is Done</h2>
            <p>
              Don&apos;t panic but don&apos;t wait either. If an offer feels
              suspicious or you&apos;ve already shared personal information then
              take these steps to limit damage and protect your accounts.
            </p>
            <a className="scam-btn scam-btn-arrow" href="#scam-recovery">
              I&apos;ve already shared my information
            </a>
          </div>
          <div className="scam-steps">
            {RESPOND_STEPS.map((step) => (
              <div key={step.title} className="scam-step">
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ RECOVERY ============ */}
      <section
        className="scam-section scam-recovery-bg"
        id="scam-recovery"
      >
        <div className="scam-wrap">
          <div className="scam-section-heading">
            <div className="scam-eyebrow">If something was shared</div>
            <h2>
              Take These Steps
              <br />
              <span className="scam-accent">If Your Information Is Exposed</span>
            </h2>
            <p>
              Select what information you shared or what happened. We&apos;ll
              walk you through the next steps to secure your accounts, protect
              your benefits and limit potential damage.
            </p>
          </div>
          <div className="scam-recovery-box">
            <div
              className="scam-recovery-tabs"
              role="tablist"
              aria-label="Information already shared"
            >
              {RECOVERY_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeRecoveryTab === t.id}
                  className={
                    'scam-recovery-tab' +
                    (activeRecoveryTab === t.id
                      ? ' scam-recovery-tab-active'
                      : '')
                  }
                  onClick={() => setActiveRecoveryTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="scam-recovery-detail" role="tabpanel">
              <h3>{recovery.title}</h3>
              <p>{recovery.intro}</p>
              <ol>
                {recovery.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ============ OFFICIAL RESOURCES ============ */}
      <section className="scam-section" id="scam-official-resources">
        <div className="scam-wrap">
          <div className="scam-introline">
            <div>
              <div className="scam-eyebrow">Trusted resources</div>
              <h2>
                Get Help From
                <br />
                <span className="scam-accent">Trusted Sources</span>
              </h2>
            </div>
            <p>
              Don&apos;t rely on advice from strangers or unverified websites.
              These official government resources can help you report scams,
              protect your benefits, recover your identity and check suspicious
              claims.
            </p>
          </div>
          <h3 style={{ margin: '0 0 12px' }}>Official Resources Worth Bookmarking</h3>
          <div className="scam-source-list">
            {OFFICIAL_SOURCES.map((src) => (
              <a
                key={src.title}
                className="scam-source-item"
                href={src.href}
                {...(src.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer nofollow' }
                  : {})}
              >
                <span>
                  <strong>{src.title}</strong>
                  <small>{src.desc}</small>
                </span>
                <span className="scam-out">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PLAIN WARNING ============ */}
      <section className="scam-section" style={{ paddingTop: 0 }}>
        <div className="scam-wrap">
          <div className="scam-plain-warning">
            <div className="scam-eyebrow">Sharing Facts</div>
            <h2>
              Information you can use.
              <br />
              <span style={{ color: '#7cdbd5' }}>No guarantees.</span>
            </h2>
            <p>
              Free Benefits Insider is an independent information resource not a
              government agency, benefit provider or fraud investigation
              service. We don&apos;t process applications, approve benefits,
              distribute free devices or recover stolen money. Our goal is to
              help you recognize suspicious offers and find reliable
              information. Always confirm program details directly with a
              responsible agency or organization before sharing personal
              information or taking action.
            </p>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="scam-section" id="scam-faq">
        <div className="scam-wrap scam-faq">
          <div className="scam-section-heading">
            <h2>Quick answers</h2>
          </div>
          {FAQS.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ============ LAST / CTA ============ */}
      <section className="scam-section scam-last-bg">
        <div className="scam-wrap scam-last-inner">
          <div>
            <div className="scam-eyebrow">Before you apply</div>
            <h2>
              Protect your information.
              <br />
              <span className="scam-accent">Verify every offer.</span>
            </h2>
          </div>
          <div className="scam-actions">
            <a
              className="scam-btn scam-btn-primary scam-btn-arrow"
              href="/find-government-benefits/"
            >
              Explore benefits
            </a>
            <a
              className="scam-btn scam-btn-arrow"
              href="/browse-benefits/"
            >
              Browse by state
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}