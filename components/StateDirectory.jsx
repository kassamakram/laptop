'use client';

import { useState } from 'react';
import { MapPin, ChevronDown, ChevronUp, ArrowRight, Building2, ExternalLink } from 'lucide-react';

export default function StateDirectory() {
  const [openState, setOpenState] = useState(0);

  const states = [
    {
      name: 'California',
      count: '42 Verified Programs',
      details: 'Featuring California Department of Technology Digital Equity grants, human-I-T Los Angeles distribution centers, and Bay Area Tech Exchange branches.',
      link: '#ca-programs',
    },
    {
      name: 'Texas',
      count: '31 Verified Programs',
      details: 'Including Compudopt Houston/Dallas school programs, Austin Free-Net library computer hubs, and Texas Broadband Development office access points.',
      link: '#tx-programs',
    },
    {
      name: 'New York & other 47 states',
      count: '380+ Nationwide Programs',
      details: 'Covering New York Digital Inclusion Coalition, PCs for People statewide chapters, tribal broadband initiatives, and national non-profit mail-order refurbishers.',
      link: '#all-states',
    },
  ];

  return (
    <section id="states" className="section state-section">
      <div className="container">
        <div className="state-layout">
          {/* Left Column: State Selector Accordion */}
          <div className="state-left">
            <span className="eyebrow">
              <MapPin size={14} />
              LOCAL DIRECTORY
            </span>
            <h2 className="section-title">
              Find options in <br />
              <span className="title-teal">your state.</span>
            </h2>
            <p className="section-subtitle">
              Computer recycling and device lending grants operate at municipal and state levels. 
              Find vetted providers serving your specific county or neighborhood.
            </p>

            <div className="state-accordion-list">
              {states.map((st, idx) => {
                const isOpen = openState === idx;
                return (
                  <div key={idx} className={`state-acc-item ${isOpen ? 'item-open' : ''}`}>
                    <button 
                      className="state-acc-btn"
                      onClick={() => setOpenState(isOpen ? -1 : idx)}
                    >
                      <div className="state-btn-left">
                        <span className="state-name">{st.name}</span>
                        <span className="state-count-badge">{st.count}</span>
                      </div>
                      {isOpen ? <ChevronUp size={18} className="chevron" /> : <ChevronDown size={18} className="chevron" />}
                    </button>

                    {isOpen && (
                      <div className="state-acc-content">
                        <p className="state-details-text">{st.details}</p>
                        <a href={st.link} className="state-link">
                          <span>View State Directory</span>
                          <ExternalLink size={13} />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Information Card */}
          <div className="state-right">
            <div className="info-box-card">
              <div className="info-icon-wrap">
                <Building2 size={24} />
              </div>

              <h3 className="info-box-title">What do you find here?</h3>
              <p className="info-box-desc">
                A carefully curated directory of community computer refurbishment centers, 
                regional public library laptop-lending desks, school district device banks, 
                and state-backed digital inclusion initiatives.
              </p>

              <div className="info-box-points">
                <div className="point-item">
                  <span className="point-bullet">•</span>
                  <span>Physical drop-in pickup locations</span>
                </div>
                <div className="point-item">
                  <span className="point-bullet">•</span>
                  <span>Direct contact numbers and case manager emails</span>
                </div>
                <div className="point-item">
                  <span className="point-bullet">•</span>
                  <span>Current inventory status updated weekly</span>
                </div>
              </div>

              <a href="#all-states" className="btn-browse-states">
                <span>Browse All 50 States</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .state-section {
          background: #ffffff;
          padding: 85px 0;
          border-top: 1px solid #f1f5f9;
        }

        .state-layout {
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .title-teal {
          color: #0d9488;
        }

        .state-accordion-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 28px;
        }

        .state-acc-item {
          border: 1.5px solid #e2e8f0;
          border-radius: var(--radius-lg);
          background: #ffffff;
          transition: all 0.2s ease;
          overflow: hidden;
        }

        .item-open {
          border-color: #0d9488;
          box-shadow: 0 4px 12px rgba(13, 148, 136, 0.08);
        }

        .state-acc-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
        }

        .state-btn-left {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .state-name {
          font-size: 0.98rem;
          font-weight: 700;
          color: #0b342e;
        }

        .state-count-badge {
          font-size: 0.72rem;
          font-weight: 600;
          color: #0f766e;
          background: #f0fdfa;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          border: 1px solid #ccfbf1;
        }

        .chevron {
          color: #94a3b8;
        }

        .state-acc-content {
          padding: 0 20px 18px;
          border-top: 1px dashed #e2e8f0;
          margin-top: 4px;
          padding-top: 12px;
        }

        .state-details-text {
          font-size: 0.85rem;
          color: #475569;
          line-height: 1.55;
          margin-bottom: 12px;
        }

        .state-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 700;
          color: #0d9488;
        }

        /* Right Column Info Card */
        .info-box-card {
          background: linear-gradient(135deg, #f8fafc 0%, #f0fdfa 100%);
          border: 1px solid #ccfbf1;
          border-radius: var(--radius-xl);
          padding: 34px 30px;
          display: flex;
          flex-direction: column;
        }

        .info-icon-wrap {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: #0d9488;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          box-shadow: 0 4px 10px rgba(13, 148, 136, 0.25);
        }

        .info-box-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: #0b342e;
          margin-bottom: 10px;
        }

        .info-box-desc {
          font-size: 0.9rem;
          color: #475569;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .info-box-points {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 26px;
        }

        .point-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          font-weight: 600;
          color: #334155;
        }

        .point-bullet {
          color: #0d9488;
          font-size: 1.2rem;
        }

        .btn-browse-states {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0b352e;
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 700;
          padding: 12px 22px;
          border-radius: var(--radius-full);
          align-self: flex-start;
          transition: all 0.2s ease;
        }

        .btn-browse-states:hover {
          background: #114e44;
          transform: translateY(-2px);
        }

        @media (max-width: 900px) {
          .state-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

