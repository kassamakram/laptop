'use client';

import { useState } from 'react';
import { Plus, Minus, FileCheck2, HelpCircle, CheckCircle2 } from 'lucide-react';

export default function ClaritySection() {
  const [openIndex, setOpenIndex] = useState(0);

  const clarityFaqs = [
    {
      q: 'Are these laptops really 100% free?',
      a: 'Yes, if you qualify for grant-based programs (like those supported by community foundations, digital inclusion funding, and school districts), there is $0 charge for both the computer and delivery. Some alternative programs offer refurbished commercial laptops for a nominal non-profit administrative fee ($25 to $50).',
    },
    {
      q: 'What specs and condition should I expect?',
      a: 'All vetted devices undergo a rigorous 20-point hardware testing checklist, receive fresh batteries with at least 80% health, come with genuine licensed operating systems (Windows 10/11 or ChromeOS), and include a certified power charger. While cases may show minor cosmetic wear, screens and keyboards are tested for 100% functionality.',
    },
    {
      q: 'How long does shipping or processing take?',
      a: 'Local pickup centers often distribute devices the same day an application is verified. For mailed orders through national refurbishers, standard delivery times average 7 to 14 business days once your qualifying documentation is reviewed and approved.',
    },
  ];

  return (
    <section className="section clarity-section">
      <div className="container">
        <div className="clarity-layout">
          {/* Left Column: Graphic Card */}
          <div className="clarity-left-graphic">
            <div className="clarity-visual-card">
              <div className="visual-circle-accent"></div>
              
              <div className="visual-top-badge">
                <FileCheck2 size={16} className="badge-check-icon" />
                <span>Verified Direct Guidance</span>
              </div>

              <h3 className="visual-headline">
                Clear information <br />
                should be easy to find.
              </h3>

              {/* Graphic Mock of document & verification check */}
              <div className="graphic-stack-mock">
                <div className="mock-card mock-back"></div>
                <div className="mock-card mock-front">
                  <div className="mock-line-row">
                    <span className="mock-avatar"></span>
                    <div className="mock-lines">
                      <span className="line-sm"></span>
                      <span className="line-xs"></span>
                    </div>
                  </div>
                  <div className="mock-status-pill">
                    <CheckCircle2 size={12} />
                    <span>Application Verified</span>
                  </div>
                </div>
              </div>

              <div className="visual-footer-text">
                <span>Free from sponsored ads &amp; predatory loans.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clarity Accordion */}
          <div className="clarity-right-content">
            <span className="eyebrow">
              <HelpCircle size={14} />
              POLICIES &amp; EXPECTATIONS
            </span>
            <h2 className="section-title">
              A little more clarity. <br />
              <span className="title-teal">A lot less confusion.</span>
            </h2>
            <p className="section-subtitle">
              We dispel common myths and explain exactly what you can expect when receiving 
              subsidized computer hardware.
            </p>

            <div className="clarity-accordion-list">
              {clarityFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={idx} className={`clarity-acc-item ${isOpen ? 'acc-open' : ''}`}>
                    <button
                      className="clarity-acc-btn"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span className="clarity-acc-q">{faq.q}</span>
                      <span className="clarity-toggle-icon">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="clarity-acc-answer">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .clarity-section {
          background: #ffffff;
          padding: 85px 0;
          border-top: 1px solid #f1f5f9;
        }

        .clarity-layout {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 50px;
          align-items: center;
        }

        .title-teal {
          color: #0d9488;
        }

        /* Left Visual Card */
        .clarity-visual-card {
          background: linear-gradient(135deg, #f0fdfa 0%, #e6f7f5 50%, #fef3c7 100%);
          border: 1px solid #ccfbf1;
          border-radius: var(--radius-2xl);
          padding: 40px 34px 34px;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 25px rgba(13, 148, 136, 0.08);
        }

        .visual-circle-accent {
          position: absolute;
          bottom: -30px;
          right: -30px;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: #cbd5e1;
          opacity: 0.35;
          pointer-events: none;
        }

        .visual-top-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #0f766e;
          background: #ffffff;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          align-self: flex-start;
          margin-bottom: 20px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.04);
        }

        .badge-check-icon {
          color: #10b981;
        }

        .visual-headline {
          font-size: 1.85rem;
          font-weight: 800;
          color: #0b342e;
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin-bottom: 30px;
        }

        .graphic-stack-mock {
          position: relative;
          height: 130px;
          margin-bottom: 24px;
        }

        .mock-card {
          position: absolute;
          border-radius: 12px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          box-shadow: 0 8px 20px rgba(0,0,0,0.06);
        }

        .mock-back {
          top: 0;
          left: 20px;
          right: 20px;
          height: 90px;
          opacity: 0.6;
          transform: translateY(-8px) scale(0.95);
        }

        .mock-front {
          top: 15px;
          left: 0;
          right: 0;
          height: 95px;
          padding: 14px 18px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          z-index: 2;
        }

        .mock-line-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .mock-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #e2e8f0;
        }

        .mock-lines {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }

        .line-sm {
          width: 70%;
          height: 8px;
          background: #e2e8f0;
          border-radius: 4px;
        }

        .line-xs {
          width: 45%;
          height: 6px;
          background: #f1f5f9;
          border-radius: 3px;
        }

        .mock-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #047857;
          background: #d1fae5;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          align-self: flex-start;
        }

        .visual-footer-text {
          font-size: 0.78rem;
          color: #64748b;
          font-weight: 500;
        }

        /* Right Accordion */
        .clarity-accordion-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 28px;
        }

        .clarity-acc-item {
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-lg);
          background: #ffffff;
          transition: all 0.2s ease;
          overflow: hidden;
        }

        .acc-open {
          border-color: #0d9488;
          box-shadow: 0 4px 14px rgba(13, 148, 136, 0.08);
        }

        .clarity-acc-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          text-align: left;
          background: none;
          border: none;
          cursor: pointer;
        }

        .clarity-acc-q {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0b342e;
          padding-right: 14px;
        }

        .clarity-toggle-icon {
          color: #0d9488;
          flex-shrink: 0;
        }

        .clarity-acc-answer {
          padding: 0 20px 18px;
          border-top: 1px dashed #f1f5f9;
          margin-top: 4px;
          padding-top: 12px;
        }

        .clarity-acc-answer p {
          font-size: 0.85rem;
          color: #475569;
          line-height: 1.6;
        }

        @media (max-width: 900px) {
          .clarity-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

