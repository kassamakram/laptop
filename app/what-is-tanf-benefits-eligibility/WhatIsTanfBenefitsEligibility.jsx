// app/what-is-tanf/WhatIsTanfBenefitsEligibility.jsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import './what-is-tanf-benefits-eligibility.css';

const TOC_SECTIONS = [
  { id: 'what-is-tanf', label: 'What is TANF?' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'income-guidelines', label: 'Income guidelines' },
  { id: 'illinois-income', label: 'Illinois income limits' },
  { id: 'work-requirements', label: 'Work requirements' },
  { id: 'monthly-payments', label: 'Monthly payments' },
  { id: 'benefits', label: 'TANF benefits' },
  { id: 'payment-methods', label: 'Receiving benefits' },
  { id: 'apply', label: 'How to apply' },
  { id: 'state-links', label: 'State application links' },
  { id: 'conclusion', label: 'Conclusion' },
  { id: 'faqs', label: 'FAQs' },
];

const STATE_ROWS = [
  ['Alabama', 'Alabama Family Assistance Program', 'MyAlabama.gov', '(334) 242-1310'],
  ['Alaska', 'Alaska Temporary Assistance Program', 'myAlaska.gov', '(800) 478-7778'],
  ['Arizona', 'Arizona Cash Assistance', 'Department of Economic Security', '(855) 432-7587'],
  ['Arkansas', 'Transitional Employment Assistance (TEA).', 'Access Arkansas', '(855) 372-1084'],
  ['California', 'CalWORKS', 'BenefitsCal', '(916) 651-8848'],
  ['Colorado', 'Colorado Works', 'Colorado PEAK', '(800) 536-5298'],
  ['Connecticut', 'Temporary Family Assistance (TFA)', 'ConneCT', '(855) 6-CONNECT (1-855-626-6632)'],
  ['Delaware', 'TANF', 'Delaware ASSIST', '(302) 255-9500'],
  ['District of Columbia', 'DC TANF', 'Apply for Benefits', '(202) 671-4200'],
  ['Florida', 'Florida Temporary Cash Assistance', 'TCA', '(850) 300-4323'],
  ['Georgia', 'Georgia TANF', 'Georgia Gateway', '(877) 423-4746'],
  ['Hawaii', 'Hawaii TANF', 'Benefit, Employment and Support Services Division', '(855) 643-1643'],
  ['Idaho', 'Temporary Assistance for Families in Idaho (TAFI)', 'TAFI', '(877) 456-1233'],
  ['Illinois', 'Illinois TANF', 'Cash, SNAP & Medical Assistance', '(800) 843-6154'],
  ['Indiana', 'Indiana TANF', 'DFR Programs and Services', '(800) 403-0864'],
  ['Iowa', 'Iowa Family Investment Program (FIP)', 'Iowa Department of Health & Human Services', '(800) 972-2017'],
  ['Missouri', 'Missouri TANF', 'Apply for Temporary Assistance', '(855) 373-4636'],
  ['Washington', 'TANF Washington Program', 'Washington Connection', '(877) 501-2233'],
  ['Oregon', 'Oregon TANF', 'Oregon DHS Benefits and Assistance', '(503) 945-5600'],
];

const INCOME_LIMITS_2027 = [
  ['1', '$664', '$457', '$264', '$1,330', '$513', 'N/A'],
  ['2', '$789', '$618', '$304', '$1,804', '$513', '$3,655'],
  ['3', '$963', '$778', '$344', '$2,277', '$513', '$4,118'],
  ['4', '$1,143', '$938', '$392', '$2,750', '$513', '$4,575'],
  ['5', '$1,296', '$1,099', '$440', '$3,224', '$513', '$5,037'],
  ['6', '$1,495', '$1,259', '$488', '$3,697', '$513', '$5,500'],
  ['7', '$1,692', '$1,420', '$536', '$4,170', '$513', '$5,955'],
  ['8', '$1,851', '$1,580', '$584', '$4,644', '$513', '$6,421'],
  ['9', '$2,023', '$1,740', '$632', '$5,118', '$513', '$6,883'],
  ['10', '$2,184', '$1,901', '$680', '$5,592', '$513', '$7,344'],
];

const TEXAS_INCOME = [
  ['1', '$64', '$78', '—'],
  ['2', '$92', '$163', '$125'],
  ['3', '$130', '$188', '$206'],
  ['4', '$154', '$226', '$231'],
  ['5', '$198', '$251', '$268'],
];

const ILLINOIS_INCOME = [
  ['1', '$350', '$466', '$199', '$665'],
  ['2', '$473', '$631', '$271', '$902'],
  ['3', '$598', '$797', '$342', '$1,139'],
  ['4', '$722', '$963', '$412', '$1,375'],
  ['5', '$846', '$1,128', '$484', '$1,612'],
];

const INDIANA_PAYMENTS = [
  ['1', '$248', '$248'],
  ['2', '$409', '$409'],
  ['3', '$513', '$513'],
  ['4', '$617', '$617'],
  ['5', '$721', '$721'],
  ['6', '$825', '$825'],
  ['7', '$929', '$929'],
  ['8', '$1,033', '$1,033'],
  ['9', '$1,137', '$1,137'],
  ['10', '$1,241', '$1,241'],
];

const CALIFORNIA_PAYMENTS = [
  ['1', '$824 / $747', '$784 / $708'],
  ['2', '$1,058 / $947', '$1,005 / $900'],
  ['3', '$1,338 / $1,196', '$1,270 / $1,135'],
  ['4', '$1,607 / $1,441', '$1,525 / $1,370'],
  ['5', '$1,883 / $1,689', '$1,790 / $1,606'],
];

const TEXAS_PAYMENTS = [
  ['1', '$132', '$162', '—'],
  ['2', '$191', '$336', '$257'],
  ['3', '$267', '$388', '$425'],
  ['4', '$319', '$466', '$477'],
  ['5', '$409', '$517', '$553'],
];

const BENEFIT_TYPES = [
  ['1. Monthly Cash Assistance', 'TANF provides eligible families with cash payments to cover their everyday expenses. Families may use this money for basic needs such as food, rent, utility bills, transportation, diapers and baby formula.'],
  ['2. Employment and Job Training', 'Some states offer employment services to help TANF recipients find work and become financially independent. These services may include vocational training, resume preparation, job search workshops and job placement support.'],
  ['3. Childcare Assistance', 'There are states that provide childcare subsidies to eligible TANF families. They help parents pay for daycare or other approved childcare services while they work or participate in job training.'],
  ['4. Behavioral Health Services', 'Certain state TANF programs connect families with mental health counseling and substance use treatment. These services help recipients address personal challenges that may affect their ability to work or care for their families.'],
  ['5. College and Tuition Assistance', 'Some TANF programs help people pay for higher education or professional training. For example, Washington, DC offers TAPIT which provides financial support for approved college degree and certificate programs.'],
];

const PAYMENT_SCHEDULES = [
  ['Monthly Schedule:', 'Some states issue TANF payments at the beginning of each month. For example, Oregon generally distributes benefits on the first day. If the scheduled date falls on a holiday or non business day then the payment schedule may change.'],
  ['Based on Case Number:', 'Some states use the recipient\u2019s case number to decide when benefits are deposited. In Pennsylvania payment dates work according to case number.'],
  ['Based on Social Security Number:', 'North Carolina uses last digits of recipient\u2019s Social Security number to set their payment schedule. This means households may receive benefits on different dates.'],
  ['Different Dates Throughout Month:', 'Florida uses a scheduled payment system and sends benefits on different dates rather than on one fixed day for everyone.'],
];

const APPLY_STEPS = [
  ['1', 'Find Your State\u2019s TANF Program', 'Visit official human services or social services websites for your state. Look for its TANF, cash assistance or family assistance application page.'],
  ['2', 'Create an Online Account:', 'If your state accepts online applications then open its benefits portal and create an account (if required). You may need to provide basic details to register and verify your identity.'],
  ['3', 'Complete Application Form:', 'Enter requested information about your household, children, income and other requested details. Review form carefully and select cash assistance or TANF if the portal lets you apply for multiple programs.'],
  ['4', 'Submit Required Documents:', 'Your state may ask you to provide documents to confirm information in your application. These may include:'],
  ['5', 'Complete Eligibility Interview:', 'Some states require an interview with a caseworker before making a decision. You may be asked additional questions about your family\u2019s financial situation and need for assistance.'],
  ['6', 'Check Your Application Status:', 'Make sure to save your confirmation or reference number after submitting your application. Log in to your state benefits account to check for updates, respond to requests for additional information and view eligibility decisions.'],
];

const APPLY_DOCUMENTS = [
  'Proof of identity and state residency',
  'Social Security numbers',
  'Recent pay stubs or other income records',
  'Rent or utility expense information',
  'Children\u2019s birth certificates or other age and relationship records',
];

const FAQS = [
  ['Is TANF the Same as Food Stamps?', 'No. TANF provides cash assistance to eligible families while food stamps (SNAP) help pay for groceries. They are separate programs but you may qualify for both.'],
  ['Do You Have to Pay Back TANF Benefits?', 'Generally no. TANF benefits are not loans so eligible families usually do not have to repay them. However, states may recover certain overpayments or incorrect payments.'],
  ['Can I Get TANF and SNAP at the Same Time?', 'Yes. You can receive both TANF and SNAP if you meet the eligibility requirements for each program. Receiving one does not automatically qualify you for the other.'],
  ['Can I Apply for TANF Without a Job?', 'Yes. You can apply even if you are unemployed. However, eligible adults may need to meet work or employment-related requirements set by their state.'],
  ['Does TANF qualify you for Medicaid?', 'Many families who receive TANF also qualify for Medicaid, but you must apply and meet your state\u2019s Medicaid rules.'],
];

function renderFaqAnswer(question, answer) {
  if (question === 'Does TANF qualify you for Medicaid?') {
    return (
      <>
        Many families who receive TANF also qualify for{' '}
        <a href="/medicaid-explained-eligibility-coverage/">Medicaid</a>, but you
        must apply and meet your state&rsquo;s Medicaid rules.
      </>
    );
  }

  return answer;
}

export default function WhatIsTanfBenefitsEligibility() {
  const [activeId, setActiveId] = useState('what-is-tanf');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => {
      let current = 'what-is-tanf';
      for (const sec of TOC_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= 110) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STATE_ROWS;
    return STATE_ROWS.filter((row) =>
      `${row[0]} ${row[1]} ${row[2]} ${row[3]}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="tanfPage" id="top">
      <div className="tanfWrap">
        <div className="tanfBreadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true"> / </span>
          <a href="/blog/">Blog &amp; Guides</a>
          <span aria-hidden="true"> / </span>
          <strong>TANF Benefits</strong>
        </div>

        <div className="tanfHero">
          <div className="tanfHeroCopy">
            <div className="tanfHeroLabel">TANF benefits</div>
            <h1 className="tanfHeroTitle">
              What Is TANF? Benefits, Eligibility, Income Limits &amp; How to Apply
            </h1>
          </div>
          <img
            className="tanfHeroPhoto"
            src="/assets/what-is-tanf-benefits-eligibility.webp"
            alt="Mother and child reviewing an application together at home"
          />
        </div>

        <div className="tanfByline">
          <span className="tanfBylineAuthor">Free Benefits Insider · Updated Jan 2, 2027</span>
          <a href="#apply">How to apply →</a>
        </div>

        <div className="tanfLayout">
          <aside className="tanfToc">
            <div className="tanfTocTitle">On this page</div>
            <nav className="tanfTocNav" aria-label="Table of contents">
              {TOC_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`tanfTocLink${activeId === sec.id ? ' active' : ''}`}
                  aria-current={activeId === sec.id ? 'location' : undefined}
                >
                  {sec.label}
                </a>
              ))}
            </nav>
            <a className="tanfTocBack" href="#top">
              Back to top ↑
            </a>
          </aside>

          <article className="tanfArticle">
            <div className="tanfIntro">
              <p>
                Temporary Assistance for Needy Families (TANF) is a federally
                funded program that helps low income families manage financial
                difficulties. It provides temporary cash aid and other support so
                they can cover essential needs. Some states also offer job
                training and employment services to help parents find work and
                become financially independent.
              </p>
              <p>
                However, TANF benefits are not the same across the country. Each
                state sets its own income limits, eligibility rules, payment
                amounts and application process. The type of assistance you
                receive also depends on where you live and your family&apos;s
                circumstances.
              </p>
              <p>
                So we will explain what TANF is, who qualifies and what benefits
                it offers in detail in this guide. You are also going to learn
                about how much financial assistance you can get and when payments
                arrive.
              </p>
            </div>

            <section className="tanfSection tanfPale" id="what-is-tanf">
              <h2 className="tanfH2">What Is Temporary Assistance for Needy Families?</h2>
              <p>
                TANF is a federally funded program managed by the Department of
                Health and Human Services (HHS). The Administration for Children
                and Families (ACF) which operates under HHS also oversees programs
                at the federal level.
              </p>
              <p>
                TANF provides funding to all 50 states, the District of Columbia,
                US territories and federally recognized tribal governments.
                However, each state and tribal government manages its own program.
                TANF may cover the following basic household expenses:
              </p>
              <ul className="tanfChecklist">
                <li>Food and groceries</li>
                <li>Clothing and personal care items</li>
                <li>
                  Rent and{' '}
                  <a href="https://freebenefitsinsider.com/what-is-hud-housing-programs-eligibility/">
                    housing costs
                  </a>
                </li>
                <li>Utility bills such as electricity and heating</li>
                <li>Household goods and furniture</li>
                <li>Transportation expenses</li>
                <li>Phone services</li>
                <li>Laundry and other household needs</li>
                <li>Other essential living expenses</li>
              </ul>
            </section>

            <section className="tanfSection" id="eligibility">
              <h2 className="tanfH2">How Do I Qualify For TANF?</h2>
              <p>To qualify for TANF cash assistance, you generally must:</p>
              <ul className="tanfChecklist">
                <li>
                  Have a child under 18 living with you (or under 19 if they are a
                  full-time high school student), or be pregnant
                </li>
                <li>Have income and resources below your state&apos;s limits</li>
                <li>
                  Be a US citizen or qualified immigrant (many qualified
                  immigrants must wait five years)
                </li>
                <li>Live in the state where you apply</li>
                <li>Provide Social Security numbers for household members</li>
                <li>Meet your state&apos;s work and child support cooperation rules</li>
              </ul>

              <h3 className="tanfH3">Property and Resource Limits</h3>
              <p>
                TANF does not have a single resource limit for the entire country.
                Each state sets its own rules for how much money or property a
                family can own and still qualify for assistance. Countable
                resources may include cash, bank accounts, savings, stocks and
                certain types of property.
              </p>
              <p>
                Below are the countable property and resource limits which are
                effective from Jan 1, 2027:
              </p>
              <ul className="tanfChecklist">
                <li>$1,000 in Georgia, Texas and Alaska</li>
                <li>Arizona $2,000</li>
                <li>$3,000 in Arkansas</li>
                <li>California $13,000</li>
                <li>Michigan $15,000</li>
                <li>Massachusetts $5000</li>
              </ul>
              <p>
                But there are states that do not have any strict resource limits.
                These include:
              </p>
              <ul className="tanfChecklist">
                <li>Alabama</li>
                <li>Colorado</li>
                <li>Hawaii</li>
                <li>Illinois</li>
                <li>Louisiana</li>
                <li>Maryland</li>
                <li>Ohio</li>
                <li>Virginia</li>
              </ul>
            </section>

            <section className="tanfSection" id="income-guidelines">
              <h2 className="tanfH2">Income Guidelines for TANF</h2>
              <p>
                TANF income limits vary by state. You need to have low income and
                meet other program requirements to qualify. Each state decides
                which income sources count and what deductions applicants can
                claim. So countable income may include:
              </p>
              <ul className="tanfChecklist">
                <li>Wages and salaries</li>
                <li>Self-employment earnings</li>
                <li>Child support payments</li>
                <li>Social Security benefits</li>
                <li>Dividends and interest</li>
                <li>Royalties and other income sources</li>
              </ul>
              <p>
                Property and savings are not considered income. However, some
                states also review certain assets when deciding if a family
                qualifies for TANF. So they may exclude specific payments from
                their income calculations and sometimes from family&apos;s
                earnings. So here&apos;s what is generally deducted:
              </p>
              <ul className="tanfChecklist">
                <li>A portion of earned income</li>
                <li>Child care or dependent care expenses</li>
                <li>Certain child support payments</li>
              </ul>
              <p>
                But these income limits, exclusions and deductions depend on your
                state&apos;s TANF rules.
              </p>

              <h3 className="tanfH3">Maximum Monthly Income Limits for TANF in 2027</h3>
              <p>
                The following table shows income standards for initial TANF
                eligibility in five states and the District of Columbia. The
                applicable limit depends on family size and each state&apos;s
                calculation method. Below are income limits for TANF effective as
                of 2027:
              </p>

              <div className="tanfTableShell">
                <div
                  className="tanfTableScroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Scrollable comparison table"
                >
                  <table className="tanfTable tanfCols7">
                    <thead>
                      <tr>
                        <th scope="col">Family size</th>
                        <th scope="col">District of Columbia (Gross earnings)</th>
                        <th scope="col">Indiana (Gross income)</th>
                        <th scope="col">Alabama (Net payment)</th>
                        <th scope="col">Arizona (100% FPL needy family)</th>
                        <th scope="col">Arkansas (TEA net limit)</th>
                        <th scope="col">Alaska (185% need standard)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {INCOME_LIMITS_2027.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                All amounts are monthly. N/A means the Alaska adult included
                standard does not begin with one person household.
              </p>

              <h4 className="tanfH4">What is TEA Net Limit?</h4>
              <p>
                TEA stands for Transitional Employment Assistance, Arkansas&apos;s
                TANF cash assistance program. The TEA net limit is income limit
                used to determine if a household qualifies for TEA after
                applicable deductions and income exclusions. It is not the same as
                the gross income limit.
              </p>
              <p>
                The official income eligibility standard is $513 per month
                regardless of family size for Arkansas. So the state compares
                countable unearned income plus net earned income (after allowed
                deductions) against this amount.
              </p>

              <h3 className="tanfH3">Income Limits of TANF in Texas</h3>
              <p>
                Below are maximum income limits for TANF in Texas for different
                cases:
              </p>

              <div className="tanfTableShell">
                <div
                  className="tanfTableScroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Scrollable comparison table"
                >
                  <table className="tanfTable tanfCols4">
                    <thead>
                      <tr>
                        <th scope="col">Family Size</th>
                        <th scope="col">Child-only Cases</th>
                        <th scope="col">Home with 1 Parent / Caretaker</th>
                        <th scope="col">Home with 2 Parents / Caretakers</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TEXAS_INCOME.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section className="tanfSection" id="illinois-income">
              <h2 className="tanfH2">Illinois TANF Income Limits for 2027</h2>
              <p>
                Illinois uses different payment standards for child only cases and
                households receiving assistance for both adult and child. It also
                applies an IED when calculating countable earnings.
              </p>
              <p>
                The following table shows payment amounts, deduction and
                approximate gross earned income limits at application.
              </p>

              <div className="tanfTableShell">
                <div
                  className="tanfTableScroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Scrollable comparison table"
                >
                  <table className="tanfTable tanfCols5">
                    <thead>
                      <tr>
                        <th scope="col">Household size</th>
                        <th scope="col">Child only payment</th>
                        <th scope="col">Adult and child payment</th>
                        <th scope="col">Initial Employment Deduction (IED)</th>
                        <th scope="col">Approx. gross earned income limit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ILLINOIS_INCOME.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                These limits have been effective from October 1, 2026 and remain
                in effect for 2027.
              </p>
            </section>

            <section className="tanfSection tanfPale" id="work-requirements">
              <h2 className="tanfH2">What Are the TANF Work Requirements?</h2>
              <p>
                TANF encourages parents to find work, build job skills and become
                financially independent. If you receive TANF cash then you may
                need to take part in approved work activities. Your state will
                explain which activities you must complete and how many hours you
                need each week.
              </p>

              <h3 className="tanfH3">How Many Hours Do You Need to Work?</h3>
              <p>
                Federal TANF rules set the following weekly work participation
                standards:
              </p>
              <ul className="tanfChecklist">
                <li>30 hours per week for most single parent families.</li>
                <li>
                  35 hours per week for two parent families that do not receive
                  federally funded child care.
                </li>
                <li>
                  55 hours per week for two parent families receiving federally
                  funded child care with some exceptions.
                </li>
              </ul>
              <p>
                Single mothers who receive TANF also have to meet work
                requirements. However, the rules provide a lower federal hour
                standard for single parents caring for children under 6. For
                example:
              </p>
              <ul className="tanfChecklist">
                <li>
                  If your youngest child is under 6 then you need to work 20
                  hours per week
                </li>
                <li>
                  If your children are 6 or older then the general standard is 30
                  hours per week.
                </li>
                <li>
                  If you are caring for a baby under 12 months then you are exempt
                  from working for up to 12 months.
                </li>
              </ul>

              <h3 className="tanfH3">Who is Exempt From TANF Work?</h3>
              <p>TANF has exceptions for some people including:</p>
              <ul className="tanfChecklist">
                <li>Disabled</li>
                <li>Caregiver of the disabled</li>
                <li>
                  Single parents caring for a child under 12 months (state option)
                </li>
                <li>People with a serious mental or physical health condition</li>
                <li>Pregnant women</li>
                <li>Older adults (in some states)</li>
              </ul>

              <h3 className="tanfH3">What Work Activities Count?</h3>
              <p>
                You may not need to have a regular full time job to meet TANF work
                requirements. States often approve several activities that help
                you prepare for employment including:
              </p>
              <ul className="tanfChecklist">
                <li>Working in a paid job</li>
                <li>Participating in subsidized employment</li>
                <li>Receiving on the job training</li>
                <li>Searching for job or attending job readiness programs</li>
                <li>Completing vocational training</li>
                <li>Taking job related skills classes</li>
                <li>Participating in community service</li>
                <li>
                  Attending high school or GED program if you do not have a
                  diploma
                </li>
              </ul>
              <p>
                Your caseworker can explain which activities count toward your
                required hours.
              </p>
            </section>

            <section className="tanfSection" id="monthly-payments">
              <h2 className="tanfH2">How Much Does TANF Pay Monthly in 2027?</h2>
              <p>
                TANF cash assistance varies by state, household size and family
                circumstances. Some states also use different payment rates
                depending on if the parent is included or the household qualifies
                for an exemption. Here are the monthly payment amounts for a few
                states:
              </p>
              <ul className="tanfChecklist">
                <li>
                  <strong>Alabama</strong>: Maximum TANF cash benefits in Alabama
                  are $344 per month for a family of three
                </li>
                <li>
                  <strong>Florida</strong>: Standard monthly TANF payments range
                  from $180 to $426 for families of 1 to 5 in Florida.
                </li>
              </ul>

              <h3 className="tanfH3">Indiana TANF Monthly Payments</h3>
              <p>
                Indiana provides the same maximum payment standard for recipient
                parents or caregivers and child only cases. The amount increases
                with the size of the assistance group.
              </p>

              <div className="tanfTableShell">
                <div
                  className="tanfTableScroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Scrollable comparison table"
                >
                  <table className="tanfTable tanfCols3">
                    <thead>
                      <tr>
                        <th scope="col">Group size</th>
                        <th scope="col">Recipient parent/ caretaker</th>
                        <th scope="col">Children only</th>
                      </tr>
                    </thead>
                    <tbody>
                      {INDIANA_PAYMENTS.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <h3 className="tanfH3">California CalWORKs Monthly Payments</h3>
              <p>
                California&apos;s CalWORKs (TANF) program uses different payment
                limits for Region 1 and Region 2. The amount also depends on if
                the household is exempt or non exempt.
              </p>

              <div className="tanfTableShell">
                <div
                  className="tanfTableScroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Scrollable comparison table"
                >
                  <table className="tanfTable tanfCols3">
                    <thead>
                      <tr>
                        <th scope="col">Family size</th>
                        <th scope="col">Region 1 (Exempt / Non exempt)</th>
                        <th scope="col">Region 2 (Exempt / Non exempt)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CALIFORNIA_PAYMENTS.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                These are the updated payment amounts effective October 1, 2026.
              </p>

              <h3 className="tanfH3">Texas TANF Cash Assistance</h3>
              <p>
                Texas sets different monthly payment standards for child only
                households, families with one parent and two parents. Below is
                maximum cash assistance for different conditions:
              </p>

              <div className="tanfTableShell">
                <div
                  className="tanfTableScroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Scrollable comparison table"
                >
                  <table className="tanfTable tanfCols4">
                    <thead>
                      <tr>
                        <th scope="col">Family size</th>
                        <th scope="col">Child only</th>
                        <th scope="col">1 parent/caretaker</th>
                        <th scope="col">2 parents/caretakers</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TEXAS_PAYMENTS.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                These are the updated payment amounts effective October 1, 2026.
              </p>
            </section>

            <section className="tanfSection tanfApplication" id="benefits">
              <h2 className="tanfH2">What Benefits Does TANF Provide in 2027?</h2>
              <p>
                The TANF program offers several types of support to eligible
                low-income families. Here are main types of assistance generally
                available:
              </p>

              <div className="tanfStepList">
                {BENEFIT_TYPES.map(([title, desc]) => (
                  <div className="tanfStep" key={title}>
                    <h3 className="tanfStepTitle">{title}</h3>
                    <p className="tanfStepDesc">{desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="tanfSection" id="payment-methods">
              <h2 className="tanfH2">How Do You Receive TANF Benefits?</h2>
              <p>
                TANF cash is usually transferred through an{' '}
                <a href="https://freebenefitsinsider.com/snap-ebt-what-it-is/">
                  Electronic Benefits Transfer
                </a>{' '}
                (EBT) card, direct deposit or state issued payment method. Most
                states load TANF payments onto an EBT card as{' '}
                <strong>cash EBT</strong> benefits, which you can use at ATMs and
                stores.
              </p>
              <p>
                You can also choose a direct deposit which sends the money to your
                bank account. Plus, a few states still offer paper checks. The
                available payment methods and deposit dates depend on the
                state&apos;s TANF program.
              </p>

              <h3 className="tanfH3">When Are TANF Benefits Deposited?</h3>
              <p>
                TANF does not have one nationwide payment date. Each state follows
                its own deposit schedule. Your payment may depend on the date of
                the month, your case number or last digits of your SSN. Here are 4
                ways of how states schedule TANF payments:
              </p>
              <ul className="tanfChecklist">
                {PAYMENT_SCHEDULES.map(([title, desc]) => (
                  <li key={title}>
                    <strong>{title}</strong> {desc}
                  </li>
                ))}
              </ul>

              <h3 className="tanfH3">How Long Can You Receive TANF Benefits?</h3>
              <p>
                TANF assistance is not available indefinitely. Federal rules
                generally set a five year lifetime limit for families receiving
                cash benefits if they have adults in assistance. However, some
                states have shorter limits and certain families may qualify for
                additional time because of difficult circumstances. Child only
                cases also follow different rules.
              </p>
            </section>

            <section className="tanfSection tanfApplication" id="apply">
              <h2 className="tanfH2">How to Apply for TANF Online</h2>
              <p>
                You can apply for TANF through your state&apos;s benefits website.
                Follow these steps to apply:
              </p>

              <ol className="tanfSteps">
                {APPLY_STEPS.slice(0, 4).map(([num, title, desc]) => (
                  <li key={num} data-number={num}>
                    <strong>{title}</strong> {desc}
                  </li>
                ))}
              </ol>

              <ul className="tanfChecklist">
                {APPLY_DOCUMENTS.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>

              <ol className="tanfSteps" start={5}>
                {APPLY_STEPS.slice(4).map(([num, title, desc]) => (
                  <li key={num} data-number={num}>
                    <strong>{title}</strong> {desc}
                  </li>
                ))}
              </ol>

              <p>
                TANF applications are free, so watch out for{' '}
                <a href="https://freebenefitsinsider.com/scam/">
                  <strong>benefits scams</strong>
                </a>{' '}
                that charge a fee.
              </p>

              <h3 className="tanfH3">How Long Does It Take To Get Approved For TANF</h3>
              <p>
                TANF approval times vary by state but most applications are
                processed within 30 to 45 days. Delays may occur if documents are
                missing or additional eligibility checks are needed.
              </p>
            </section>

            <section className="tanfSection" id="state-links">
              <h2 className="tanfH2">State by State Links to Apply for TANF</h2>
              <p>
                Here are application links and phone numbers for selected states
                in US:
              </p>

              <div className="tanfTableShell">
                <div className="tanfTableControls">
                  <label htmlFor="state-filter">Search states</label>
                  <input
                    id="state-filter"
                    type="search"
                    placeholder="Search…"
                    autoComplete="off"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <span aria-live="polite">
                    {filteredStates.length}{' '}
                    {filteredStates.length === 1 ? 'state' : 'states'}
                  </span>
                </div>

                <div
                  className="tanfTableScroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Scrollable comparison table"
                >
                  <table className="tanfTable tanfCols4">
                    <thead>
                      <tr>
                        <th scope="col">State</th>
                        <th scope="col">TANF Program Name</th>
                        <th scope="col">General Benefits Link</th>
                        <th scope="col">General Info Phone</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStates.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredStates.length === 0 && (
                  <p className="tanfEmpty">No matching states.</p>
                )}
              </div>
            </section>

            <section className="tanfSection tanfDark" id="conclusion">
              <h2 className="tanfH2">Conclusion</h2>
              <p>
                Temporary Assistance for Needy Families (TANF) provides financial
                support to eligible low income families with children. It can help
                cover everyday expenses through monthly cash payments and may also
                offer childcare assistance, job training, education and other
                support services.
              </p>
              <p>
                However, benefit amounts, eligibility rules, payment dates and
                application procedures vary by state. If you need help then visit
                your state&apos;s official TANF website to check the requirements
                and submit an application. Make sure you review the income limits
                and program rules before applying to understand what assistance
                your family may receive.
              </p>
            </section>

            <section className="tanfSection tanfFaq" id="faqs">
              <h2 className="tanfH2">FAQs</h2>
              {FAQS.map(([q, a]) => (
                <details className="tanfFaqItem" key={q}>
                  <summary className="tanfFaqSummary">{q}</summary>
                  <p className="tanfFaqAnswer">{renderFaqAnswer(q, a)}</p>
                </details>
              ))}
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}