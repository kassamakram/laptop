'use client';

import { useState } from 'react';
import { CheckCircle2, ChevronRight, Compass } from 'lucide-react';

export default function FiveStepsSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Identify your qualification category',
      shortTitle: 'Identify your qualification category',
      cardHeading: 'Start with one clear question',
      cardSub: 'Which assistance program or income bracket applies to your family?',
      cardBody: 'Understanding whether you qualify through SNAP, SSI, Medicaid, Pell Grant, or school free-lunch programs narrows down 80% of suitable providers immediately and saves you from submitting duplicate forms.',
    },
    {
      num: '02',
      title: 'Gather verified documentation',
      shortTitle: 'Gather verified documentation',
      cardHeading: 'Assemble your paperwork upfront',
      cardSub: 'Avoid application rejection with unexpired proof documents.',
      cardBody: 'Obtain digital photos or PDFs of your state ID, proof of address, and recent benefit award letter or tax return. Having these files ready on your smartphone allows you to finish applications in under 6 minutes.',
    },
    {
      num: '03',
      title: 'Choose the fastest local or national provider',
      shortTitle: 'Choose the fastest local or national provider',
      cardHeading: 'Compare waitlists and shipping times',
      cardSub: 'Local community hubs often provide same-day device collection.',
      cardBody: 'Check whether a local non-profit refurbisher in your city has computers in stock before turning to national mail programs which might have 2-4 week delivery waitlists.',
    },
    {
      num: '04',
      title: 'Submit online or in-person application',
      shortTitle: 'Submit online or in-person application',
      cardHeading: 'Accurate form submission',
      cardSub: 'Ensure applicant name exactly matches supporting documentation.',
      cardBody: 'Enter your legal household information and double check your shipping address. If you need assistance filling out the digital forms, public library librarians are trained to guide applicants.',
    },
    {
      num: '05',
      title: 'Receive and set up your refurbished computer',
      shortTitle: 'Receive and set up your refurbished computer',
      cardHeading: 'Unbox, test, and register warranty',
      cardSub: 'All vetted devices come with clean operating systems and warranty.',
      cardBody: 'Once your computer arrives, verify that the charger works and test the Wi-Fi card. Most certified non-profit refurbishers include a 90-day to 1-year replacement warranty on hardware.',
    },
  ];

  const current = steps[activeStep];

  return (
    <section id="five-steps" className="section steps-section">
      <div className="container">
        <div className="steps-layout">
          {/* Left Column */}
          <div className="steps-left">
            <span className="eyebrow">
              <Compass size={14} />
              THE ROADMAP
            </span>
            <h2 className="section-title">
              Five steps. <br />
              <span className="title-teal">No guesswork.</span>
            </h2>
            <p className="section-subtitle">
              Follow this battle-tested sequence to avoid rejection pitfalls, bypass dead ends, 
              and get reliable computer hardware into your home quickly.
            </p>

            <div className="steps-interactive-list">
              {steps.map((st, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={idx}
                    className={`step-nav-btn ${isActive ? 'btn-active' : ''}`}
                    onClick={() => setActiveStep(idx)}
                  >
                    <div className="step-btn-num">
                      <CheckCircle2 size={16} className={isActive ? 'icon-teal' : 'icon-muted'} />
                    </div>
                    <span className="step-btn-title">{st.title}</span>
                    <ChevronRight size={16} className="step-btn-arrow" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Step Preview Card with Big Watermark */}
          <div className="steps-right">
            <div className="step-preview-card">
              {/* Giant Watermark Number */}
              <div className="watermark-number">{current.num}</div>

              <div className="preview-card-inner">
                <div className="preview-tag">
                  <span>STEP {current.num} OF 05</span>
                </div>

                <h3 className="preview-heading">{current.cardHeading}</h3>
                <h4 className="preview-sub">{current.cardSub}</h4>
                <p className="preview-body">{current.cardBody}</p>

                <div className="preview-footer">
                  <div className="step-dots">
                    {steps.map((_, i) => (
                      <span 
                        key={i} 
                        className={`step-dot ${activeStep === i ? 'dot-active' : ''}`}
                        onClick={() => setActiveStep(i)}
                      ></span>
                    ))}
                  </div>
                  <span className="preview-time-est">Est. time: 2-5 minutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .steps-section {
          background: #ffffff;
          padding: 85px 0;
          border-top: 1px solid #f1f5f9;
        }

        .steps-layout {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .title-teal {
          color: #0d9488;
        }

        .steps-interactive-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 30px;
        }

        .step-nav-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 18px;
          border-radius: var(--radius-lg);
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          transition: all 0.2s ease;
          text-align: left;
        }

        .step-nav-btn:hover {
          background: #ffffff;
          border-color: #cbd5e1;
        }

        .btn-active {
          background: #e6f7f5;
          border-color: #0d9488;
          box-shadow: 0 4px 12px rgba(13, 148, 136, 0.1);
        }

        .step-btn-num {
          flex-shrink: 0;
          display: flex;
          align-items: center;
        }

        .icon-teal {
          color: #0d9488;
        }

        .icon-muted {
          color: #94a3b8;
        }

        .step-btn-title {
          flex: 1;
          font-size: 0.9rem;
          font-weight: 700;
          color: #0b342e;
        }

        .step-btn-arrow {
          color: #94a3b8;
        }

        /* Right Step Preview Card */
        .steps-right {
          display: flex;
          justify-content: center;
        }

        .step-preview-card {
          width: 100%;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-2xl);
          padding: 38px 34px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.04);
        }

        .watermark-number {
          position: absolute;
          top: 10px;
          right: 20px;
          font-family: var(--font-heading);
          font-size: 7.5rem;
          font-weight: 800;
          color: #e2e8f0;
          line-height: 1;
          user-select: none;
          pointer-events: none;
          z-index: 1;
        }

        .preview-card-inner {
          position: relative;
          z-index: 2;
        }

        .preview-tag {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 800;
          color: #0d9488;
          background: #e6f7f5;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          letter-spacing: 0.06em;
          margin-bottom: 18px;
        }

        .preview-heading {
          font-size: 1.4rem;
          font-weight: 800;
          color: #0b342e;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }

        .preview-sub {
          font-size: 0.92rem;
          font-weight: 600;
          color: #475569;
          margin-bottom: 16px;
          line-height: 1.4;
        }

        .preview-body {
          font-size: 0.88rem;
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .preview-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 18px;
          border-top: 1px dashed #cbd5e1;
        }

        .step-dots {
          display: flex;
          gap: 6px;
        }

        .step-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #cbd5e1;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .dot-active {
          width: 20px;
          background: #0d9488;
          border-radius: 4px;
        }

        .preview-time-est {
          font-size: 0.76rem;
          color: #94a3b8;
          font-weight: 500;
        }

        @media (max-width: 900px) {
          .steps-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

