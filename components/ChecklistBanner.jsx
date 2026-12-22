'use client';

import { CheckCircle2, FileText, Download, Sparkles, Printer } from 'lucide-react';

export default function ChecklistBanner() {
  const checklist = [
    {
      title: 'Identity Verification',
      desc: 'Valid government-issued state ID, driver’s license, tribal ID, or passport.',
    },
    {
      title: 'Income or Benefit Proof',
      desc: 'Official SNAP / Medicaid award notice, SSI statement, or last year’s tax return.',
    },
    {
      title: 'Proof of Residential Address',
      desc: 'Recent utility bill, lease agreement, or official postal correspondence.',
    },
    {
      title: 'Student or Dependent Status',
      desc: 'Active school enrollment letter, student ID card, or free lunch eligibility letter.',
    },
  ];

  return (
    <section className="checklist-banner-section">
      <div className="container">
        <div className="banner-inner-grid">
          {/* Left Column */}
          <div className="banner-left">
            <span className="banner-eyebrow">
              <Sparkles size={14} />
              CRITICAL PREPARATION
            </span>
            <h2 className="banner-title">
              Know what matters <br />
              <span className="title-italic-gold">before</span> you apply.
            </h2>
            <p className="banner-desc">
              Preparing your documentation ahead of time dramatically speeds up application 
              review and prevents waitlist expiration. Nearly 70% of delays happen due to 
              unclear or expired proof of income.
            </p>
            <div className="banner-btn-wrap">
              <a href="/documents/" className="btn-gold-action">
                <Printer size={16} />
                <span>View &amp; Print Checklist</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dark Checklist Box */}
          <div className="banner-right">
            <div className="checklist-card">
              <div className="checklist-card-header">
                <div className="checklist-card-title">Application requirements checklist</div>
                <span className="checklist-badge">Required</span>
              </div>

              <div className="checklist-items">
                {checklist.map((item, idx) => (
                  <div key={idx} className="check-row">
                    <CheckCircle2 size={18} className="check-circle-icon" />
                    <div className="check-text">
                      <strong className="check-name">{item.title}:</strong>{' '}
                      <span className="check-desc">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="checklist-card-footer">
                <FileText size={15} className="footer-icon" />
                <span>Tip: High-resolution smartphone photos of paperwork are accepted by 95% of partners.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .checklist-banner-section {
          background: #082f28;
          padding: 80px 0;
          color: #ffffff;
          position: relative;
          overflow: hidden;
        }

        .checklist-banner-section::before {
          content: '';
          position: absolute;
          top: -150px;
          right: -150px;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(13, 148, 136, 0.25) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .banner-inner-grid {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 50px;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .banner-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #5eead4;
          margin-bottom: 12px;
        }

        .banner-title {
          font-size: 2.35rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.025em;
          line-height: 1.15;
          margin-bottom: 18px;
        }

        .title-italic-gold {
          color: #fbbf24;
          font-style: italic;
        }

        .banner-desc {
          font-size: 0.96rem;
          color: #cbd5e1;
          line-height: 1.65;
          margin-bottom: 28px;
        }

        .btn-gold-action {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #f59e0b;
          color: #0b342e;
          font-size: 0.92rem;
          font-weight: 700;
          padding: 12px 24px;
          border-radius: var(--radius-full);
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px rgba(245, 158, 11, 0.3);
        }

        .btn-gold-action:hover {
          background: #fbbf24;
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(245, 158, 11, 0.4);
        }

        /* Right Checklist Box */
        .checklist-card {
          background: #0d3d34;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: var(--radius-xl);
          padding: 26px 28px;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.2);
        }

        .checklist-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          margin-bottom: 18px;
        }

        .checklist-card-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
        }

        .checklist-badge {
          font-size: 0.7rem;
          font-weight: 700;
          color: #fbbf24;
          background: rgba(251, 191, 36, 0.15);
          border: 1px solid rgba(251, 191, 36, 0.3);
          padding: 2px 10px;
          border-radius: var(--radius-full);
        }

        .checklist-items {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 20px;
        }

        .check-row {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .check-circle-icon {
          color: #34d399;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .check-text {
          font-size: 0.84rem;
          line-height: 1.45;
          color: #e2e8f0;
        }

        .check-name {
          color: #ffffff;
        }

        .check-desc {
          color: #94a3b8;
        }

        .checklist-card-footer {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.78rem;
          color: #5eead4;
          background: rgba(94, 234, 212, 0.1);
          border-radius: var(--radius-md);
          padding: 10px 14px;
        }

        .footer-icon {
          flex-shrink: 0;
        }

        @media (max-width: 900px) {
          .banner-inner-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
