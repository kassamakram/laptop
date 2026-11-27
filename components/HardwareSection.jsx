'use client';

import { useState } from 'react';
import { Laptop, ArrowRight, ShieldCheck, Tag, Cpu, Check, Layers } from 'lucide-react';

export default function HardwareSection() {
  const [activeCard, setActiveCard] = useState(1);

  const laptops = [
    {
      id: 0,
      title: 'Refurbished Chromebooks',
      subtitle: 'Ideal for K-12 students, basic coursework, and web tasks.',
      os: 'Chrome OS · Lightweight',
      screen: '11.6" - 14" HD Anti-Glare',
      specs: '4GB RAM · 32GB-64GB eMMC · 10hr Battery',
      cost: 'Free ($0) or $15 - $25 copay',
      color: '#0284c7',
      screenBg: 'radial-gradient(circle at center, #38bdf8 0%, #0369a1 100%)',
      screenIcon: '🌐',
      screenLabel: 'ChromeOS Cloud Ready',
      buttonText: 'View Eligibility',
      highlight: false,
    },
    {
      id: 1,
      title: 'Refurbished Windows Laptops',
      subtitle: 'Optimal for remote jobs, college research, and office apps.',
      os: 'Windows 10 / 11 Pro Genuine',
      screen: '14" - 15.6" Full HD Display',
      specs: 'Intel Core i5 / AMD Ryzen · 8GB-16GB RAM · 256GB SSD',
      cost: 'Free or $30 - $60 subsidized',
      color: '#0d9488',
      screenBg: 'radial-gradient(circle at center, #2dd4bf 0%, #0f766e 100%)',
      screenIcon: '🪟',
      screenLabel: 'Windows 11 Certified',
      buttonText: 'Check Eligibility',
      highlight: true,
    },
    {
      id: 2,
      title: 'MacBooks & iPads',
      subtitle: 'Special vocational programs for design, media, and tech careers.',
      os: 'macOS / iPadOS Certified',
      screen: 'Retina Display · High DPI',
      specs: 'Apple Silicon / Core i5 · 8GB RAM · 128GB+ Storage',
      cost: 'Non-profit grant allocation',
      color: '#6366f1',
      screenBg: 'radial-gradient(circle at center, #818cf8 0%, #4338ca 100%)',
      screenIcon: '🍎',
      screenLabel: 'Apple Creative Grant',
      buttonText: 'Explore Grants',
      highlight: false,
    },
  ];

  return (
    <section id="programs" className="section hardware-section">
      <div className="container">
        <div className="hardware-layout">
          {/* Left Column */}
          <div className="hardware-intro">
            <span className="eyebrow">
              <Layers size={14} />
              HARDWARE & DEVICE TIERS
            </span>
            <h2 className="section-title">
              Explore laptop options <br />
              that <span className="title-highlight">fit your needs.</span>
            </h2>

            <div className="features-list">
              <div className="feature-item">
                <div className="feature-icon-box teal-box">
                  <Laptop size={20} />
                </div>
                <div>
                  <h4 className="feature-title">Free for Qualifying Households</h4>
                  <p className="feature-desc">
                    100% grant-funded devices distributed by non-profit recyclers, city initiatives, and public school systems.
                  </p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon-box amber-box">
                  <Tag size={20} />
                </div>
                <div>
                  <h4 className="feature-title">Low-Cost Refurbished Tiers</h4>
                  <p className="feature-desc">
                    High-performance business-grade laptops starting between $15 and $50 for low-income families without waitlists.
                  </p>
                </div>
              </div>
            </div>

            <a href="#how-it-works" className="link-arrow">
              <span>See All Hardware Requirements</span>
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Right Column: 3 Cards */}
          <div className="hardware-cards-col">
            <div className="cards-slider">
              {laptops.map((item, idx) => (
                <div
                  key={item.id}
                  className={`laptop-card ${activeCard === idx ? 'card-active' : ''} ${item.highlight ? 'card-featured' : ''}`}
                  onClick={() => setActiveCard(idx)}
                >
                  {item.highlight && <div className="card-badge-top">Most Requested</div>}

                  {/* Device Graphic Preview */}
                  <div className="device-preview-box">
                    <div className="device-top-shell">
                      <div className="device-screen-inner" style={{ background: item.screenBg }}>
                        <div className="screen-center-logo">
                          <span className="device-os-icon">{item.screenIcon}</span>
                          <span className="device-os-text">{item.screenLabel}</span>
                        </div>
                      </div>
                    </div>
                    <div className="device-bottom-lip">
                      <div className="device-notch-cut"></div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="card-body">
                    <h3 className="laptop-card-title">{item.title}</h3>
                    <p className="laptop-card-sub">{item.subtitle}</p>

                    <div className="specs-list">
                      <div className="spec-item">
                        <Check size={14} className="spec-check" />
                        <span>{item.specs}</span>
                      </div>
                      <div className="spec-item">
                        <Check size={14} className="spec-check" />
                        <span>{item.screen}</span>
                      </div>
                    </div>

                    <div className="card-footer-box">
                      <div className="cost-tag">
                        <span className="cost-label">Cost to you:</span>
                        <span className="cost-value">{item.cost}</span>
                      </div>

                      <button className={`btn-card-action ${item.highlight ? 'btn-teal' : 'btn-outline'}`}>
                        {item.buttonText}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider track indicator */}
            <div className="slider-indicator-wrap">
              <div className="slider-track">
                <div 
                  className="slider-thumb" 
                  style={{ 
                    left: `${(activeCard / 2) * 66}%`,
                    width: '34%' 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hardware-section {
          background: #ffffff;
          padding: 85px 0 95px;
        }

        .hardware-layout {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 50px;
          align-items: center;
        }

        .title-highlight {
          color: #0d9488;
          position: relative;
        }

        .title-highlight::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 2px;
          width: 100%;
          height: 6px;
          background: rgba(13, 148, 136, 0.15);
          border-radius: 4px;
        }

        .features-list {
          display: flex;
          flex-direction: column;
          gap: 22px;
          margin: 32px 0 28px;
        }

        .feature-item {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .feature-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .teal-box {
          background: #e6f7f5;
          color: #0d9488;
        }

        .amber-box {
          background: #fef3c7;
          color: #d97706;
        }

        .feature-title {
          font-size: 0.98rem;
          font-weight: 700;
          color: #0b342e;
          margin-bottom: 4px;
        }

        .feature-desc {
          font-size: 0.88rem;
          color: #64748b;
          line-height: 1.5;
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

        /* Hardware Cards */
        .hardware-cards-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .cards-slider {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .laptop-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-lg);
          padding: 16px;
          display: flex;
          flex-direction: column;
          transition: all 0.25s ease;
          position: relative;
          cursor: pointer;
        }

        .laptop-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(11, 53, 46, 0.08);
          border-color: #cbd5e1;
        }

        .card-featured {
          border-color: #0d9488;
          box-shadow: 0 10px 25px rgba(13, 148, 136, 0.12);
          background: #fdfefe;
        }

        .card-badge-top {
          position: absolute;
          top: -11px;
          left: 50%;
          transform: translateX(-50%);
          background: #0d9488;
          color: #ffffff;
          font-size: 0.68rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          letter-spacing: 0.04em;
        }

        /* Device Frame */
        .device-preview-box {
          width: 100%;
          height: 120px;
          background: #f8fafc;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 8px 12px 4px;
          margin-bottom: 14px;
        }

        .device-top-shell {
          width: 130px;
          height: 82px;
          background: #1e293b;
          border: 4px solid #0f172a;
          border-radius: 6px 6px 1px 1px;
          padding: 3px;
          box-shadow: 0 6px 14px rgba(0,0,0,0.15);
        }

        .device-screen-inner {
          width: 100%;
          height: 100%;
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .screen-center-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .device-os-icon {
          font-size: 1.1rem;
        }

        .device-os-text {
          font-size: 0.5rem;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 0.02em;
        }

        .device-bottom-lip {
          width: 150px;
          height: 6px;
          background: linear-gradient(180deg, #94a3b8 0%, #64748b 100%);
          border-radius: 0 0 5px 5px;
          position: relative;
        }

        .device-notch-cut {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 24px;
          height: 2px;
          background: #334155;
          border-radius: 0 0 2px 2px;
        }

        .card-body {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .laptop-card-title {
          font-size: 0.98rem;
          font-weight: 700;
          color: #0b342e;
          margin-bottom: 4px;
        }

        .laptop-card-sub {
          font-size: 0.78rem;
          color: #64748b;
          line-height: 1.4;
          margin-bottom: 12px;
          min-height: 34px;
        }

        .specs-list {
          display: flex;
          flex-direction: column;
          gap: 5px;
          margin-bottom: 14px;
          padding-bottom: 12px;
          border-bottom: 1px dashed #e2e8f0;
        }

        .spec-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: #475569;
        }

        .spec-check {
          color: #0d9488;
          flex-shrink: 0;
        }

        .card-footer-box {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .cost-tag {
          display: flex;
          flex-direction: column;
        }

        .cost-label {
          font-size: 0.68rem;
          color: #94a3b8;
          text-transform: uppercase;
          font-weight: 600;
        }

        .cost-value {
          font-size: 0.82rem;
          font-weight: 700;
          color: #0b342e;
        }

        .btn-card-action {
          width: 100%;
          padding: 8px 12px;
          border-radius: var(--radius-full);
          font-size: 0.82rem;
          font-weight: 700;
          transition: all 0.2s ease;
          text-align: center;
        }

        .btn-teal {
          background: #0b352e;
          color: #ffffff;
        }

        .btn-teal:hover {
          background: #114e44;
        }

        .btn-outline {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #0b352e;
        }

        .btn-outline:hover {
          border-color: #0b352e;
          background: #f8fafc;
        }

        /* Slider Indicator */
        .slider-indicator-wrap {
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }

        .slider-track {
          width: 140px;
          height: 5px;
          background: #e2e8f0;
          border-radius: 999px;
          position: relative;
          overflow: hidden;
        }

        .slider-thumb {
          position: absolute;
          top: 0;
          height: 100%;
          background: #0d9488;
          border-radius: 999px;
          transition: left 0.3s ease;
        }

        @media (max-width: 992px) {
          .hardware-layout {
            grid-template-columns: 1fr;
          }

          .cards-slider {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 640px) {
          .cards-slider {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

