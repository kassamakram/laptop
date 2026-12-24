// MedicaidExplainedEligibilityCoverage.jsx
'use client';

import { useEffect, useRef } from 'react';
import './medicaid-explained-eligibility-coverage.css';

export default function MedicaidExplained() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const byId = (id) => root.querySelector(`#${id}`);
    const controller = new AbortController();
    const { signal } = controller;

    const allLinks=[...root.querySelectorAll('.toc a')],sections=[byId('introduction'),...root.querySelectorAll('.article-section')];function reading(){const doc=document.documentElement;const end=doc.scrollHeight-innerHeight;const pct=Math.max(0,Math.min(100,Math.round(scrollY/Math.max(1,end)*100)));byId('header-meter').style.width=pct+'%';byId('read-progress').textContent=pct+'%';let active=sections[0];for(const s of sections){if(s.getBoundingClientRect().top<140)active=s;}allLinks.forEach(a=>{const selected=a.getAttribute('href')==='#'+active.id;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}window.addEventListener('scroll',reading,{passive:true,signal});window.addEventListener('resize',reading,{signal});reading();
    root.querySelectorAll('.mobile-toc a').forEach(a=>a.addEventListener('click',()=>root.querySelector('.mobile-toc').open=false,{signal}));
    root.querySelectorAll('.table-shell').forEach(shell=>{const input=shell.querySelector('input'),rows=[...shell.querySelectorAll('tbody tr')],count=shell.querySelector('.table-count');const empty=shell.querySelector('.no-match');function filter(){const q=input.value.toLowerCase().trim();let shown=0;rows.forEach(r=>{const ok=r.textContent.toLowerCase().includes(q);r.hidden=!ok;if(ok)shown++});count.textContent=shown+' of '+rows.length+' rows';empty.hidden=shown!==0;}input.addEventListener('input',filter,{signal});shell.querySelector('.clear-filter').addEventListener('click',()=>{input.value='';filter();input.focus()},{signal});filter()});
    const boxes=[...root.querySelectorAll('.application-steps input')];function stepProgress(){const n=boxes.filter(x=>x.checked).length;boxes.forEach(x=>x.closest('li').classList.toggle('done',x.checked));root.querySelector('.completion-fill').style.width=(100*n/boxes.length)+'%';byId('step-progress').textContent=n+' of '+boxes.length+' completed'}boxes.forEach(x=>x.addEventListener('change',stepProgress,{signal}));byId('reset-steps').addEventListener('click',()=>{boxes.forEach(x=>x.checked=false);stepProgress()},{signal});stepProgress();
    byId('print').addEventListener('click',()=>window.print(),{signal});let printState=[];window.addEventListener('beforeprint',()=>{printState=[...root.querySelectorAll('.faq')].map(d=>d.open);root.querySelectorAll('.faq').forEach(d=>d.open=true);root.querySelectorAll('tbody tr').forEach(r=>r.hidden=false)},{signal});window.addEventListener('afterprint',()=>{root.querySelectorAll('.faq').forEach((d,i)=>d.open=printState[i]);root.querySelectorAll('.table-search input').forEach(i=>i.dispatchEvent(new Event('input')))},{signal});
    byId('share').addEventListener('click',async()=>{const status=byId('share-status');if(location.protocol==='file:'){status.textContent='Share the downloaded HTML file.';return}try{if(navigator.share){await navigator.share({title:document.title,url:location.href});status.textContent=''}else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);status.textContent='Link copied.'}else{status.textContent='Copy the URL from your browser.'}}catch(e){if(e.name!=='AbortError')status.textContent='Copy the URL from your browser.'}},{signal});

    return () => controller.abort();
  }, []);

  return (
    <div className="me-page" ref={rootRef}>
      <a href="#article" className="skip">Skip to article</a>
      <div className="reading-meter" aria-hidden="true">
        <span id="header-meter"></span>
      </div>
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">
            Home
          </a>
          <span>
            ›
          </span>
          <a href="/blog/">
            Blog &amp; Guides
          </a>
          <span>
            ›
          </span>
          <span aria-current="page">
            Medicaid Explained: Eligibility, Coverage &amp; How to Apply
          </span>
        </nav>
        <section className="hero">
          <div className="hero-copy">
            <div>
              <div className="hero-rule"></div>
              <h1>
                {"Medicaid Explained: Eligibility, Coverage & How to Apply"}
              </h1>
            </div>
          </div>
          <div className="hero-img">
            <img alt="Two women reviewing paperwork together at a table" width={1350} height={900} src="/assets/medicaid-explained-eligibility-coverage.webp" />
          </div>
        </section>
        <div className="hero-meta">
          <span>
            Free Benefits Insider
          </span>
          <div className="tools">
            <button className="tool" type="button" id="share">
              ↗   Share article
            </button>
            <button className="tool" type="button" id="print">
              Print guide
            </button>
          </div>
          <span className="share-status" role="status" id="share-status"></span>
        </div>
        <div className="layout">
          <aside className="sidebar" aria-label="Article navigation">
            <div className="toc-heading">
              On this page
            </div>
            <nav className="toc">
              <a href="#introduction">
                Introduction
              </a>
              <a href="#how-does-medicaid-differ-from-medicare">
                How Does Medicaid Differ from Medicare?
              </a>
              <a href="#who-qualifies-for-medicaid">
                Who Qualifies for Medicaid?
              </a>
              <a href="#what-are-the-income-limits-for-medicaid-in-2026">
                What Are the Income Limits for Medicaid in 2026?
              </a>
              <a href="#what-are-the-benefits-of-medicaid">
                What are the Benefits of Medicaid?
              </a>
              <a href="#how-to-apply-for-medicaid-in-2026">
                How to Apply for Medicaid in 2026?
              </a>
              <a href="#conclusion">
                Conclusion
              </a>
              <a href="#faqs">
                FAQs
              </a>
            </nav>
            <div className="read-progress">
              <span>
                Reading progress
              </span>
              <strong id="read-progress">
                0%
              </strong>
            </div>
          </aside>
          <article className="article" id="article">
            <details className="mobile-toc">
              <summary>
                On this page
              </summary>
              <nav className="toc">
                <a href="#introduction">
                  Introduction
                </a>
                <a href="#how-does-medicaid-differ-from-medicare">
                  How Does Medicaid Differ from Medicare?
                </a>
                <a href="#who-qualifies-for-medicaid">
                  Who Qualifies for Medicaid?
                </a>
                <a href="#what-are-the-income-limits-for-medicaid-in-2026">
                  What Are the Income Limits for Medicaid in 2026?
                </a>
                <a href="#what-are-the-benefits-of-medicaid">
                  What are the Benefits of Medicaid?
                </a>
                <a href="#how-to-apply-for-medicaid-in-2026">
                  How to Apply for Medicaid in 2026?
                </a>
                <a href="#conclusion">
                  Conclusion
                </a>
                <a href="#faqs">
                  FAQs
                </a>
              </nav>
            </details>
            <div className="intro" id="introduction">
              <p>
                Medicaid can be confusing especially when it comes to income limits, savings and property rules. Many people wonder how much they can earn and still qualify for coverage. Others are unsure if money in their bank accounts or assets they own can affect their eligibility.
              </p>
              <p>
                Online discussions can make things even harder. Some information is outdated while other answers leave out important details. That's why we've compiled this guide to explain Medicaid in simple terms. You'll learn who can qualify, how income limits work and why rules differ from one state to another.
              </p>
              <p>
                We'll also cover CHIP, Medicaid expansion and non expansion states and differences between MAGI and non-MAGI eligibility. If these terms seem confusing then this guide will help you understand them step by step.
              </p>
            </div>
            <section className="article-section how-does-medicaid-differ-from-medicare" id="how-does-medicaid-differ-from-medicare">
              <h2>
                How Does Medicaid Differ from Medicare?
              </h2>
              <p>
                Medicaid is often confused with Medicare but two programs serve different groups. Medicaid mainly helps people who meet certain income and other eligibility requirements. Medicare on the other hand mainly provides health coverage to people aged 65 and older. Plus, some younger people with qualifying disabilities or medical conditions.
              </p>
            </section>
            <section className="article-section who-qualifies-for-medicaid" id="who-qualifies-for-medicaid">
              <h2>
                Who Qualifies for Medicaid?
              </h2>
              <p>
                Medicaid eligibility depends on several factors including your income, age, family size, disability status and state rules. The program uses two main methods to determine if someone qualifies:
              </p>
              <ol className="method-list">
                <li>
                  <strong>
                    MAGI Medicaid:
                  </strong>
                  {" Uses Modified Adjusted Gross Income to check financial eligibility. It generally covers children, pregnant women, parents and other adults."}
                </li>
                <li>
                  <strong>
                    Non-MAGI Medicaid:
                  </strong>
                  {" Uses different financial rules and may consider factors such as age, disability and long term care needs. It generally covers older adults and people with disabilities."}
                </li>
              </ol>
              <p>
                Both categories have different eligibility requirements, income calculations and asset rules. We'll discuss how each one works next.
              </p>
              <div className="comparison">
                <div className="compare-card magi">
                  <h3>
                    MAGI Medicaid
                  </h3>
                  <p>
                    MAGI stands for Modified Adjusted Gross Income. This Medicaid category mainly uses your income and household size to decide if you qualify. It generally covers:
                  </p>
                  <ul className="check-list">
                    <li>
                      Adults under 65
                    </li>
                    <li>
                      Children
                    </li>
                    <li>
                      Parents
                    </li>
                    <li>
                      Pregnant women
                    </li>
                  </ul>
                  <p>
                    One important thing to know is that MAGI Medicaid does not count your savings, investments or property when checking financial eligibility. So having money in a bank account does not automatically disqualify you.
                  </p>
                </div>
                <div className="compare-card non">
                  <h3>
                    Non-MAGI Medicaid
                  </h3>
                  <p>
                    Non-MAGI Medicaid is for people who qualify based on factors such as age, disability, blindness or long term care needs. It generally includes:
                  </p>
                  <ul className="check-list">
                    <li>
                      Seniors aged 65 and older
                    </li>
                    <li>
                      People with disabilities
                    </li>
                    <li>
                      People needing nursing home care
                    </li>
                  </ul>
                  <p>
                    This category may consider both your income and assets. These can include savings and investments depending on rules and certain types of property.
                  </p>
                </div>
              </div>
              <h3>
                Can You Get Medicaid If You Don't Have Children?
              </h3>
              <p>
                Yes, having children is not a requirement in every state. Your eligibility mainly depends on where you live and how much you earn.
              </p>
              <p>
                Adults under 65 can generally qualify based on their income even if they don't have children in Medicaid expansion states. The income limit is usually 138% of the Federal Poverty Level (FPL). This is roughly 22,025 per year for a single person. However, the exact amount changes with annual federal poverty guidelines.
              </p>
              <p>
                However, rules are different in non expansion states. These states have more limited eligibility categories. Coverage is generally available to:
              </p>
              <ul className="check-list">
                <li>
                  Children
                </li>
                <li>
                  Pregnant women
                </li>
                <li>
                  Parents with very low income
                </li>
                <li>
                  Seniors
                </li>
                <li>
                  People with disabilities
                </li>
              </ul>
              <p>
                So many adults without children cannot qualify based on low income alone as a result. The 10 non-expansion states in 2026 are:
              </p>
              <ol className="state-grid">
                <li>
                  Alabama
                </li>
                <li>
                  Florida
                </li>
                <li>
                  Georgia
                </li>
                <li>
                  Kansas
                </li>
                <li>
                  Mississippi
                </li>
                <li>
                  South Carolina
                </li>
                <li>
                  Tennessee
                </li>
                <li>
                  Texas
                </li>
                <li>
                  Wisconsin
                </li>
                <li>
                  Wyoming
                </li>
              </ol>
              <h3>
                Are There Any Work Requirements for Medicaid in 2026?
              </h3>
              <p>
                Yes, new federal law passed in 2025 introduces work requirements for some Medicaid members. Most states must start these rules by January 1, 2027 but some may begin earlier.
              </p>
              <p>
                Adults aged 19 to 64 who receive Medicaid through expansion must complete at least 80 hours of approved activities each month under these rules.
              </p>
              <p>
                You can meet this requirement by:
              </p>
              <ul className="check-list">
                <li>
                  Working in a paid job.
                </li>
                <li>
                  Doing community service
                </li>
                <li>
                  Joining an approved work program
                </li>
                <li>
                  Attending school at least half time
                </li>
                <li>
                  Combining different approved activities to reach 80 hours.
                </li>
              </ul>
              <p>
                Some people do not have to follow these rules. The exemptions generally include:
              </p>
              <ul className="check-list">
                <li>
                  Pregnant women and certain postpartum women
                </li>
                <li>
                  Parents or caregivers of children aged 13 or younger
                </li>
                <li>
                  People who care for someone with disability
                </li>
                <li>
                  Former foster care youth under age 26.
                </li>
                <li>
                  American Indians and Alaska Natives.
                </li>
                <li>
                  People with certain health conditions or medical needs
                </li>
              </ul>
              <p>
                These rules do not apply to everyone who receives Medicaid. Check your state's Medicaid website to learn about the start date, work rules and exemptions.
              </p>
            </section>
            <section className="article-section what-are-the-income-limits-for-medicaid-in-2026" id="what-are-the-income-limits-for-medicaid-in-2026">
              <h2>
                What Are the Income Limits for Medicaid in 2026?
              </h2>
              <p>
                Medicaid uses different financial rules for MAGI and non MAGI applicants. MAGI Medicaid mainly looks at your income and household size. Non MAGI Medicaid may also check your savings, investments and other assets.Let's look at income limits for both categories.
              </p>
              <h3>
                Income Limits for MAGI Medicaid in Expansion States (2026)
              </h3>
              <p>
                Most Medicaid expansion states use an income limit of 138% of FPL for adults. Your household size determines the exact limit. The 2026 income limits for 48 contiguous states and Washington DC are:
              </p>
              <div className="table-shell">
                <div className="table-controls">
                  <label className="table-search">
                    <span aria-hidden="true">
                      ⌕
                    </span>
                    <input type="search" aria-label="Search this table" placeholder="Find a row…" />
                  </label>
                  <button className="clear-filter" type="button">
                    Clear
                  </button>
                  <span className="table-count" aria-live="polite"></span>
                </div>
                <div className="table-scroll" tabIndex={0} role="region" aria-label="Income limit table">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">
                          <strong>
                            Household Size
                          </strong>
                        </th>
                        <th scope="col">
                          <strong>
                            138% FPL (Annual Limit) 48 States
                          </strong>
                        </th>
                        <th scope="col">
                          <strong>
                            Alaska 138% Limit
                          </strong>
                        </th>
                        <th scope="col">
                          <strong>
                            Hawaii 138% Limit
                          </strong>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          1 Person
                        </th>
                        <td>
                          $22,025
                        </td>
                        <td>
                          $27,531
                        </td>
                        <td>
                          $25,337
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          2 People
                        </th>
                        <td>
                          $29,864
                        </td>
                        <td>
                          $37,329
                        </td>
                        <td>
                          $34,348
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          3 People
                        </th>
                        <td>
                          $37,702
                        </td>
                        <td>
                          $47,127
                        </td>
                        <td>
                          $43,360
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          4 People
                        </th>
                        <td>
                          $45,540
                        </td>
                        <td>
                          $56,925
                        </td>
                        <td>
                          $52,371
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          5 People
                        </th>
                        <td>
                          $53,378
                        </td>
                        <td>
                          $66,723
                        </td>
                        <td>
                          $61,382
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Each Extra Person
                        </th>
                        <td>
                          +$7,838
                        </td>
                        <td>
                          +$9,798
                        </td>
                        <td>
                          +$9,011
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="no-match" hidden>
                  No matching rows.
                </div>
              </div>
              <p>
                These amounts are annual reference limits. Medicaid usually checks your current monthly income when you apply.
              </p>
              <h3>
                Income Limits for Non-MAGI Medicaid in 2026
              </h3>
              <p>
                Non-MAGI Medicaid covers people who qualify because of age, blindness, disability or long term care needs. This category has two main groups:
              </p>
              <ul className="">
                <li>
                  <strong>
                    ABD Medicaid:
                  </strong>
                  {" Covers aged, blind and disabled people who live in community."}
                </li>
                <li>
                  <strong>
                    LTC Medicaid
                  </strong>
                  : Helps people who need long term care such as nursing home services or other ongoing support.
                </li>
              </ul>
              <p>
                Both groups follow different income and asset rules. Some states also allow applicants to qualify through a spend down program if their income exceeds the standard limit.
              </p>
              <p className="sub-table-title">
                <strong>
                  Income Limits for ABD Medicaid
                </strong>
              </p>
              <p>
                ABD Medicaid uses different income limits across states. Some states follow the federal SSI payment rate while others set higher limits. The federal SSI payment rates are:
              </p>
              <div className="table-shell">
                <div className="table-controls">
                  <label className="table-search">
                    <span aria-hidden="true">
                      ⌕
                    </span>
                    <input type="search" aria-label="Search this table" placeholder="Find a row…" />
                  </label>
                  <button className="clear-filter" type="button">
                    Clear
                  </button>
                  <span className="table-count" aria-live="polite"></span>
                </div>
                <div className="table-scroll" tabIndex={0} role="region" aria-label="Income limit table">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">
                          <strong>
                            State / Category
                          </strong>
                        </th>
                        <th scope="col">
                          <strong>
                            Individual Limit (Monthly)
                          </strong>
                        </th>
                        <th scope="col">
                          <strong>
                            Couple Limit (Monthly)
                          </strong>
                        </th>
                        <th scope="col">
                          <strong>
                            Notes
                          </strong>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Federal Base Standard States
                        </th>
                        <td>
                          $994
                        </td>
                        <td>
                          $1,491
                        </td>
                        <td>
                          100% FBR
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          California (Medi-Cal)
                        </th>
                        <td>
                          $1,801
                        </td>
                        <td>
                          $2,433
                        </td>
                        <td>
                          138% FPL
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          New York
                        </th>
                        <td>
                          $1,836
                        </td>
                        <td>
                          $2,490
                        </td>
                        <td>
                          138% FPL
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Illinois
                        </th>
                        <td>
                          $1,304
                        </td>
                        <td>
                          $1,762
                        </td>
                        <td>
                          100% FPL
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          North Carolina
                        </th>
                        <td>
                          $1,305
                        </td>
                        <td>
                          $1,761
                        </td>
                        <td>
                          100% FPL
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Virginia
                        </th>
                        <td>
                          $1,084
                        </td>
                        <td>
                          $1,463
                        </td>
                        <td>
                          FPL plus $20 unearned disregard
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Florida / Texas
                        </th>
                        <td>
                          $994
                        </td>
                        <td>
                          $1,491
                        </td>
                        <td>
                          100% FBR
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="no-match" hidden>
                  No matching rows.
                </div>
              </div>
              <p>
                These amounts are federal SSI benefit rates not universal Medicaid income limits. Some states use different standards or offer higher income limits.
              </p>
              <p className="sub-table-title">
                <strong>
                  Income Limits for LTC Medicaid
                </strong>
              </p>
              <p>
                Many states use an income limit equal to 300% of FBR for people who need long term care. Below are income limits for LTC in some states:
              </p>
              <div className="table-shell">
                <div className="table-controls">
                  <label className="table-search">
                    <span aria-hidden="true">
                      ⌕
                    </span>
                    <input type="search" aria-label="Search this table" placeholder="Find a row…" />
                  </label>
                  <button className="clear-filter" type="button">
                    Clear
                  </button>
                  <span className="table-count" aria-live="polite"></span>
                </div>
                <div className="table-scroll" tabIndex={0} role="region" aria-label="Income limit table">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">
                          <strong>
                            State
                          </strong>
                        </th>
                        <th scope="col">
                          <strong>
                            Nursing Home Income Limit
                          </strong>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          California
                        </th>
                        <td>
                          No set limit (Share of Cost applies)
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          New York
                        </th>
                        <td>
                          $1,836 / month
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Illinois
                        </th>
                        <td>
                          $1,304 / month
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Virginia
                        </th>
                        <td>
                          $1,084 / month
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Maryland
                        </th>
                        <td>
                          Cost of care in facility
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Connecticut
                        </th>
                        <td>
                          Spend-down (Medically Needy)
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Washington
                        </th>
                        <td>
                          $2,982 / month
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="no-match" hidden>
                  No matching rows.
                </div>
              </div>
            </section>
            <section className="article-section what-are-the-benefits-of-medicaid" id="what-are-the-benefits-of-medicaid">
              <h2>
                What are the Benefits of Medicaid?
              </h2>
              <p>
                Medicaid covers a wide range of healthcare services though exact coverage depends on your state. Federal rules require every state to provide certain basic benefits. Here are main services Medicaid covers:
              </p>
              <ul className="benefit-grid">
                <li>
                  Mandatory Medicaid benefits
                </li>
                <li>
                  Inpatient hospital services
                </li>
                <li>
                  Outpatient hospital services
                </li>
                <li>
                  Federally qualified health center services
                </li>
                <li>
                  Laboratory and X-ray services
                </li>
                <li>
                  Family planning services
                </li>
                <li>
                  Nurse midwife services
                </li>
                <li>
                  Nursing facility services
                </li>
                <li>
                  Home health services
                </li>
                <li>
                  Physician services
                </li>
                <li>
                  Rural health clinic services
                </li>
                <li>
                  Certified pediatric + family nurse practitioner services
                </li>
                <li>
                  Freestanding birth center services
                </li>
                <li>
                  Transportation to medical care
                </li>
                <li>
                  Tobacco cessation counseling for pregnant women
                </li>
              </ul>
            </section>
            <section className="article-section how-to-apply-for-medicaid-in-2026" id="how-to-apply-for-medicaid-in-2026">
              <h2>
                How to Apply for Medicaid in 2026?
              </h2>
              <p>
                You can easily apply for Medicaid but it still has few steps. So you just have to follow this step by step guide to apply for Medicaid:
              </p>
              <div className="application-tools">
                <div className="completion">
                  <div className="completion-fill"></div>
                </div>
                <span id="step-progress" aria-live="polite">
                  0 of 5 completed
                </span>
                <button id="reset-steps" type="button">
                  Reset
                </button>
              </div>
              <ol className="application-steps">
                <li>
                  <span className="step-num">
                    01
                  </span>
                  <label>
                    <input type="checkbox" aria-label="Mark step 1 complete" />
                    <span>
                      <strong>
                        Review Requirements
                      </strong>
                      : Check your state's rules to find out if you meet the income and other eligibility conditions.
                    </span>
                  </label>
                </li>
                <li>
                  <span className="step-num">
                    02
                  </span>
                  <label>
                    <input type="checkbox" aria-label="Mark step 2 complete" />
                    <span>
                      <strong>
                        Get Your Paperwork Ready:
                      </strong>
                      {" Keep your identification, income records, Social Security number and address details handy. You may need financial records if your application falls under non-MAGI rules."}
                    </span>
                  </label>
                </li>
                <li>
                  <span className="step-num">
                    03
                  </span>
                  <label>
                    <input type="checkbox" aria-label="Mark step 3 complete" />
                    <span>
                      <strong>
                        Send Your Application:
                      </strong>
                      {" Complete application through your state's Medicaid website or HealthCare.gov. You can also apply by phone or get help from the local enrollment office."}
                    </span>
                  </label>
                </li>
                <li>
                  <span className="step-num">
                    04
                  </span>
                  <label>
                    <input type="checkbox" aria-label="Mark step 4 complete" />
                    <span>
                      <strong>
                        Check Your Application Status:
                      </strong>
                      {" The state agency will review your details and contact you if it needs more information. You will receive a letter or notice with the final decision."}
                    </span>
                  </label>
                </li>
                <li>
                  <span className="step-num">
                    05
                  </span>
                  <label>
                    <input type="checkbox" aria-label="Mark step 5 complete" />
                    <span>
                      <strong>
                        Select Health Plan:
                      </strong>
                      {" If your state uses managed care then you may need to choose a health plan after enrollment."}
                    </span>
                  </label>
                </li>
              </ol>
              <p>
                Medicaid members must complete renewals to keep their coverage. Watch for notices from your state and respond by the given deadline.
              </p>
            </section>
            <section className="article-section conclusion" id="conclusion">
              <h2>
                Conclusion
              </h2>
              <p>
                Medicaid provides affordable healthcare to millions of Americans who meet its eligibility rules. However, qualifying for coverage depends on several factors. These include your income, household size, age and state of residence. So understanding the difference between MAGI and non-MAGI Medicaid can help you identify which rules apply to you.
              </p>
              <p>
                You should also check your state's income limits, covered services and application requirements before applying. Since each state manages its own program, rules may differ depending on where you live. Review the latest state guidelines to understand your options.
              </p>
            </section>
            <section className="article-section faqs" id="faqs">
              <h2>
                FAQs
              </h2>
              <details className="faq">
                <summary>
                  1. Can I have private insurance and Medicaid at the same time?
                </summary>
                <p>
                  Yes, you may qualify for both. Medicaid can sometimes pay costs that your private insurance does not cover.
                </p>
              </details>
              <details className="faq">
                <summary>
                  2. Can I use Medicaid in another state?
                </summary>
                <p>
                  Medicaid usually covers care within the state where you enrolled. Emergency treatment may be covered when you travel to another state.
                </p>
              </details>
              <details className="faq">
                <summary>
                  3. Does Medicaid cover dental and vision care for adults?
                </summary>
                <p>
                  Coverage depends on your state. Some states offer adult dental and vision benefits while others provide limited services.
                </p>
              </details>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
