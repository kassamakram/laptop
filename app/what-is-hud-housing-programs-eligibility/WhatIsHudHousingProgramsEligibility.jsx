// components/WhatIsHudHousingProgramsEligibility.jsx
"use client";
import './what-is-hud-housing-programs-eligibility.css';

import { useEffect, useRef, useState } from "react";

const PROGRAMS = [
  {
    title: "1. Public Housing",
    body: (
      <>
        <p>
          Public housing provides affordable rental homes to low income families,
          seniors and people with disabilities. These homes include apartments or
          single family houses depending on what is available in the area.
        </p>
        <p>
          Local Public Housing Agencies (PHAs) manage these properties and handle
          applications. Tenants usually pay rent based on their household income
          and applicable deductions. So this makes public housing a useful option
          for people who need a stable place to live.
        </p>
      </>
    ),
  },
  {
    title: "2. Housing Choice Voucher Program (Section 8)",
    body: (
      <>
        <p>
          The Housing Choice Voucher Program is commonly known as Section 8. It
          lets low income households rent homes in the private market. Eligible
          tenants often look for an apartment or house from a participating
          private landlord in this case.
        </p>
        <p>
          The housing agency pays part of the approved rent directly to the
          landlord. And the tenant pays the remaining required amount. However,
          rental property must meet the program&apos;s housing standards and the
          landlord must agree to participate.
        </p>
        <p>
          This program gives families more flexibility in choosing where they
          want to live. But finding a landlord who accepts vouchers can take
          time.
        </p>
      </>
    ),
  },
  {
    title: "3. Project Based Rental Assistance (PBRA)",
    body: (
      <>
        <p>
          Project Based Rental Assistance helps eligible tenants pay rent at
          specific apartment buildings that have HUD supported rental agreements.
          Unlike Section 8 vouchers, this assistance is connected to property
          rather than the person renting it.
        </p>
        <p>
          Residents who qualify can live in these participating properties and
          pay reduced rent based on program&apos;s rules. However, if a tenant
          moves to another apartment that does not participate in the program
          then rental assistance doesn&apos;t move with them. This option may
          suit people who are comfortable living in a particular apartment
          community and want affordable monthly rent.
        </p>
      </>
    ),
  },
  {
    title: "4. Section 202 Supportive Housing",
    body: (
      <>
        <p>
          Section 202 is a HUD program that helps low income seniors find
          affordable rental housing. It is for older adults aged 62 and above who
          have limited income and need a safe place to live.
        </p>
        <p>
          Participating apartment communities offer affordable homes and
          residents generally pay rent based on their adjusted income. Some
          properties also connect residents with services such as housekeeping,
          transportation and help with daily activities. These services can make
          it easier for seniors to live independently.
        </p>
      </>
    ),
  },
  {
    title: "5. Section 811 Supportive Housing",
    body: (
      <>
        <p>
          Section 811 helps very low income adults with disabilities access
          affordable rental housing. The program supports housing developments
          that offer accessible living spaces and connections to supportive
          services.
        </p>
        <p>
          Residents get support for independent living and everyday needs. These
          include assistance with transportation, healthcare access or other
          community based support.. This program is suitable for adults with
          disabilities who need affordable housing and would benefit from
          additional support.
        </p>
      </>
    ),
  },
  {
    title: "6. HOME Investment Partnerships Program (HOME)",
    body: (
      <>
        <p>
          The HOME Investment Partnerships Program helps local and state
          governments increase supply of affordable housing. HUD provides funding
          to these communities which is used to build new homes, repair existing
          properties or support affordable rental.
        </p>
        <p>
          Some local governments also use HOME funds to provide rental assistance
          sometimes. The exact support depends on how the local community uses
          its funding. If you are looking for affordable housing through this
          program then contact your local housing department. They can tell you
          if HOME funded rental assistance is available in your area.
        </p>
      </>
    ),
  },
  {
    title: "7. Housing Opportunities for Persons With AIDS (HOPWA)",
    body: (
      <>
        <p>
          HOPWA provides housing support to low income people living with HIV/AIDS
          and their families. It aims to help them maintain stable housing while
          managing their health and other daily needs. Assistance may include
          help with monthly rent, short term housing costs or transitional
          housing depending on local program availability.
        </p>
        <p>
          Some programs also help eligible households with utility
          payments.People interested in this assistance can contact local HOPWA
          providers to learn about available services and application
          requirements.
        </p>
      </>
    ),
  },
  {
    title: "8. Congregate Housing Services Program (CHSP)",
    body: (
      <>
        <p>
          The Congregate Housing Services Program supports older adults and
          people with disabilities who need help with daily activities. Services
          may include meal preparation, housekeeping, personal assistance and
          transportation.
        </p>
        <p>
          However, CHSP is a limited program. HUD has not funded new grant
          applications under this program since 1995 though some existing grants
          have received extensions. Therefore, it may not be a widely available
          option for people currently searching for affordable housing.
        </p>
      </>
    ),
  },
];

const APPLICATION_STEPS = [
  {
    title: "Find a Housing Program:",
    text: "Decide if you want to apply for public housing, Section 8 or another assistance program.",
  },
  {
    title: "Contact Your Local PHA:",
    text: "Visit the HUD's PHA directory to find a housing agency near you.",
  },
  {
    title: "Complete Application:",
    text: "Fill out the application form and provide details about your household, income and current living situation.",
  },
  {
    title: "Submit Required Documents:",
    text: "Collect and then submit the requested documents. They usually ask for identification, income records and other documents..",
  },
  {
    title: "Wait for Review:",
    text: "The agency will check your information and determine if you meet program requirements.",
  },
  {
    title: "Check Your Application Status:",
    text: "If you qualify but no housing is available then you may be placed on the waiting list. Keep your contact information updated so you don't miss any notices.",
  },
];

const FAQS = [
  {
    q: "1. Is there an age limit for applying for HUD housing?",
    a: "Most HUD housing programs do not have a general age requirement. However, programs like Section 202 are specifically for seniors aged 62 and above.",
  },
  {
    q: "2. How often do I need to report my income to HUD?",
    a: "Most housing programs require tenants to report income changes and complete periodic income reviews. The exact schedule depends on the program.",
  },
  {
    q: "3. Does HUD housing allow pets?",
    a: "Pet rules depend on property and housing programs. Some properties allow pets with certain restrictions while assistance animals are covered by separate fair housing protections.",
  },
  {
    q: "4. What happens if my HUD housing application is rejected?",
    a: "You should receive information about the decision and your review or appeal rights. Contact the housing agency to understand the reason and next steps.",
  },
];

export default function WhatIsHudHousingProgramsEligibility() {
  const [query, setQuery] = useState("");
  const [checks, setChecks] = useState(() =>
    APPLICATION_STEPS.map(() => false)
  );
  const [shareStatus, setShareStatus] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [readingPct, setReadingPct] = useState(0);
  const [activeSection, setActiveSection] = useState("introduction");

  const sectionRefs = useRef({});

  const filteredPrograms = PROGRAMS.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase().trim())
  );

  const completedCount = checks.filter(Boolean).length;
  const progressPct = (completedCount / checks.length) * 100;

  const allOpenRef = useRef({}); // optional tracking if needed

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const pct = Math.max(
        0,
        Math.min(
          100,
          Math.round(
            (window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight)) *
              100
          )
        )
      );
      setReadingPct(pct);
      setShowTop(window.scrollY > 500);

      const ids = [
        "introduction",
        "who-is-eligible-for-hud-housing",
        "what-are-the-different-hud-housing-programs",
        "how-much-rent-do-you-pay-in-hud-housing",
        "how-to-apply-for-hud-housing-programs",
        "conclusion",
        "faqs",
      ];
      let active = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) active = id;
      }
      setActiveSection(active);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleToggle = (i) => {
    setChecks((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  const handleReset = () => setChecks(APPLICATION_STEPS.map(() => false));

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    if (window.location.protocol === "file:") {
      setShareStatus("Share the downloaded HTML file.");
      return;
    }
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus("Link copied.");
      } else {
        setShareStatus("Copy the URL from your browser.");
      }
    } catch (e) {
      if (e.name !== "AbortError") {
        setShareStatus("Copy the URL from your browser.");
      }
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  const tocItems = [
    { id: "introduction", label: "Introduction" },
    { id: "who-is-eligible-for-hud-housing", label: "Who Is Eligible for HUD Housing?" },
    {
      id: "what-are-the-different-hud-housing-programs",
      label: "What Are the Different HUD Housing Programs?",
    },
    {
      id: "how-much-rent-do-you-pay-in-hud-housing",
      label: "How Much Rent Do You Pay in HUD Housing?",
    },
    {
      id: "how-to-apply-for-hud-housing-programs",
      label: "How to Apply for HUD Housing Programs?",
    },
    { id: "conclusion", label: "Conclusion" },
    { id: "faqs", label: "FAQs" },
  ];

  const tocLinks = (
    <>
      {tocItems.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={activeSection === item.id ? "hh-active" : ""}
          aria-current={activeSection === item.id ? "location" : undefined}
        >
          {item.label}
        </a>
      ))}
    </>
  );

  return (
    <div className="hh-root">
      <a className="hh-skip" href="#article">
        Skip to article
      </a>

      <main className="hh-wrap">
        <nav className="hh-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>›</span>
          <a href="/blog/">Blog</a>
          <span>›</span>
          <span aria-current="page">HUD Housing</span>
        </nav>

        <section className="hh-hero">
          <div className="hh-hero-photo">
            <img
              src="/assets/what-is-hud-housing-programs-eligibility.webp"
              alt="A family walking toward homes in a residential neighborhood"
              width="1600"
              height="819"
            />
          </div>
        </section>

        <div className="hh-article-meta">
          <span>Updated: Dec 30, 2026</span>
          <div className="hh-actions">
            <button className="hh-tool" type="button" onClick={handleShare}>
              ↗ Share article
            </button>
            <button className="hh-tool" type="button" onClick={handlePrint}>
              Print guide
            </button>
          </div>
          <span className="hh-share-status" role="status">
            {shareStatus}
          </span>
        </div>

        <div className="hh-layout">
          <article className="hh-article" id="article">
            <details className="hh-mobile-toc">
              <summary>On this page</summary>
              <nav className="hh-toc">{tocLinks}</nav>
            </details>

            <section id="introduction" className="hh-intro">
              <p>
                The US Department of Housing and Urban Development (HUD) is a
                federal agency that makes housing more affordable and
                accessible. Having a house is truly a luxury in this economy and
                finding affordable housing for low income families, seniors and
                people with disabilities is not easy.
              </p>
              <p>
                Therefore, HUD supports different housing programs that help
                eligible individuals and families pay rent or find affordable
                places to live. However, this housing is not just one program.
                It includes several options such as public housing and Section
                8.
              </p>
              <p>
                Every program has its own eligibility rules, income limits and
                application process. Some programs serve low income families
                while others focus on seniors or people with disabilities.
                We&apos;ll explain different HUD housing programs, who can
                qualify and how much rent you may need to pay in this guide.
              </p>
            </section>

            <section
              className="hh-section hh-who-is-eligible-for-hud-housing"
              id="who-is-eligible-for-hud-housing"
            >
              <h2>Who Is Eligible for HUD Housing?</h2>
              <p>
                HUD housing is mainly available to low income individuals and
                families who need help finding affordable rental homes. However,
                eligibility depends on housing program, household income, family
                size and other requirements.
              </p>
              <p>
                You may qualify for HUD housing if you meet following general
                conditions:
              </p>
              <ul className="hh-eligibility-grid">
                <li>Low-income individuals and families</li>
                <li>Older adults especially those aged 62 and above</li>
                <li>People with disabilities</li>
                <li>US citizens and eligible non citizens.</li>
                <li>
                  Households meeting income limits of respective program
                </li>
              </ul>

              <h3>What Are the Income Limits for HUD Housing?</h3>
              <p>
                HUD does not have one fixed income limit for everyone. Instead
                it sets income limits based on Area Median Income (AMI) which
                varies by location and household size. The main income
                categories include:
              </p>

              <ul className="hh-income-bands">
                <li style={{ "--hh-pct": "30%" }}>
                  <div className="hh-band-track" aria-hidden="true">
                    <span />
                  </div>
                  <div>
                    <strong>Extremely low income</strong>: Household income at
                    or below 30% of the area&apos;s median income (or applicable
                    federal poverty threshold whichever is higher).
                  </div>
                </li>
                <li style={{ "--hh-pct": "50%" }}>
                  <div className="hh-band-track" aria-hidden="true">
                    <span />
                  </div>
                  <div>
                    <strong>Very low income:</strong> Household income at or
                    below 50% of area&apos;s median income.
                  </div>
                </li>
                <li style={{ "--hh-pct": "80%" }}>
                  <div className="hh-band-track" aria-hidden="true">
                    <span />
                  </div>
                  <div>
                    <strong>Low income</strong>: Household income at or below
                    80% of area&apos;s median income.
                  </div>
                </li>
              </ul>

              <p>
                For example, Section 8 vouchers generally target very low income
                households while public housing can accept households within
                applicable low income limits. Some programs give priority to
                people with extremely low incomes.
              </p>
            </section>

            <section
              className="hh-section hh-what-are-the-different-hud-housing-programs"
              id="what-are-the-different-hud-housing-programs"
            >
              <h2>What Are the Different HUD Housing Programs?</h2>
              <p>
                HUD supports several housing programs to help people find
                affordable places to live. Some programs offer rental homes at
                lower rates while others help tenants pay rent in privately
                owned properties.
              </p>
              <p>Here are main HUD housing programs and how they work:</p>

              <div className="hh-program-controls">
                <label className="hh-search">
                  <span aria-hidden="true">⌕</span>
                  <input
                    id="program-search"
                    type="search"
                    placeholder="Find a housing program…"
                    aria-label="Search housing programs"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .querySelectorAll(
                        ".hh-programs details.hh-program:not([hidden])"
                      )
                      .forEach((d) => (d.open = true));
                  }}
                >
                  Expand all
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .querySelectorAll(
                        ".hh-programs details.hh-program:not([hidden])"
                      )
                      .forEach((d) => (d.open = false));
                  }}
                >
                  Collapse all
                </button>
                <span className="hh-count" role="status">
                  {filteredPrograms.length} of {PROGRAMS.length} programs
                </span>
              </div>

              <div className="hh-programs">
                {filteredPrograms.map((p, i) => (
                  <details key={i} className="hh-program" open>
                    <summary>
                      <h3>{p.title}</h3>
                    </summary>
                    <div className="hh-program-body">{p.body}</div>
                  </details>
                ))}
              </div>
              {filteredPrograms.length === 0 && (
                <p className="hh-no-results">No matching programs.</p>
              )}
            </section>

            <section
              className="hh-section hh-rent-section"
              id="how-much-rent-do-you-pay-in-hud-housing"
            >
              <h2>How Much Rent Do You Pay in HUD Housing?</h2>
              <p>
                HUD housing is not always free. In most rental assistance
                programs, tenants pay a portion of their household income toward
                rent. Then the program covers the remaining approved amount.
              </p>
              <p className="hh-rent-emphasis">
                Tenants commonly pay around 30% of their adjusted monthly income
                toward rent and utilities for public housing and Section 8.
                However, the exact amount depends on household income,
                deductions, family size and program rules.
              </p>
              <p>
                Some programs may use different rent calculations. Your local
                Public Housing Agency (PHA) can explain how much you may need to
                pay based on your financial situation.
              </p>
            </section>

            <section
              className="hh-section hh-apply-section"
              id="how-to-apply-for-hud-housing-programs"
            >
              <h2>How to Apply for HUD Housing Programs?</h2>
              <p>
                You can apply for HUD housing through your local Public Housing
                Agency (PHA) or participating housing provider. Follow these
                steps to get started:
              </p>

              <div className="hh-progress-control">
                <div className="hh-progress-track">
                  <span style={{ width: `${progressPct}%` }} />
                </div>
                <span role="status">
                  {completedCount} of {checks.length} completed
                </span>
                <button type="button" onClick={handleReset}>
                  Reset
                </button>
              </div>

              <ol className="hh-application">
                {APPLICATION_STEPS.map((step, i) => (
                  <li key={i} className={checks[i] ? "hh-done" : ""}>
                    <label>
                      <input
                        type="checkbox"
                        checked={checks[i]}
                        onChange={() => handleToggle(i)}
                        aria-label={`Mark step ${i + 1} complete`}
                      />
                      <span>
                        <strong>{step.title}</strong> {step.text}
                      </span>
                    </label>
                  </li>
                ))}
              </ol>

              <p className="hh-apply-note">
                HUD housing applications are generally free. So avoid anyone
                asking for money to guarantee approval or move you up in the
                waiting list.
              </p>
            </section>

            <section className="hh-section hh-conclusion" id="conclusion">
              <h2>Conclusion</h2>
              <p>
                HUD housing provides several options for low income families,
                seniors and people with disabilities who need affordable places
                to live. Programs like public housing, Section 8 and Section 202
                help eligible people reduce their rental costs.
              </p>
              <p>
                However, each program has its own income limits, eligibility
                rules and application process. If you need housing assistance
                then start by checking programs available in your area and
                contacting your local PHA. Make sure you understand requirements
                and keep your documents ready before applying.
              </p>
            </section>

            <section className="hh-section hh-faqs" id="faqs">
              <h2>FAQs</h2>
              {FAQS.map((f, i) => (
                <details key={i} className="hh-faq">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </section>
          </article>

          <aside className="hh-sidebar" aria-label="Article navigation">
            <div className="hh-toc-title">On this page</div>
            <nav className="hh-toc">{tocLinks}</nav>
            <div className="hh-sidebar-bottom">
              <span>Reading progress</span>
              <strong>{readingPct}%</strong>
            </div>
          </aside>
        </div>
      </main>

    
    </div>
  );
}