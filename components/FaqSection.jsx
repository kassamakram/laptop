'use client';

import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'Who qualifies for a free government or non-profit laptop?',
      a: 'Eligibility primarily extends to individuals and families receiving benefits from assistance programs such as SNAP, Medicaid, SSI, Pell Grants, TANF, or National School Lunch Program (NSLP). In addition, households with an annual income at or below 200% of the Federal Poverty Guidelines typically qualify.',
    },
    {
      q: 'Do I have to pay for shipping or handling fees?',
      a: 'For 100% grant-funded initiatives and local community pick-ups, shipping is completely free. Certain non-profit refurbishers offering subsidized $30-$50 business laptops may charge a standard flat-rate ground shipping fee ($10 to $15), clearly stated before you apply.',
    },
    {
      q: 'What operating systems are provided (Windows, Chrome, Mac)?',
      a: 'Chromebooks running ChromeOS are the most widely distributed for K-12 students due to their speed, cloud backup, and battery life. Windows 10/11 Pro laptops are provided for adult workforce training, higher education, and remote employment. MacBooks are occasionally distributed through specialized creative grants.',
    },
    {
      q: 'Can college students get a laptop through these programs?',
      a: 'Yes! College students with a Federal Pell Grant award letter or active FAFSA financial aid report can qualify through both national digital equity non-profits and campus specific emergency technology loaner programs.',
    },
    {
      q: 'How often can a household apply for a computer?',
      a: 'Most non-profit refurbishment networks enforce a limit of one laptop per eligible household every 2 to 3 years to ensure equitable access across communities. However, exceptions exist for homes with multiple K-12 students requiring separate devices for homework.',
    },
  ];

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <div className="faq-layout">
          {/* Left Column */}
          <div className="faq-intro">
            <span className="eyebrow">
              <HelpCircle size={14} />
              FREQUENTLY ASKED
            </span>
            <h2 className="section-title">
              A few questions, <br />
              <span className="title-teal">answered.</span>
            </h2>
            <p className="section-subtitle">
              Can’t find what you need? Check our most frequently asked questions or explore our detailed 
              category guides above.
            </p>
          </div>

          {/* Right Column: Accordion */}
          <div className="faq-accordion-col">
            {faqs.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className={`faq-card ${isOpen ? 'faq-card-open' : ''}`}>
                  <button
                    className="faq-question-btn"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-q-text">{f.q}</span>
                    <span className="faq-icon-wrapper">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="faq-answer-block">
                      <p>{f.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .faq-section {
          background: #fafcfe;
          padding: 85px 0;
          border-top: 1px solid #f1f5f9;
        }

        .faq-layout {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 50px;
          align-items: start;
        }

        .title-teal {
          color: #0d9488;
        }

        .faq-accordion-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .faq-card {
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: var(--radius-lg);
          transition: all 0.2s ease;
          overflow: hidden;
        }

        .faq-card:hover {
          border-color: #cbd5e1;
        }

        .faq-card-open {
          border-color: #0d9488;
          box-shadow: 0 4px 14px rgba(13, 148, 136, 0.08);
        }

        .faq-question-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 22px;
          text-align: left;
          background: none;
          border: none;
          cursor: pointer;
        }

        .faq-q-text {
          font-size: 0.98rem;
          font-weight: 700;
          color: #0b342e;
          padding-right: 16px;
        }

        .faq-icon-wrapper {
          color: #0d9488;
          flex-shrink: 0;
        }

        .faq-answer-block {
          padding: 0 22px 20px;
          border-top: 1px dashed #f1f5f9;
          margin-top: 2px;
          padding-top: 14px;
        }

        .faq-answer-block p {
          font-size: 0.88rem;
          color: #475569;
          line-height: 1.65;
        }

        @media (max-width: 900px) {
          .faq-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
