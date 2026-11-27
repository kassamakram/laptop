'use client';

import { useEffect, useRef, useState } from 'react';
import './about.css';

/* ===== Static Data ===== */
const MILESTONES = [
  { label: 'The Beginning', title: 'Our First Information Resources', desc: 'We began exploring ways to make assistance information easier for people to understand and access. The focus was on answering common questions and connecting visitors to useful resources.', extra: 'The starting point: accessible explanations instead of confusion.' },
  { label: 'Free Benefits Wireless', title: 'Experience Through Free Benefits Wireless', desc: 'Work on Free Benefits Wireless helped us understand common questions about wireless assistance and related opportunities, as well as the practical difficulties visitors face when researching them.', extra: 'Previous platform experience informed how we organize content.' },
  { label: 'Learning From Visitors', title: 'Listening to the Questions People Ask', desc: 'We recognized a recurring need for clearer eligibility explanations, more intuitive navigation, and better access to official application information.', extra: 'Useful information should be organized around real needs.' },
  { label: 'Free Benefits Insider', title: 'A More Organized Information Platform', desc: 'Free Benefits Insider brings assistance topics together across food, healthcare, housing, education, financial help, and technology resources—organized by topic and location.', extra: 'A new website with its own purpose and visual identity.' },
  { label: 'What Comes Next', title: 'Continuous Improvement', desc: 'We aim to keep refining the research, clarity, accessibility, and usefulness of our resources as program information changes.', extra: 'Future improvements include better state resources and helpful tools.' },
];

const RESEARCH = [
  { icon: '⌕', label: 'Researching Programs', title: 'Start with relevant sources', desc: 'We research information from relevant government agencies, assistance program administrators, and other credible sources to understand what programs offer.' },
  { icon: '☷', label: 'Understanding Requirements', title: 'Explain the conditions', desc: 'We work to explain eligibility, application instructions, documents, and important requirements in language visitors can understand.' },
  { icon: '↗', label: 'Linking to Official Sources', title: 'Make the original source findable', desc: 'Where possible, we direct readers to the agency or organization responsible for a program so they can verify the latest details.' },
  { icon: '✓', label: 'Reviewing Information', title: 'Keep important details current', desc: 'We aim to review and update articles when significant changes to program details, requirements, or application links are identified.' },
  { icon: '▤', label: 'Making It Readable', title: 'Make the next step clear', desc: 'We use headings, examples, checklists, and step-by-step structure so complicated assistance topics are easier to navigate.' },
];

const BENEFIT_CARDS = [
  { id: 'food', accent: '#008f9b', label: 'Food & nutrition', title: 'Food & Nutrition Help', desc: 'Explore SNAP, WIC, SUN Bucks, school meals and other food-assistance resources.', href: '/food-assistance/', cta: 'Explore Food Assistance ↗', icon: (<svg viewBox="0 0 24 24"><path d="M4 10h16M6 10l2 9h8l2-9M9 10V6m6 4V6M8 6c0-1 1-2 2-2s2 1 2 2m0 0c0-1 1-2 2-2s2 1 2 2" /></svg>) },
  { id: 'health', accent: '#2487b4', label: 'Healthcare support', title: 'Healthcare Coverage', desc: 'Understand Medicaid, CHIP, Medicare-related assistance and healthcare programs.', href: '/healthcare-assistance/', cta: 'Explore Healthcare ↗', icon: (<svg viewBox="0 0 24 24"><path d="M12 20s-8-4.9-8-10.3a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3C20 15.1 12 20 12 20Z" /><path d="M8 12h2l1-2 2 4 1-2h2" /></svg>) },
  { id: 'financial', accent: '#5c8c7a', label: 'Income & disability', title: 'Cash & Disability Support', desc: 'Learn about SSI, SSDI, TANF, unemployment and other financial-support routes.', href: '/financial-assistance/', cta: 'Explore Financial Help ↗', icon: (<svg viewBox="0 0 24 24"><rect height="13" rx="2" width="16" x="4" y="6" /><path d="M7 10h10M7 14h5M15 15h2" /></svg>) },
  { id: 'utility', accent: '#ce9b47', label: 'Home essentials', title: 'Utility & Energy Help', desc: 'Explore LIHEAP, energy assistance, weatherization and help with utility bills.', href: '/utility-assistance/', cta: 'Explore Utility Help ↗', icon: (<svg viewBox="0 0 24 24"><path d="M12 2 5 13h6l-1 9 9-12h-7l2-8Z" /></svg>) },
  { id: 'education', accent: '#477cbd', label: 'Learning & opportunity', title: 'Education Funding', desc: 'Explore FAFSA, Pell Grants, Head Start, childcare and educational resources.', href: '/education-assistance/', cta: 'Explore Education ↗', icon: (<svg viewBox="0 0 24 24"><path d="m3 9 9-5 9 5-9 5-9-5ZM7 12v5c3 2 7 2 10 0v-5M21 9v7" /></svg>) },
  { id: 'technology', accent: '#078f9d', label: 'Digital access', title: 'Technology Assistance', desc: 'Discover phone, internet and device resources from different types of organizations.', href: '/technology-assistance/', cta: 'Explore Technology ↗', icon: (<svg viewBox="0 0 24 24"><rect height="20" rx="2" width="10" x="7" y="2" /><path d="M10 5h4M11 19h2" /></svg>) },
];

const AUDIENCES = [
  { icon: '♧', title: 'Low-Income Families', desc: 'Food, healthcare, housing, and financial assistance guides.', types: ['family'] },
  { icon: '♡', title: 'Parents & Single Mothers', desc: 'Family support, nutrition, childcare, and educational resources.', types: ['family'] },
  { icon: '✎', title: 'Students', desc: 'Student aid, grants, scholarships, and education resources.', types: ['education'] },
  { icon: '◈', title: 'People With Disabilities', desc: 'Disability-related income, healthcare, and assistance programs.', types: ['support'] },
  { icon: '↗', title: 'Job Seekers', desc: 'Employment, workforce training, and unemployment resources.', types: ['support', 'education'] },
  { icon: '☼', title: 'Seniors', desc: 'Healthcare, food, housing, and income assistance guides.', types: ['support'] },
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

const DIFFERENCES = [
  ['Find assistance', 'Organized benefits directories'],
  ['Explore local options', 'State-by-state benefit resources'],
  ['Understand eligibility', 'Program-specific guides'],
  ['Prepare paperwork', 'Practical document checklists'],
  ['Apply correctly', 'Clear application information'],
  ['Find reliable sources', 'Links to responsible agencies'],
  ['Understand next steps', 'Renewal, status, and appeal information'],
];

const COMMITMENT_ITEMS = [
  'We do not approve benefit applications',
  'We do not distribute government benefits',
  'We do not guarantee program acceptance',
];

const EDITORIAL_ITEMS = [
  'Research available program information',
  'Explain important eligibility conditions',
  'Link to official agency resources',
  'Review and correct published information',
  'Disclose relevant commercial relationships',
];

const MISSION_CARDS = [
  { icon: '◉', title: 'Easy to understand', desc: 'Simple explanations, with important conditions made clear.' },
  { icon: '▦', title: 'Easy to navigate', desc: 'Organized benefit categories, state guides, and related resources.' },
  { icon: '✓', title: 'Practical guidance', desc: 'Application basics, document checklists, and next steps.' },
  { icon: '↗', title: 'Independent information', desc: 'We distinguish official programs from nonprofit and private offers.' },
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
                Making Government Benefits <span className="fbi-teal">Easier to Understand and Find.</span>
              </h1>
              <p>
                Finding assistance programs can be confusing. People often
                struggle to understand what is available, where to apply, which
                documents they need, and whether they may qualify.
              </p>
              <p>
                Free Benefits Insider brings government assistance, public
                benefits, healthcare, housing, education, and financial support
                resources together in one easier-to-navigate place.
              </p>
              <div className="fbi-buttons">
                <a className="fbi-btn" href="#fbi-benefits-categories">
                  Explore Government Benefits ↗
                </a>
                <a className="fbi-btn fbi-outline" href="#fbi-why">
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
          <a href="#fbi-why">Discover what drives us ↓</a>
        </div>

        {/* ===== Story ===== */}
        <section className="fbi-band" id="fbi-why">
          <div className="fbi-wrap fbi-split">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">01 / Our Journey</div>
              <h2>
                From sharing resources to <span className="fbi-teal">building something better.</span>
              </h2>
              <p>
                Our work with online assistance information platforms, including
                Free Benefits Wireless, showed us that people needed more than
                disconnected articles. They needed a clearer path to dependable
                information.
              </p>
              <div className="fbi-facts">
                <div className="fbi-fact">
                  <b>01</b>
                  <span>Clearer information</span>
                </div>
                <div className="fbi-fact">
                  <b>02</b>
                  <span>Better navigation</span>
                </div>
                <div className="fbi-fact">
                  <b>03</b>
                  <span>More useful next steps</span>
                </div>
              </div>
            </div>
            <div className="fbi-story-frame fbi-reveal">
              <div className="fbi-paper">
                <div className="fbi-eyebrow">From questions to guidance</div>
                <h3 style={{ margin: '16px 0 12px' }}>
                  People need answers they can use.
                </h3>
                <div className="fbi-line"></div>
                <div className="fbi-line"></div>
                <div className="fbi-line"></div>
                <div className="fbi-line"></div>
                <div style={{ marginTop: 15, color: 'var(--fbi-teal)', fontSize: 12, fontWeight: 800 }}>
                  Research → Explain → Connect
                </div>
              </div>
              <div className="fbi-story-capsule">
                What we learned shaped Free Benefits Insider ↗
              </div>
            </div>
          </div>
        </section>

        {/* ===== History / Timeline ===== */}
        <section className="fbi-band fbi-soft-band" id="fbi-history">
          <div className="fbi-wrap">
            <div className="fbi-section-heading fbi-reveal">
              <div className="fbi-eyebrow">02 / Our History</div>
              <h2>
                How our <span className="fbi-teal">journey evolved.</span>
              </h2>
              <p>
                Explore the key stages behind Free Benefits Insider. Select a
                milestone to see how our previous experience shaped the
                platform.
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
                <p className="fbi-small">{selectedMilestone.extra}</p>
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

        {/* ===== Recognition ===== */}
        <section className="fbi-band">
          <div className="fbi-wrap fbi-recognition">
            <div className="fbi-recognition-main fbi-reveal">
              <div className="fbi-eyebrow">03 / Previous Work &amp; Recognition</div>
              <h2>
                Experience that informs <span className="fbi-teal">what we build next.</span>
              </h2>
              <p>
                Our earlier information resources, including Free Benefits
                Wireless, helped shape our approach to organized content, clear
                guidance, and accessible resources.
              </p>
              <p>
                Verified awards or external recognition can be added here with
                the award name, issuer, year, and source link. We do not display
                unverified achievements.
              </p>
            </div>
            <div className="fbi-recognition-card fbi-reveal">
              <div className="fbi-award-icon">✧</div>
              <h3>Recognition &amp; achievements</h3>
              <p>
                Space reserved for genuine certificates, documented milestones,
                or independently verifiable recognition.
              </p>
              <span className="fbi-label">Add verified award details before publishing</span>
            </div>
          </div>
        </section>

        {/* ===== Benefits Categories ===== */}
        <section className="fbi-categories" id="fbi-benefits-categories">
          <div className="fbi-wrap fbi-layout" ref={categoryWrapRef}>
            <div className="fbi-left">
              <span className="fbi-eyebrow">What we cover</span>
              <h2 id="fbi-categories-heading">
                Information for <span>different kinds of help.</span>
              </h2>
              <p className="fbi-lead">
                Explore six core assistance categories featured on Free Benefits
                Insider. Each topic has its own eligibility information, state
                resources, and next steps.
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
              <a href="/benefits-by-state/">Browse benefits by state ↗</a>
            </div>
          </div>
        </section>

        {/* ===== Mission ===== */}
        <section className="fbi-band fbi-mission" id="fbi-mission">
          <div className="fbi-wrap fbi-mission-grid">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">05 / Our Mission</div>
              <h2>
                Clear information.
                <br />
                <span style={{ color: '#7cdce0' }}>More confident decisions.</span>
              </h2>
              <p>
                We believe finding assistance should not require expert knowledge
                of government programs or navigating dozens of complicated
                websites.
              </p>
              <p>
                Our mission is to simplify benefit information, organize useful
                resources, and help readers understand the steps to explore
                available assistance.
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
              <div className="fbi-eyebrow">06 / Research &amp; Editorial Process</div>
              <h2>
                Information should be{' '}
                <span className="fbi-teal">useful, clear, and carefully reviewed.</span>
              </h2>
              <p>
                Choose a stage below to explore how we approach researching
                programs and explaining their requirements. This is our editorial
                approach, not a claim that every program is currently available.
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
                  <h3>{selectedResearch.title}</h3>
                  <p>{selectedResearch.desc}</p>
                </div>
                <div className="fbi-research-bottom">
                  <span>
                    {researchIndex + 1} of {RESEARCH.length} editorial stages
                  </span>
                  <a href="/editorial-policy/" style={{ fontWeight: 800, color: 'var(--fbi-teal)' }}>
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
              <div className="fbi-eyebrow">07 / Who We Help</div>
              <h2>
                Resources for people with <span className="fbi-teal">different needs.</span>
              </h2>
              <p>
                Select an audience to highlight useful categories. These are
                navigation suggestions—not eligibility decisions.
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

        {/* ===== Difference ===== */}
        <section className="fbi-band" id="fbi-difference">
          <div className="fbi-wrap fbi-difference">
            <div className="fbi-reveal">
              <div className="fbi-eyebrow">08 / What Makes Us Different</div>
              <h2>
                Built around what people <span className="fbi-teal">actually need.</span>
              </h2>
              <p>
                Our goal is to make useful information easier to find—not just to
                publish more articles. Clear navigation and contextual guides
                help people understand each step.
              </p>
              <a className="fbi-btn" href="/benefits/">
                Explore our resources ↗
              </a>
            </div>
            <div className="fbi-difference-list fbi-reveal">
              {DIFFERENCES.map(([key, val]) => (
                <div className="fbi-row" key={key}>
                  <strong>{key}</strong>
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Transparency ===== */}
        <section className="fbi-band fbi-soft-band" id="fbi-transparency">
          <div className="fbi-wrap fbi-trust-grid">
            <div className="fbi-trust-card fbi-dark fbi-reveal">
              <div className="fbi-eyebrow" style={{ color: '#7edcde' }}>
                09 / Our Commitment
              </div>
              <h2>
                Independent information.{' '}
                <span style={{ color: '#85dfe0' }}>No false promises.</span>
              </h2>
              <p>
                Free Benefits Insider is not affiliated with, endorsed by, or
                operated by the U.S. government or any government agency. We help
                people explore benefits information, but we do not determine
                eligibility or provide official approval.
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
                Clarity you can trace.
                <br />
                <span className="fbi-teal">Information you can understand.</span>
              </h3>
              <p>
                We aim to distinguish government programs, nonprofit resources,
                and private offers, while directing visitors to relevant official
                sources where possible.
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
              <div className="fbi-eyebrow">10 / Our Team</div>
              <h2>
                People behind the <span className="fbi-teal">information.</span>
              </h2>
              <p>
                Our content research and editorial contributors focus on making
                complex assistance topics easier to understand. Responsibilities
                include researching sources, organizing guides, writing
                explanations, and reviewing information.
              </p>
              <p>
                Real contributor names, verified qualifications, biographies, and
                photographs should be published when available. We do not invent
                staff identities or credentials.
              </p>
              <a className="fbi-btn fbi-outline" href="/editorial-policy/">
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
                <div style={{ fontSize: 10, color: 'var(--fbi-muted)', marginTop: 16 }}>
                  Real contributor profiles can be added after verification.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Vision ===== */}
        <section className="fbi-band fbi-soft-band" id="fbi-future">
          <div className="fbi-wrap">
            <div className="fbi-section-heading fbi-reveal">
              <div className="fbi-eyebrow">11 / Looking Ahead</div>
              <h2>
                Continuously improving the way people{' '}
                <span className="fbi-teal">find assistance.</span>
              </h2>
              <p>
                Our vision is a more accessible information platform, with better
                navigation, clearer guidance, and easier-to-use tools over time.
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
                  Helpful resources start <span className="fbi-teal">with your needs.</span>
                </h2>
                <p>
                  From food assistance to healthcare, housing, financial support,
                  and education, explore information and find official resources
                  to help with your next steps.
                </p>
              </div>
              <div className="fbi-buttons">
                <a className="fbi-btn" href="/benefits/">
                  Explore Government Benefits ↗
                </a>
                <a className="fbi-btn fbi-outline" href="/benefits-by-state/">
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