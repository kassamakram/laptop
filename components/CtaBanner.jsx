'use client';

import { useState } from 'react';
import { ArrowRight, Lock, Sparkles, CheckCircle2 } from 'lucide-react';
import { sendWebsiteForm } from '../lib/emailjs';

export default function CtaBanner() {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await sendWebsiteForm('CTA Search', e.currentTarget).catch((error) => console.error('EmailJS submission failed:', error));
    if (query.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="get-started" className="cta-section">
      <div className="container">
        <div className="cta-container-box">
          <div className="cta-grid">
            {/* Left Column */}
            <div className="cta-left">
              <span className="cta-eyebrow">
                <Sparkles size={14} />
                GET STARTED TODAY
              </span>
              <h2 className="cta-title">
                Find your next step <br />
                toward <span className="cta-title-gold">a laptop.</span>
              </h2>
              <p className="cta-desc">
                Check your local and national options in less than 3 minutes. 
                100% free, confidential, and verified for 2024.
              </p>
              <div className="cta-actions">
                <a href="#how-it-works" className="btn-cta-gold">
                  <span>Start Free Assessment</span>
                  <ArrowRight size={17} />
                </a>
              </div>
            </div>

            {/* Right Column: Search Box */}
            <div className="cta-right">
              <div className="search-card">
                <label htmlFor="zip-search" className="search-label">
                  Find local programs in your state or zip code:
                </label>
                
                <form onSubmit={handleSubmit} className="search-form">
                  <input
                    id="zip-search"
                    name="search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter zip code or state (e.g. 90210 or Texas)..."
                    className="search-input"
                  />
                  <button type="submit" className="search-submit-btn" aria-label="Search programs">
                    <ArrowRight size={18} />
                  </button>
                </form>

                {submitted ? (
                  <div className="search-success-msg">
                    <CheckCircle2 size={16} />
                    <span>Searching verified directories for &ldquo;{query}&rdquo;...</span>
                  </div>
                ) : (
                  <div className="search-privacy-note">
                    <Lock size={13} />
                    <span>🔒 We respect your privacy. No phone or email required to search.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cta-section {
          background: #ffffff;
          padding: 30px 0 70px;
        }

        .cta-container-box {
          background: #082f28;
          border-radius: var(--radius-2xl);
          padding: 55px 50px;
          color: #ffffff;
          box-shadow: 0 20px 40px rgba(8, 47, 40, 0.25);
          position: relative;
          overflow: hidden;
        }

        .cta-container-box::before {
          content: '';
          position: absolute;
          top: -120px;
          right: -120px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(45, 212, 191, 0.18) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .cta-grid {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 40px;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .cta-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #5eead4;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .cta-title {
          font-size: 2.35rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.025em;
          line-height: 1.15;
          margin-bottom: 14px;
        }

        .cta-title-gold {
          color: #fbbf24;
        }

        .cta-desc {
          font-size: 0.95rem;
          color: #cbd5e1;
          line-height: 1.6;
          margin-bottom: 26px;
        }

        .btn-cta-gold {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #f59e0b;
          color: #0b342e;
          font-size: 0.95rem;
          font-weight: 700;
          padding: 13px 26px;
          border-radius: var(--radius-full);
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px rgba(245, 158, 11, 0.35);
        }

        .btn-cta-gold:hover {
          background: #fbbf24;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(245, 158, 11, 0.45);
        }

        /* Search Card */
        .search-card {
          background: #0d3d34;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: var(--radius-xl);
          padding: 28px 24px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        .search-label {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 12px;
        }

        .search-form {
          display: flex;
          align-items: center;
          background: #ffffff;
          border-radius: var(--radius-full);
          padding: 4px 6px 4px 18px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .search-input {
          flex: 1;
          border: none;
          background: none;
          font-family: inherit;
          font-size: 0.88rem;
          color: #0f172a;
          outline: none;
        }

        .search-input::placeholder {
          color: #94a3b8;
          font-size: 0.82rem;
        }

        .search-submit-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #f59e0b;
          color: #0b342e;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .search-submit-btn:hover {
          background: #fbbf24;
          transform: scale(1.05);
        }

        .search-privacy-note {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          color: #94a3b8;
          margin-top: 14px;
        }

        .search-success-msg {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          color: #34d399;
          margin-top: 14px;
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .cta-grid {
            grid-template-columns: 1fr;
          }
          .cta-container-box {
            padding: 35px 25px;
          }
        }
      `}</style>
    </section>
  );
}

