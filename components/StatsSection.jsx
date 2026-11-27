'use client';

import { Users, Globe2, PiggyBank, ArrowRight, BarChart3 } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      icon: Users,
      iconColor: '#0284c7',
      iconBg: '#e0f2fe',
      stat: '50,000+',
      label: 'Families Assisted',
      desc: 'Connected with free or heavily discounted computers across all 50 states.',
      cta: 'View Case Studies',
      highlight: false,
    },
    {
      icon: Globe2,
      iconColor: '#d97706',
      iconBg: '#fef3c7',
      stat: 'Nationwide',
      label: '50 States Covered',
      desc: 'Comprehensive directory of federal, state, and local non-profit initiatives.',
      cta: 'Explore Map',
      highlight: true,
    },
    {
      icon: PiggyBank,
      iconColor: '#059669',
      iconBg: '#d1fae5',
      stat: '$12M+',
      label: 'Saved by Families',
      desc: 'Estimated direct savings for low-income households through verified programs.',
      cta: 'Calculate Savings',
      highlight: false,
    },
  ];

  return (
    <section className="section stats-section">
      <div className="container">
        <div className="stats-layout">
          {/* Left Column */}
          <div className="stats-header">
            <span className="eyebrow">
              <BarChart3 size={15} />
              OUR VERIFIED IMPACT
            </span>
            <h2 className="section-title">
              Proven by the <br />Numbers
            </h2>
            <p className="section-subtitle">
              We connect thousands of eligible Americans with verified free and subsidized technology 
              resources every month, closing the digital divide one household at a time.
            </p>
          </div>

          {/* Right Column: 3 Cards */}
          <div className="stats-grid">
            {stats.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div 
                  key={idx} 
                  className={`stat-card ${item.highlight ? 'stat-card-featured' : ''}`}
                >
                  <div 
                    className="stat-icon-wrapper"
                    style={{ background: item.iconBg, color: item.iconColor }}
                  >
                    <IconComp size={20} />
                  </div>

                  <div className="stat-number">{item.stat}</div>
                  <div className="stat-label">{item.label}</div>
                  <p className="stat-desc">{item.desc}</p>

                  <a href="#how-it-works" className="stat-link">
                    <span>{item.cta}</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .stats-section {
          background: linear-gradient(180deg, #ffffff 0%, #f7fbf9 50%, #ffffff 100%);
          padding: 80px 0 90px;
          border-top: 1px solid #f1f5f9;
        }

        .stats-layout {
          display: grid;
          grid-template-columns: 1fr 1.8fr;
          gap: 50px;
          align-items: center;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .stat-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-lg);
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 12px rgba(11, 53, 46, 0.04);
          transition: all 0.25s ease;
          position: relative;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(11, 53, 46, 0.08);
          border-color: #cbd5e1;
        }

        .stat-card-featured {
          border-color: #fde68a;
          background: linear-gradient(180deg, #fffdf8 0%, #ffffff 100%);
          box-shadow: 0 8px 20px rgba(245, 158, 11, 0.08);
        }

        .stat-card-featured::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #f59e0b, #fbbf24);
          border-radius: var(--radius-lg) var(--radius-lg) 0 0;
        }

        .stat-icon-wrapper {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
        }

        .stat-number {
          font-family: var(--font-heading);
          font-size: 1.85rem;
          font-weight: 800;
          color: #0b342e;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 0.9rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 10px;
        }

        .stat-desc {
          font-size: 0.8rem;
          color: #64748b;
          line-height: 1.5;
          margin-bottom: 18px;
          flex: 1;
        }

        .stat-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 700;
          color: #0b352e;
          transition: gap 0.2s ease;
          margin-top: auto;
        }

        .stat-link:hover {
          gap: 10px;
          color: #0d9488;
        }

        @media (max-width: 960px) {
          .stats-layout {
            grid-template-columns: 1fr;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
