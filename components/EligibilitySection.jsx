'use client';

import { useState } from 'react';
import { ChevronRight, CheckCircle, Info, Shield, Users, GraduationCap, HeartHandshake, Briefcase } from 'lucide-react';

export default function EligibilitySection() {
  const [activeTab, setActiveTab] = useState(0);

  const categories = [
    {
      id: 0,
      icon: Users,
      name: 'Low-Income Households',
      badge: 'Household Qualification Guide',
      title: 'Programs for low-income households & families',
      desc: 'Most free laptop initiatives prioritize households currently participating in federal or state safety-net programs, or those living below 200% of federal poverty guidelines.',
      requirements: [
        'Participation in SNAP (Food Stamps), TANF, or WIC assistance',
        'Enrollment in Medicaid, SSI (Supplemental Security Income), or Section 8 housing',
        'Household income verified at or below 200% of Federal Poverty Guidelines',
        'Participation in the National School Lunch Program (NSLP) or Community Eligibility Provision',
      ],
      note: 'Proof of participation or official benefit statement dated within the last 12 months is required during the application process.',
    },
    {
      id: 1,
      icon: GraduationCap,
      name: 'K-12 & College Students',
      badge: 'Student Tech Access',
      title: 'Hardware assistance for students & educators',
      desc: 'Colleges, school districts, and educational endowments offer free loaner laptops, tech stipends, and refurbished computers to ensure every student can complete coursework.',
      requirements: [
        'Active enrollment verification (Student ID, current semester schedule, or report card)',
        'Federal Pell Grant award letter for undergraduate students',
        'School district designated Title I or low-income eligibility status',
        'Home internet connectivity need verification',
      ],
      note: 'Many university campus libraries maintain semester-long laptop lending desks with no upfront fees.',
    },
    {
      id: 2,
      icon: HeartHandshake,
      name: 'Seniors & Disabled Citizens',
      badge: 'Accessibility & Inclusion',
      title: 'Dedicated devices for older adults & disabled individuals',
      desc: 'Specialized programs provide accessible computers configured with large-text keyboards, screen readers, and one-on-one digital literacy coaching.',
      requirements: [
        'Age 60+ or recipient of SSDI / SSI disability benefits',
        'Participation in Medicare Extra Help, Medicaid, or senior utility relief',
        'Proof of residence within a participating county or municipal district',
        'Interest in virtual telehealth appointments or digital connection training',
      ],
      note: 'Programs often include free in-person technical setup and telephone customer support.',
    },
    {
      id: 3,
      icon: Briefcase,
      name: 'Job Seekers & Veterans',
      badge: 'Workforce Readiness',
      title: 'Tech grants for employment seekers & military veterans',
      desc: 'State American Job Centers and veteran organizations equip individuals with laptops for remote job hunting, certifications, and career retraining.',
      requirements: [
        'Registration with a state workforce agency or CareerOneStop center',
        'Active participation in an approved vocational rehabilitation or career training course',
        'DD-214 or military discharge paperwork for specialized veterans programs',
        'Referral letter from a case manager or job coach',
      ],
      note: 'Laptops granted through workforce initiatives often come pre-loaded with resume builders and office suites.',
    },
  ];

  const current = categories[activeTab];

  return (
    <section id="eligibility" className="section eligibility-section">
      <div className="container">
        <div className="section-header-wrap">
          <span className="eyebrow">
            <Shield size={14} />
            ELIGIBILITY CRITERIA
          </span>
          <h2 className="section-title">
            Different kinds of help. <br />
            <span className="title-teal">Different rules.</span>
          </h2>
          <p className="section-subtitle">
            Qualification criteria vary depending on whether a program is backed by government funding, 
            corporate donations, or local community foundations. Select your category below.
          </p>
        </div>

        <div className="eligibility-layout">
          {/* Left: Category Nav Tabs */}
          <div className="category-tabs-list">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={cat.id}
                  className={`category-tab-btn ${isActive ? 'tab-active' : ''}`}
                  onClick={() => setActiveTab(idx)}
                >
                  <div className="tab-left">
                    <div className={`tab-icon-wrap ${isActive ? 'icon-active' : ''}`}>
                      <Icon size={18} />
                    </div>
                    <span className="tab-label">{cat.name}</span>
                  </div>
                  <ChevronRight size={18} className={`tab-arrow ${isActive ? 'arrow-active' : ''}`} />
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Qualification Card */}
          <div className="qualification-detail-card">
            <div className="detail-badge-row">
              <span className="detail-badge">
                <Shield size={13} />
                {current.badge}
              </span>
            </div>

            <h3 className="detail-title">{current.title}</h3>
            <p className="detail-desc">{current.desc}</p>

            <div className="requirements-header">
              <span>Standard Qualifying Documentation:</span>
            </div>

            <div className="requirements-list">
              {current.requirements.map((req, rIdx) => (
                <div key={rIdx} className="req-item">
                  <CheckCircle size={16} className="req-check" />
                  <span>{req}</span>
                </div>
              ))}
            </div>

            <div className="detail-note-box">
              <Info size={16} className="note-icon" />
              <span>{current.note}</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .eligibility-section {
          background: #ffffff;
          padding: 85px 0;
          border-top: 1px solid #f1f5f9;
        }

        .section-header-wrap {
          max-width: 650px;
          margin-bottom: 44px;
        }

        .title-teal {
          color: #0d9488;
        }

        .eligibility-layout {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 36px;
          align-items: start;
        }

        /* Category Tabs */
        .category-tabs-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .category-tab-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-radius: var(--radius-lg);
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          transition: all 0.2s ease;
          text-align: left;
        }

        .category-tab-btn:hover {
          background: #ffffff;
          border-color: #cbd5e1;
        }

        .tab-active {
          background: #e6f7f5;
          border-color: #0d9488;
          box-shadow: 0 4px 14px rgba(13, 148, 136, 0.12);
        }

        .tab-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .tab-icon-wrap {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #ffffff;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #e2e8f0;
          transition: all 0.2s ease;
        }

        .icon-active {
          background: #0d9488;
          color: #ffffff;
          border-color: #0d9488;
        }

        .tab-label {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0b342e;
        }

        .tab-arrow {
          color: #94a3b8;
          transition: transform 0.2s ease;
        }

        .arrow-active {
          color: #0d9488;
          transform: translateX(4px);
        }

        /* Detail Card */
        .qualification-detail-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-xl);
          padding: 32px;
          box-shadow: 0 10px 25px rgba(11, 53, 46, 0.05);
          position: relative;
        }

        .qualification-detail-card::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 140px;
          height: 140px;
          background: radial-gradient(circle, rgba(254, 215, 170, 0.2) 0%, transparent 70%);
          border-radius: 0 var(--radius-xl) 0 0;
          pointer-events: none;
        }

        .detail-badge-row {
          margin-bottom: 14px;
        }

        .detail-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #b45309;
          background: #fef3c7;
          border: 1px solid #fde68a;
          padding: 4px 12px;
          border-radius: var(--radius-full);
        }

        .detail-title {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0b342e;
          letter-spacing: -0.02em;
          margin-bottom: 12px;
        }

        .detail-desc {
          font-size: 0.92rem;
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .requirements-header {
          font-size: 0.82rem;
          font-weight: 700;
          color: #1e293b;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          margin-bottom: 12px;
        }

        .requirements-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        .req-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.88rem;
          color: #334155;
          line-height: 1.45;
        }

        .req-check {
          color: #0d9488;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .detail-note-box {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          background: #f0fdfa;
          border: 1px solid #ccfbf1;
          border-radius: var(--radius-md);
          padding: 12px 16px;
          font-size: 0.82rem;
          color: #0f766e;
          line-height: 1.45;
        }

        .note-icon {
          flex-shrink: 0;
          margin-top: 2px;
        }

        @media (max-width: 880px) {
          .eligibility-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

