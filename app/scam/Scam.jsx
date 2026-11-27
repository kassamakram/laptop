'use client';

import { useEffect, useRef, useState } from 'react';
import './scam.css';

const SIGNALS = [
  { num: '01', title: 'Guaranteed approval', desc: '“Everyone qualifies” or “instant benefits” without eligibility checks.' },
  { num: '02', title: 'Unexpected fees', desc: 'Gift cards, crypto, or transfers demanded to release government benefits.' },
  { num: '03', title: 'Pressure to act now', desc: 'Threats to cancel benefits or arrest you unless you respond immediately.' },
  { num: '04', title: 'Requests for secrets', desc: 'Unexpected demands for EBT PINs, passwords, or verification codes.' },
  { num: '05', title: 'Copycat websites', desc: "Official-looking logos on a domain you can't independently verify." },
  { num: '06', title: 'Too-good-to-be-true offers', desc: 'Free cash or devices supposedly available to anyone without conditions.' },
];

const OFFER_OPTIONS = [
  {
    id: 'pin',
    label: 'They asked for my EBT PIN, password, or verification code',
    outcome: 'An unexpected request for your EBT PIN, password, or verification code is a serious warning sign. Do not share it. Contact the agency through its official website or verified phone number.',
  },
  {
    id: 'fee',
    label: 'They asked for a fee to release benefits or a free device',
    outcome: 'Payment demands using gift cards, cryptocurrency, or transfers are a major red flag. Do not send money. Verify any fee independently with the actual agency or provider.',
  },
  {
    id: 'urgency',
    label: 'They said I must act immediately or lose benefits',
    outcome: 'Pressure and threats are common manipulation tactics. Do not follow the message link. Find the official agency website yourself and verify the claim.',
  },
  {
    id: 'unknown',
    label: 'The website or organization is unfamiliar',
    outcome: 'A professional-looking website is not enough. Check the exact domain and locate the organization through an independent, trusted source before sharing information.',
  },
  {
    id: 'none',
    label: 'None of these — I just want to verify safely',
    outcome: 'That is a useful first step. Even if none of these warning signs appears, verify the program, eligibility rules, and application website independently. No checklist can guarantee an offer is legitimate.',
  },
];

const SCAM_TABS = [
  { id: 'ebt', label: 'SNAP & EBT' },
  { id: 'social', label: 'SSI & SSDI' },
  { id: 'device', label: 'Free devices' },
  { id: 'medical', label: 'Medicaid' },
  { id: 'grants', label: 'Fake grants' },
  { id: 'charity', label: 'Charities' },
];

const SCAM_DATA = {
  ebt: {
    label: 'SNAP / EBT',
    title: 'Fake messages about a locked EBT card',
    desc: 'A message says your benefits are frozen and asks you to enter your card number or PIN at a link.',
    quote: '“Your EBT benefits are on hold. Verify now.”',
    items: [
      'Never share your EBT PIN in response to a message.',
      "Use the verified number on your card or your state agency's website.",
      'Review recent transactions if you suspect misuse.',
    ],
  },
  social: {
    label: 'SOCIAL SECURITY',
    title: 'Threats about a suspended Social Security number',
    desc: 'An impersonator claims your SSN or benefits will be suspended unless you pay or reveal information immediately.',
    quote: '“Your Social Security number will be suspended.”',
    items: [
      'Do not pay to stop a supposed SSN suspension.',
      'Contact Social Security through an official channel.',
      'Report suspicious communications to the SSA Office of Inspector General.',
    ],
  },
  device: {
    label: 'FREE LAPTOPS & IPADS',
    title: 'Unverified free device giveaway pages',
    desc: 'An ad promises a government laptop or iPad, but the provider, eligibility criteria, or charges cannot be verified.',
    quote: '“Everyone with EBT gets a free iPad today.”',
    items: [
      'Confirm the provider actually offers the device.',
      'Check eligibility, inventory, shipping, deposits, and ownership terms.',
      'Do not upload documents to an unverified website.',
    ],
  },
  medical: {
    label: 'HEALTHCARE',
    title: 'Unsolicited Medicaid or Medicare calls',
    desc: 'A caller claims to represent an agency and pressures you to share enrollment or identification details.',
    quote: '“Confirm your healthcare details now.”',
    items: [
      'Use an official agency number to verify the request.',
      'Do not share sensitive information with unexpected callers.',
      'Review changes through your verified program account.',
    ],
  },
  grants: {
    label: 'FINANCIAL HELP',
    title: 'Fake grant or cash release fees',
    desc: 'Someone tells you that grant money is waiting, but you must pay a fee to collect it.',
    quote: '“Pay the release fee to receive your grant.”',
    items: [
      'Do not send gift cards, crypto, or money transfers.',
      'Verify any government grant through the actual agency.',
      'Report the incident to the FTC.',
    ],
  },
  charity: {
    label: 'NONPROFIT OFFERS',
    title: 'Imitation charities and assistance programs',
    desc: 'A fake organization uses a familiar-sounding name, copied logo, or emotional story to collect donations or information.',
    quote: '“Send a deposit to reserve your assistance.”',
    items: [
      'Verify the organization through independent sources.',
      'Check its official contacts and published eligibility terms.',
      'Avoid payments to personal accounts or pressure tactics.',
    ],
  },
};

const COMPARE_BAD = [
  'Trust the logo or a padlock as proof of legitimacy',
  'Use a link from an unsolicited text or social post',
  'Pay unexplained “release” or “verification” fees',
  'Send documents to a stranger or unfamiliar account',
];

const COMPARE_GOOD = [
  'Check the organization and its exact domain name',
  'Locate the program through a trusted agency directory',
  'Confirm eligibility, inventory, conditions, and any real fees',
  'Submit information only through the verified process',
];

const RESPOND_STEPS = [
  { title: 'Stop the conversation.', desc: "Don't reply, follow links, or open unexpected files." },
  { title: "Don't send money.", desc: 'Be especially cautious of gift cards, cryptocurrency, wires, and payment-app transfers.' },
  { title: 'Secure affected accounts.', desc: "Use the actual provider's website or verified support number to change passwords or PINs." },
  { title: 'Verify the claimed organization.', desc: 'Contact the real agency using details you found independently.' },
  { title: 'Report and monitor.', desc: 'Use the relevant reporting channel and watch for unauthorized transactions.' },
];

const RECOVERY_TABS = [
  { id: 'ebt', label: 'EBT card or PIN' },
  { id: 'ssn', label: 'Social Security number' },
  { id: 'money', label: 'Money or bank details' },
  { id: 'file', label: 'Suspicious file' },
];

const RECOVERY_DATA = {
  ebt: {
    title: 'If you shared your EBT card details',
    intro: "Contact your state's EBT agency or card issuer immediately using a verified number.",
    steps: [
      'Ask how to change your PIN and secure the card.',
      'Check recent transactions for unfamiliar activity.',
      'Ask the agency about reporting theft and applicable replacement processes.',
    ],
  },
  ssn: {
    title: 'If you shared your Social Security number',
    intro: 'Follow an identity theft recovery plan and secure accounts that might be affected.',
    steps: [
      'Visit IdentityTheft.gov and follow its recovery guidance.',
      'Review credit reports and consider a credit freeze if appropriate.',
      'Contact Social Security through official channels if your account may be affected.',
    ],
  },
  money: {
    title: 'If you sent money or banking details',
    intro: 'Contact your bank or payment provider as soon as possible.',
    steps: [
      'Describe the transaction and ask whether it can be stopped or reversed.',
      'Change affected passwords and turn on account security features.',
      'Monitor your accounts and report the fraud to the FTC.',
    ],
  },
  file: {
    title: 'If you opened a suspicious file',
    intro: 'Avoid opening the file again or entering more information.',
    steps: [
      'Run an updated security scan using trusted software.',
      'Change any passwords entered on the suspicious site from a trusted device.',
      'Review accounts for unauthorized logins or unusual activity.',
    ],
  },
};

const OFFICIAL_SOURCES = [
  { href: 'https://reportfraud.ftc.gov/', title: 'Federal Trade Commission', desc: 'Report fraud and government impersonation' },
  { href: 'https://www.fns.usda.gov/snap/scam-alerts', title: 'USDA SNAP Scam Alerts', desc: 'Learn about EBT and SNAP scam tactics' },
  { href: 'https://oig.ssa.gov/report/', title: 'Social Security OIG', desc: 'Report Social Security-related scams' },
  { href: 'https://www.identitytheft.gov/', title: 'IdentityTheft.gov', desc: 'Follow steps after identity theft' },
  { href: 'https://www.usa.gov/imposter-scams', title: 'USA.gov', desc: 'Government impersonation guidance' },
  { href: '/contact-us/', title: 'Report an issue on our website', desc: 'Tell our team about an incorrect or suspicious listing' },
];

const FAQS = [
  { q: 'How do I know if a benefits offer is real?', a: 'Find the relevant agency or organization independently, confirm the exact website and program terms, and avoid relying solely on ads, texts, or social media posts.' },
  { q: 'Is every free laptop or iPad offer a scam?', a: 'No. Some schools, nonprofits, and other providers offer legitimate device assistance. Confirm the provider, eligibility criteria, device type, and any costs before applying.' },
  { q: 'Should I pay to unlock government benefits?', a: 'Be highly suspicious of someone requesting gift cards, cryptocurrency, or transfers to release benefits. Verify any fee directly with the agency using official contact information.' },
  { q: 'What if I shared my EBT PIN?', a: 'Immediately contact your state EBT agency or card issuer through its verified number, change your PIN if possible, and report suspicious transactions.' },
  { q: 'What if I shared my Social Security number?', a: 'Visit IdentityTheft.gov for guidance and consider monitoring your credit and securing affected accounts.' },
  { q: 'Can Free Benefits Insider investigate an offer for me?', a: 'We provide general safety guidance and can review issues reported in our own published content. We cannot investigate crimes, guarantee the legitimacy of third-party offers, or recover stolen money.' },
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
              Not every “free offer” is{' '}
              <span className="scam-accent">the real deal.</span>
            </h1>
            <p>
              Scammers can imitate government agencies, SNAP and EBT services,
              Social Security, and free device programs. Learn what to check
              before you click, pay, or share information.
            </p>
            <div className="scam-actions">
              <a
                className="scam-btn scam-btn-primary scam-btn-arrow"
                href="#scam-offer-check"
              >
                Check an offer
              </a>
              <a className="scam-btn scam-btn-arrow" href="#scam-respond">
                I think I found a scam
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
              <div className="scam-eyebrow">01 / Know the signs</div>
              <h2>
                Six red flags worth
                <br />
                <span className="scam-accent">a second look.</span>
              </h2>
            </div>
            <p>
              You don&apos;t need to be a technology expert. If you notice any of
              these warning signs, stop and verify the offer directly with the
              responsible agency.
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
            <div className="scam-eyebrow">02 / Interactive check</div>
            <h2>Does this offer look suspicious?</h2>
            <p>
              Select what you noticed. The page explains the next step, without
              collecting a link, name, PIN, or personal documents.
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
            <div className="scam-question">Which of these happened?</div>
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
            <div className="scam-eyebrow">03 / Common scam types</div>
            <h2>
              Different disguises.
              <br />
              <span className="scam-accent">Similar tricks.</span>
            </h2>
            <p>
              Explore one example at a time. This keeps the information focused
              rather than displaying another crowded grid of cards.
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
            <div className="scam-eyebrow">04 / Verify before applying</div>
            <h2>
              Two ways to respond.
              <br />
              <span className="scam-accent">Only one is safer.</span>
            </h2>
            <p>
              A fake application page might look polished. Verify the exact
              organization and its official website before using an application
              form.
            </p>
          </div>
          <div className="scam-compare-grid">
            <div className="scam-compare-panel scam-compare-panel-bad">
              <div className="scam-eyebrow" style={{ color: '#ad7253' }}>
                Risky approach
              </div>
              <h3>Follow an unexpected link.</h3>
              <ul>
                {COMPARE_BAD.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="scam-compare-panel scam-compare-panel-good">
              <div className="scam-eyebrow">Safer approach</div>
              <h3>Find the provider yourself.</h3>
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
            <div className="scam-eyebrow">05 / Take action</div>
            <h2>Think you&apos;ve encountered a scam?</h2>
            <p>
              Use this straightforward sequence. If you&apos;ve already shared
              sensitive information, act promptly through the official services
              below.
            </p>
            <a className="scam-btn scam-btn-arrow" href="#scam-recovery">
              I already shared information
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
            <div className="scam-eyebrow">06 / If something was shared</div>
            <h2>
              Choose what happened.
              <br />
              <span className="scam-accent">See your next steps.</span>
            </h2>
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
              <div className="scam-eyebrow">07 / Trusted resources</div>
              <h2>
                Official places
                <br />
                <span className="scam-accent">to get help.</span>
              </h2>
            </div>
            <p>
              Use these external government resources for reporting, recovery, or
              verification. For EBT theft, contact your state agency as well.
            </p>
          </div>
          <div className="scam-source-list">
            {OFFICIAL_SOURCES.map((src) => (
              <a
                key={src.title}
                className="scam-source-item"
                href={src.href}
                {...(src.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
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
            <h2>
              Information you can use.
              <br />
              <span style={{ color: '#7cdbd5' }}>No guarantees.</span>
            </h2>
            <p>
              Free Benefits Insider is an independent information website, not a
              government agency or fraud investigation service. We do not process
              benefit applications, issue benefits or devices, or recover stolen
              funds. Verify every offer through the responsible organization.
            </p>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="scam-section" id="scam-faq">
        <div className="scam-wrap scam-faq">
          <div className="scam-section-heading">
            <div className="scam-eyebrow">08 / Quick answers</div>
            <h2>Common questions.</h2>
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
              href="/government-benefits/"
            >
              Explore benefits
            </a>
            <a
              className="scam-btn scam-btn-arrow"
              href="/benefits-by-state/"
            >
              Browse by state
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}