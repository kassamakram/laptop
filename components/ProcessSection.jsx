'use client';

import { ArrowRight, Check, ShieldCheck, RefreshCw, Lock, Sparkles } from 'lucide-react';

export default function ProcessSection() {
  return (
    <section id="how-it-works" className="section process-section">
      <div className="container">
        {/* Top Half: Split Layout */}
        <div className="process-top-layout">
          {/* Left Text */}
          <div className="process-intro">
            <span className="eyebrow">
              <Sparkles size={14} />
              STREAMLINED PATHWAY
            </span>
            <h2 className="section-title">
              Finding laptop help, <br />
              <span className="title-teal">made simpler.</span>
            </h2>
            <p className="section-subtitle">
              Navigating government assistance, charity waitlists, and school grants shouldn&apos;t 
              require hours of frustration. We have organized the entire process into a transparent 
              three-step sequence.
            </p>
            <div className="intro-action">
              <a href="#five-steps" className="link-arrow">
                <span>Read the step-by-step guide</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Right Stepper Box (Dark Teal Container) */}
          <div className="stepper-card-wrapper">
            <div className="stepper-card">
              <div className="stepper-header">
                <span className="stepper-headline">Clear steps from start to finish</span>
                <span className="stepper-badge">3 Easy Steps</span>
              </div>

              <div className="steps-container">
                {/* Step 1 */}
                <div className="step-row">
                  <div className="step-num step-num-muted">1</div>
                  <div className="step-body">
                    <div className="step-title">Check Eligibility</div>
                    <div className="step-desc">
                      Answer 4 quick questions about your household income or existing benefit programs.
                    </div>
                  </div>
                </div>

                {/* Step 2 - Highlighted */}
                <div className="step-row step-row-highlighted">
                  <div className="step-num step-num-gold">2</div>
                  <div className="step-body">
                    <div className="step-title-gold">Select a Program</div>
                    <div className="step-desc-gold">
                      Compare local non-profits, school initiatives, and national refurbishers offering instant approvals.
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="step-row">
                  <div className="step-num step-num-muted">3</div>
                  <div className="step-body">
                    <div className="step-title">Submit &amp; Receive</div>
                    <div className="step-desc">
                      Complete direct verification with your selected partner and receive your computer via tracked delivery or local pickup.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner Row: Why Use Free Laptop Finder? */}
        <div className="why-us-block">
          <div className="why-us-title">
            <span>Why use Free Laptop Finder?</span>
          </div>

          <div className="why-us-grid">
            <div className="why-card">
              <div className="why-icon-box teal-soft">
                <ShieldCheck size={18} />
              </div>
              <div className="why-text-box">
                <div className="why-heading">100% Free Information</div>
                <div className="why-sub">Never charges a fee or requires credit cards</div>
              </div>
            </div>

            <div className="why-card why-card-accent">
              <div className="why-icon-box gold-soft">
                <RefreshCw size={18} />
              </div>
              <div className="why-text-box">
                <div className="why-heading">Always Updated</div>
                <div className="why-sub">Daily verified application links &amp; waitlists</div>
              </div>
            </div>

            <div className="why-card">
              <div className="why-icon-box teal-soft">
                <Lock size={18} />
              </div>
              <div className="why-text-box">
                <div className="why-heading">Spam-Free &amp; Secure</div>
                <div className="why-sub">No predatory loans, ads, or data selling</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .process-section {
          background: #ffffff;
          padding: 85px 0;
        }

        .process-top-layout {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 50px;
          align-items: center;
          margin-bottom: 50px;
        }

        .title-teal {
          color: #0d9488;
        }

        .intro-action {
          margin-top: 28px;
        }

        .link-arrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.92rem;
          font-weight: 700;
          color: #0b352e;
          transition: gap 0.2s ease;
        }

        .link-arrow:hover {
          gap: 12px;
          color: #0d9488;
        }

        /* Stepper Box */
        .stepper-card-wrapper {
          display: flex;
          justify-content: flex-end;
        }

        .stepper-card {
          width: 100%;
          background: #0d3a33;
          border-radius: var(--radius-xl);
          padding: 24px 26px;
          box-shadow: 0 16px 36px rgba(13, 58, 51, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .stepper-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 18px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          margin-bottom: 16px;
        }

        .stepper-headline {
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: -0.01em;
        }

        .stepper-badge {
          font-size: 0.72rem;
          font-weight: 700;
          color: #5eead4;
          background: rgba(94, 234, 212, 0.15);
          padding: 3px 10px;
          border-radius: var(--radius-full);
          border: 1px solid rgba(94, 234, 212, 0.3);
        }

        .steps-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .step-row {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 12px 14px;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .step-num {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 800;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .step-num-muted {
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
        }

        .step-body {
          flex: 1;
        }

        .step-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 3px;
        }

        .step-desc {
          font-size: 0.78rem;
          color: #94a3b8;
          line-height: 1.4;
        }

        /* Step 2 Highlighted */
        .step-row-highlighted {
          background: #114e44;
          border: 1px solid #f59e0b;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
        }

        .step-num-gold {
          background: #f59e0b;
          color: #0b342e;
        }

        .step-title-gold {
          font-size: 0.88rem;
          font-weight: 700;
          color: #fef3c7;
          margin-bottom: 3px;
        }

        .step-desc-gold {
          font-size: 0.78rem;
          color: #fed7aa;
          line-height: 1.4;
        }

        /* Why Use Section */
        .why-us-block {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-xl);
          padding: 24px 30px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .why-us-title {
          text-align: center;
          font-size: 0.82rem;
          font-weight: 700;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .why-us-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .why-card {
          display: flex;
          align-items: center;
          gap: 14px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-lg);
          padding: 14px 16px;
          transition: all 0.2s ease;
        }

        .why-card:hover {
          border-color: #cbd5e1;
          box-shadow: 0 4px 10px rgba(0,0,0,0.03);
        }

        .why-card-accent {
          border-color: #fde68a;
          background: #fffdfa;
        }

        .why-icon-box {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .teal-soft {
          background: #e6f7f5;
          color: #0d9488;
        }

        .gold-soft {
          background: #fef3c7;
          color: #d97706;
        }

        .why-heading {
          font-size: 0.84rem;
          font-weight: 700;
          color: #0b342e;
          line-height: 1.2;
        }

        .why-sub {
          font-size: 0.72rem;
          color: #64748b;
          margin-top: 2px;
        }

        @media (max-width: 900px) {
          .process-top-layout {
            grid-template-columns: 1fr;
          }

          .why-us-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
