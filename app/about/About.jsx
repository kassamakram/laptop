'use client';

import { useEffect, useRef, useState } from 'react';
import './about.css';

/* ===== Static Data ===== */
const MILESTONES = [
  { label: 'The Beginning', title: 'Starting With Accessible Information', desc: 'We began by finding ways to write assistance related information that is easier to find and understand. Our early work focused on answering common questions, explaining available resources and helping readers find relevant information.' },
  { label: 'Free Benefits Wireless', title: 'Building Experience With Assistance Resources', desc: 'Through Free Benefits Wireless, we developed experience in covering wireless assistance, provider options and related resources. This work helped us understand the questions readers ask when exploring assistance programs.' },
  { label: 'Learning From Readers', title: 'Understanding What People Need', desc: 'We recognized the need for better organized information as we developed our resources. Readers needed more than program descriptions. They also needed help understanding eligibility, finding official sources and knowing where to go next.' },
  { label: 'Free Benefits Insider', title: 'Expanding Into More Assistance Categories', desc: 'Free Benefits Insider took shape as a broader information platform. We expanded our coverage to include food assistance, healthcare, housing, education, financial support and technology resources.' },
  { label: 'Looking Ahead', title: 'Improving the Experience Over Time', desc: 'Our work continues as we refine our research, update program information and improve how readers explore available resources. We also aim to develop more useful state specific guides and practical tools.' },
];

const RESEARCH = [
  { icon: '⌕', label: 'Researching Programs', desc: 'Identify relevant assistance programs and gather information from credible sources.' },
  { icon: '☷', label: 'Understanding Requirements', desc: 'We review eligibility rules, program conditions, limitations and application details.' },
  { icon: '↗', label: 'Linking to Official Sources', desc: 'Our writers connect readers with the agencies and organizations responsible for each program.' },
  { icon: '✓', label: 'Reviewing Information', desc: 'Check key details for accuracy and identify information that may change over time.' },
  { icon: '▤', label: 'Making It Readable', desc: 'Writers make sure complex program details are clear and easy to read.' },
];

const BENEFIT_CARDS = [
  { id: 'food', accent: '#008f9b', label: 'Food & Nutrition', title: 'Food & Nutrition Help', desc: 'Find information about SNAP, WIC, SUN Bucks, school meals and other food assistance programs.', href: '/find-government-benefits/', cta: 'Explore Food Assistance ↗', icon: (<svg viewBox="0 0 24 24"><path d="M4 10h16M6 10l2 9h8l2-9M9 10V6m6 4V6M8 6c0-1 1-2 2-2s2 1 2 2m0 0c0-1 1-2 2-2s2 1 2 2" /></svg>) },
  { id: 'health', accent: '#2487b4', label: 'Healthcare Support', title: 'Healthcare Coverage', desc: 'Understand Medicaid, CHIP, Medicare related assistance and other healthcare coverage options.', href: '/find-government-benefits/', cta: 'Explore Healthcare ↗', icon: (<svg viewBox="0 0 24 24"><path d="M12 20s-8-4.9-8-10.3a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3C20 15.1 12 20 12 20Z" /><path d="M8 12h2l1-2 2 4 1-2h2" /></svg>) },
  { id: 'financial', accent: '#5c8c7a', label: 'Income & Disability', title: 'Cash & Disability Support', desc: 'Learn about SSI, SSDI, TANF, unemployment benefits and other financial assistance programs.', href: '/find-government-benefits/', cta: 'Explore Financial Help ↗', icon: (<svg viewBox="0 0 24 24"><rect height="13" rx="2" width="16" x="4" y="6" /><path d="M7 10h10M7 14h5M15 15h2" /></svg>) },
  { id: 'utility', accent: '#ce9b47', label: 'Home Essentials', title: 'Utility & Energy Help', desc: 'Find information about LIHEAP, energy assistance, weatherization and programs that help with utility bills.', href: '/find-government-benefits/', cta: 'Explore Utility Help ↗', icon: (<svg viewBox="0 0 24 24"><path d="M12 2 5 13h6l-1 9 9-12h-7l2-8Z" /></svg>) },
  { id: 'education', accent: '#477cbd', label: 'Learning & Opportunity', title: 'Education Funding', desc: 'Get information about FAFSA, Pell Grants, Head Start, childcare assistance and other education resources.', href: '/find-government-benefits/', cta: 'Explore Education ↗', icon: (<svg viewBox="0 0 24 24"><path d="m3 9 9-5 9 5-9 5-9-5ZM7 12v5c3 2 7 2 10 0v-5M21 9v7" /></svg>) },
  { id: 'technology', accent: '#078f9d', label: 'Digital Access', title: 'Technology Assistance', desc: 'Learn about phone, internet, laptop and device assistance programs offered by government agencies, nonprofits and other organizations.', href: '/find-government-benefits/', cta: 'Explore Technology ↗', icon: (<svg viewBox="0 0 24 24"><rect height="20" rx="2" width="10" x="7" y="2" /><path d="M10 5h4M11 19h2" /></svg>) },
];

const AUDIENCES = [
  { icon: '♧', title: 'Low Income Families', desc: 'Find information on food benefits, healthcare coverage, housing assistance, utility support and financial resources.', types: ['family'] },
  { icon: '♡', title: 'Parents & Single Mothers', desc: 'Learn about family assistance, childcare support, nutrition programs, healthcare and education resources.', types: ['family'] },
  { icon: '✎', title: 'Students', desc: 'Find information about FAFSA, grants, scholarships, student benefits and education funding opportunities.', types: ['education'] },
  { icon: '◈', title: 'People With Disabilities', desc: 'Understand SSI, SSDI, Medicaid, disability related benefits and other support programs.', types: ['support'] },
  { icon: '↗', title: 'Job Seekers', desc: 'Learn about unemployment benefits, workforce development, job training and employment assistance.', types: ['support', 'education'] },
  { icon: '☼', title: 'Seniors', desc: 'Find information about Medicare, Social Security, food assistance, housing resources and other senior support programs.', types: ['support'] },
];

const AUDIENCE_FILTERS = [
  { type: 'all', label: 'All audiences' },
  { type: 'family', label: 'Families' },
  { type: 'education', label: 'Education' },
  { type: 'support', label: 'Support needs' },
];

const VISION_CARDS = [
  { icon: '⌖', title: 'Better state directories', desc: 'More detailed, useful location-based resources.' },
  { icon: '▦', title: 'Eligibility tools', desc: 'Simple tools that support research, without making approval decisions.' },
  { icon: '☑', title: 'Document checklists', desc: 'Clear preparation help for common application scenarios.' },
  { icon: '→', title: 'Application guides', desc: 'More practical steps and links to official sources.' },
  { icon: '◈', title: 'Organized resources', desc: 'Related guidance brought together in one place.' },
  { icon: '▣', title: 'Accessible design', desc: 'A better mobile experience and clearer reading layouts.' },
];

const COMMITMENT_ITEMS = [
  'We do not process or approve benefit applications.',
  'We do not issue or distribute government benefits.',
  'We do not promise eligibility, acceptance or approval.',
];

const EDITORIAL_ITEMS = [
  'Research programs using credible sources.',
  'Explain eligibility rules, conditions and limitations.',
  'Reference official agency websites and resources.',
  'Review published information and correct identified errors.',
  'Disclose advertising, sponsorships and affiliate relationships where applicable.',
];

const MISSION_CARDS = [
  { icon: '◉', title: 'Clear explanations', desc: 'We break down complex program rules into straightforward and easy to follow information.' },
  { icon: '▦', title: 'Organized resources', desc: 'We group assistance programs, state specific information and related guides by topic.' },
  { icon: '✓', title: 'Useful next steps', desc: 'We explain eligibility basics, required documents, application processes and where to get help.' },
  { icon: '↗', title: 'Independent guidance', desc: 'We distinguish government programs from nonprofit services and private offers with links to relevant official sources.' },
];

/* ===== Component ===== */
export default function About() {
  const [milestoneIndex, setMilestoneIndex] = useState(0);
  const [researchIndex, setResearchIndex] = useState(0);
  const [audienceFilter, setAudienceFilter] = useState('all');
  const [activeCategory, setActiveCategory] = useState(0);
  const [railHeight, setRailHeight] = useState(0);
  const [progressWidth, setProgressWidth] = useState(16.67);

  const categoryRefs = useRef([]);
  const categoryWrapRef = useRef(null);

  /* Reveal animation */
  useEffect(() => {
    const reveals = document.querySelectorAll('.fbi-reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveals.forEach((el) => el.classList.add('fbi-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('fbi-visible');
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.09 }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Category scroll spy */
  useEffect(() => {
    const update = () => {
      const cards = categoryRefs.current.filter(Boolean);
      if (!cards.length) return;

      const focus = window.innerHeight * 0.46;
      let idx = 0;
      let dist = Infinity;
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const d = Math.abs(r.top + r.height * 0.45 - focus);
        if (d < dist) {
          dist = d;
          idx = i;
        }
      });
      setActiveCategory(idx);
      setProgressWidth(((idx + 1) / cards.length) * 100);

      const first = cards[0].getBoundingClientRect();
      const last = cards[cards.length - 1].getBoundingClientRect();
      const height = last.bottom - first.top;
      const passed = Math.max(0, Math.min(1, (focus - first.top) / height));
      setRailHeight(passed * 100);
    };

    let ticking = false;
    const request = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
      }
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();

    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  const scrollToCategory = (id) => {
    const el = document.getElementById(`fbi-${id}`);
    if (!el) return;
    el.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  const selectedMilestone = MILESTONES[milestoneIndex];
  const selectedResearch = RESEARCH[researchIndex];
  const filteredAudiences =
    audienceFilter === 'all'
      ? AUDIENCES
      : AUDIENCES.filter((a) => a.types.includes(audienceFilter));

  return (
    <div className="fbi-page" id="top">
      <main>
        {/* ===== Hero ===== */}
        <section className="fbi-hero">
          <div className="fbi-wrap fbi-hero-grid">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">About Free Benefits Insider</div>
              <h1>
                Making Benefits <span className="fbi-teal">Easier to Find and Understand.</span>
              </h1>
              <p>
                Free Benefits Insider brings helpful information about government assistance, healthcare, housing, education, financial support and technology programs into one accessible resource. We break down complex requirements and explain where to find programs, how they work and what steps to take next.
              </p>
              <div className="fbi-buttons">
                <a className="fbi-btn" href="/find-government-benefits/">
                  Explore Government Benefits ↗
                </a>
                <a className="fbi-btn fbi-outline" href="/documents/">
                  Our Story →
                </a>
              </div>
              <div className="fbi-micro">
                <span>Research-informed guides</span>
                <span>Clear explanations</span>
                <span>Independent resource</span>
              </div>
            </div>
            <div
              aria-label="Illustrated benefits guide with eligibility and official resource categories"
              className="fbi-hero-art-new fbi-reveal"
              role="img"
            ></div>
          </div>
        </section>

        <div className="fbi-wrap fbi-hero-anchor">
          <span>Our story · Our research · Our mission · Our commitment</span>
          <a href="#fbi-history">Discover what drives us ↓</a>
        </div>

        {/* ===== History / Timeline ===== */}
        <section className="fbi-band fbi-soft-band" id="fbi-history">
          <div className="fbi-wrap">
            <div className="fbi-section-heading fbi-reveal">
              <div className="fbi-eyebrow">Our History</div>
              <h2>
                How Our Journey <span className="fbi-teal">Took Shape</span>
              </h2>
              <p>
                Free Benefits Insider grew from our experience creating online assistance resources. Each stage taught us something about what readers need.
              </p>
            </div>
            <div className="fbi-timeline-panel fbi-reveal">
              <div className="fbi-timeline-nav">
                {MILESTONES.map((m, i) => (
                  <button
                    key={i}
                    className={`fbi-timeline-tab${milestoneIndex === i ? ' fbi-active' : ''}`}
                    aria-pressed={milestoneIndex === i}
                    onClick={() => setMilestoneIndex(i)}
                  >
                    <small>{String(i + 1).padStart(2, '0')} / JOURNEY</small>
                    <strong>{m.label}</strong>
                  </button>
                ))}
              </div>
              <div className="fbi-timeline-detail" aria-live="polite">
                <div className="fbi-eyebrow">
                  {String(milestoneIndex + 1).padStart(2, '0')} / OUR HISTORY
                </div>
                <h3>{selectedMilestone.title}</h3>
                <p>{selectedMilestone.desc}</p>
                <div className="fbi-progress">
                  {MILESTONES.map((_, j) => (
                    <span key={j} className={j <= milestoneIndex ? 'fbi-active' : ''}></span>
                  ))}
                </div>
                <div className="fbi-timeline-controls">
                  <button
                    aria-label="Previous milestone"
                    className="fbi-arrowbtn"
                    onClick={() =>
                      setMilestoneIndex(
                        (milestoneIndex - 1 + MILESTONES.length) % MILESTONES.length
                      )
                    }
                  >
                    ←
                  </button>
                  <button
                    aria-label="Next milestone"
                    className="fbi-arrowbtn fbi-primary"
                    onClick={() =>
                      setMilestoneIndex((milestoneIndex + 1) % MILESTONES.length)
                    }
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Benefits Categories ===== */}
        <section className="fbi-categories" id="fbi-benefits-categories">
          <div className="fbi-wrap fbi-layout" ref={categoryWrapRef}>
            <div className="fbi-left">
              <span className="fbi-eyebrow">What We Cover</span>
              <h2 id="fbi-categories-heading">
                We Cover Assistance <span>Across 6 Areas</span>
              </h2>
              <p className="fbi-lead">
                We provide program details, eligibility information, state specific resources and practical guidance together to help readers understand their options.
              </p>
              <div className="fbi-progress" aria-hidden="true">
                <div
                  className="fbi-progress-fill"
                  style={{ width: `${progressWidth}%` }}
                ></div>
              </div>
              <div className="fbi-counter">
                <b>{String(activeCategory + 1).padStart(2, '0')}</b> / 06 &nbsp; · &nbsp; Explore categories
              </div>
              <div className="fbi-jump" aria-label="Jump to benefit category">
                {[
                  ['food', 'Food'],
                  ['health', 'Healthcare'],
                  ['financial', 'Financial'],
                  ['utility', 'Utilities'],
                  ['education', 'Education'],
                  ['technology', 'Technology'],
                ].map(([id, label], i) => (
                  <button
                    key={id}
                    className={activeCategory === i ? 'fbi-active' : ''}
                    onClick={() => scrollToCategory(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="fbi-scroll-col">
              <div className="fbi-rail" aria-hidden="true">
                <div
                  className="fbi-rail-progress"
                  style={{ height: `${railHeight}%` }}
                ></div>
              </div>
              {BENEFIT_CARDS.map((card, i) => (
                <article
                  key={card.id}
                  id={`fbi-${card.id}`}
                  className={`fbi-benefit${activeCategory === i ? ' fbi-active' : ''}`}
                  style={{ '--fbi-accent': card.accent }}
                  ref={(el) => (categoryRefs.current[i] = el)}
                >
                  <div className="fbi-ico">{card.icon}</div>
                  <div className="fbi-copy">
                    <span className="fbi-label">{card.label}</span>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                  <div className="fbi-action">
                    <span className="fbi-number">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <a className="fbi-arrow" href={card.href}>
                      {card.cta}
                    </a>
                  </div>
                </article>
              ))}
              <p className="fbi-hint">
                <strong>Important:</strong> Free Benefits Insider is an
                independent information resource. Program availability and
                eligibility must be confirmed through official sources.
              </p>
            </div>
          </div>
          <div className="fbi-wrap">
            <div className="fbi-bottom">
              <span>
                <strong>Need help deciding where to start?</strong> Explore
                categories or browse programs in your state.
              </span>
              <a href="/browse-benefits/">Browse benefits by state ↗</a>
            </div>
          </div>
        </section>

        {/* ===== Mission ===== */}
        <section className="fbi-band fbi-mission" id="fbi-mission">
          <div className="fbi-wrap fbi-mission-grid">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">Our Mission</div>
              <h2>
                Making Benefits
                <br />
                <span style={{ color: '#7cdce0' }}>Making Benefits Easier For Everyone</span>
              </h2>
              <p>
                Our mission is to make assistance information easier to understand and navigate. We bring relevant resources together, explain in plain language and help readers identify where to find reliable information and what steps to take next.
              </p>
            </div>
            <div className="fbi-mission-cards fbi-reveal">
              {MISSION_CARDS.map((card) => (
                <div className="fbi-mission-card" key={card.title}>
                  <span>{card.icon}</span>
                  <b>{card.title}</b>
                  <span>{card.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Research ===== */}
        <section className="fbi-band" id="fbi-research">
          <div className="fbi-wrap">
            <div className="fbi-section-heading fbi-reveal">
              <div className="fbi-eyebrow">Our Editorial Process</div>
              <h2>
                How We Research <span className="fbi-teal">And Present Information</span>
              </h2>
              <p>
                We follow a structured editorial approach to understand assistance programs. Our team check important requirements and references official sources.
              </p>
            </div>
            <div className="fbi-research-area fbi-reveal">
              <div className="fbi-research-tabs">
                {RESEARCH.map((r, i) => (
                  <button
                    key={r.label}
                    className={`fbi-research-tab${researchIndex === i ? ' fbi-active' : ''}`}
                    aria-pressed={researchIndex === i}
                    onClick={() => setResearchIndex(i)}
                  >
                    <span className="fbi-count">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <strong>{r.label}</strong>
                  </button>
                ))}
              </div>
              <div className="fbi-research-spot" aria-live="polite">
                <div className="fbi-bigico">{selectedResearch.icon}</div>
                <div>
                  <div className="fbi-eyebrow">
                    {String(researchIndex + 1).padStart(2, '0')} / EDITORIAL APPROACH
                  </div>
                  <h3>{selectedResearch.label}</h3>
                  <p>{selectedResearch.desc}</p>
                </div>
                <div className="fbi-research-bottom">
                  <span>
                    {researchIndex + 1} of {RESEARCH.length} editorial stages
                  </span>
                  <a href="/about/#fbi-research" style={{ fontWeight: 800, color: 'var(--fbi-teal)' }}>
                    Read our editorial policy ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Audiences ===== */}
        <section className="fbi-band fbi-soft-band" id="fbi-audiences">
          <div className="fbi-wrap">
            <div className="fbi-section-heading fbi-reveal">
              <div className="fbi-eyebrow">Who We Help</div>
              <h2>
                Support At Every <span className="fbi-teal">Stage Of Life</span>
              </h2>
              <p>
                Whether you&apos;re supporting a family, pursuing an education, managing a disability or planning for retirement. Our guides help you find relevant programs, understand their requirements and identify useful resources.
              </p>
            </div>
            <div className="fbi-segment fbi-reveal">
              {AUDIENCE_FILTERS.map((f) => (
                <button
                  key={f.type}
                  className={`fbi-filter${audienceFilter === f.type ? ' fbi-active' : ''}`}
                  onClick={() => setAudienceFilter(f.type)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="fbi-audience-grid">
              {filteredAudiences.map((a) => (
                <article className="fbi-audience-card" key={a.title}>
                  <i>{a.icon}</i>
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Transparency ===== */}
        <section className="fbi-band fbi-soft-band" id="fbi-transparency">
          <div className="fbi-wrap fbi-trust-grid">
            <div className="fbi-trust-card fbi-dark fbi-reveal">
              <div className="fbi-eyebrow" style={{ color: '#7edcde' }}>
What We Promise              </div>
              <h2>What We Promise</h2>
              <p>
                Free Benefits Insider is an independent information website. We are not affiliated with, endorsed by or operated by the US government or any government agency. Our role is to explain available assistance programs and help readers find relevant resources. We don’t make eligibility decisions or provide official approvals.
              </p>
              <ul className="fbi-checklist">
                {COMMITMENT_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="fbi-trust-card fbi-reveal">
              <div className="fbi-eyebrow">Our Editorial Commitment</div>
              <h3 style={{ fontSize: 24, margin: '18px 0' }}>
                Factual Information Always
              </h3>
              <p>
                We aim to make every guide informative, understandable and easy to verify. Our content distinguishes government programs from nonprofit services and private offers with links to relevant official sources whenever possible.
              </p>
              <ul className="fbi-checklist">
                {EDITORIAL_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ===== Team ===== */}
        <section className="fbi-band" id="fbi-team">
          <div className="fbi-wrap fbi-team-display">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">Our Team</div>
              <h2>
                The People Behind <span className="fbi-teal">Every Guide</span>
              </h2>
              <p>
                Behind Free Benefits Insider is a team committed to researching, writing and organizing useful assistance information. We make complex program details easy to understand for everyone.
              </p>
              <a className="fbi-btn fbi-outline" href="/about/#fbi-research">
                Our editorial approach ↗
              </a>
            </div>
            <div className="fbi-team-graphic fbi-reveal">
              <div className="fbi-profile-sheet">
                <div className="fbi-row">
                  <div className="fbi-avatar">✎</div>
                  <div>
                    <span>Editorial responsibilities</span>
                    <small>Research • Writing • Review</small>
                  </div>
                </div>
                <div className="fbi-resource-row">
                  Source research <b>✓</b>
                </div>
                <div className="fbi-resource-row">
                  Clear explanations <b>✓</b>
                </div>
                <div className="fbi-resource-row">
                  Corrections &amp; updates <b>✓</b>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Vision ===== */}
        <section className="fbi-band fbi-soft-band" id="fbi-future">
          <div className="fbi-wrap">
            <div className="fbi-section-heading fbi-reveal">
              <div className="fbi-eyebrow">Helpful Guides</div>
              <h2>
                We’ve Got More <span className="fbi-teal">Resources to Share</span>
              </h2>
              <p>
                Read our respective guides if you get stuck anywhere or at any point when applying.
              </p>
            </div>
            <div className="fbi-vision-grid fbi-reveal">
              {VISION_CARDS.map((card) => (
                <div className="fbi-vision-card" key={card.title}>
                  <span>{card.icon}</span>
                  <strong>{card.title}</strong>
                  <p>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="fbi-band" id="fbi-end">
          <div className="fbi-wrap">
            <div className="fbi-cta fbi-reveal">
              <div>
                <div className="fbi-eyebrow">Start Exploring</div>
                <h2>
                  Benefits That <span className="fbi-teal">Meets Your Needs</span>
                </h2>
                <p>
                  Get clear explanations, useful resources and practical guidance across food, healthcare, housing, education and financial assistance.
                </p>
              </div>
              <div className="fbi-buttons">
                <a className="fbi-btn" href="/find-government-benefits/">
                  Explore Government Benefits ↗
                </a>
                <a className="fbi-btn fbi-outline" href="/browse-benefits/">
                  Browse by State →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}