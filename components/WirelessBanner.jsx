'use client';

import { Wifi, Check, Star, ArrowRight, Shield, Radio, Smartphone, CreditCard } from 'lucide-react';

export default function WirelessBanner() {
  return (
    <section className="wireless-section">
      <div className="container">
        {/* Main Dark Teal Banner Box */}
        <div className="wireless-card-box">
          <div className="wireless-content-grid">
            {/* Left Headline */}
            <div className="wireless-left">
              <span className="wireless-eyebrow">
                <Wifi size={14} />
                CONNECTIVITY BUNDLES
              </span>
              <h2 className="wireless-title">
                Free wireless if you <br />
                <span className="title-gold-underline">qualify.</span>
              </h2>
              <p className="wireless-sub-lead">
                Prepaid plans from $5/month.
              </p>
              <p className="wireless-desc">
                A laptop without reliable internet cannot help you apply for jobs or attend virtual classes. 
                Pair your computer with government-funded or deeply discounted high-speed home broadband.
              </p>
            </div>

            {/* Middle: 2 Pricing Cards */}
            <div className="wireless-plans-grid">
              {/* Card 1: $0 Free */}
              <div className="plan-card plan-free">
                <div className="plan-top-badge badge-free">$0 / Month</div>
                <h4 className="plan-name">Lifeline Assist</h4>
                <div className="plan-features">
                  <div className="plan-feat">
                    <Check size={14} className="feat-check" />
                    <span>Free monthly 15GB - 25GB data</span>
                  </div>
                  <div className="plan-feat">
                    <Check size={14} className="feat-check" />
                    <span>Free Wi-Fi hotspot device or SIM</span>
                  </div>
                  <div className="plan-feat">
                    <Check size={14} className="feat-check" />
                    <span>$0 contract · Zero hidden fees</span>
                  </div>
                </div>
                <button className="btn-plan btn-plan-gold">
                  <span>See If You Qualify</span>
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Card 2: $5 Low Cost */}
              <div className="plan-card plan-paid">
                <div className="plan-top-badge badge-paid">$5 / Month</div>
                <h4 className="plan-name">Prepaid Internet</h4>
                <div className="plan-features">
                  <div className="plan-feat">
                    <Check size={14} className="feat-check" />
                    <span>High-speed 5G nationwide data</span>
                  </div>
                  <div className="plan-feat">
                    <Check size={14} className="feat-check" />
                    <span>No credit check or deposit needed</span>
                  </div>
                  <div className="plan-feat">
                    <Check size={14} className="feat-check" />
                    <span>Bring your own tablet or hotspot</span>
                  </div>
                </div>
                <button className="btn-plan btn-plan-outline">
                  <span>Shop Plans</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Right: Graphic & Social Proof */}
            <div className="wireless-right-proof">
              <div className="wifi-graphic-wrap">
                <div className="wifi-waves-circle">
                  <Wifi size={38} className="wifi-icon-main" />
                </div>
                <div className="device-mini-laptop">
                  <div className="mini-laptop-screen">
                    <div className="mini-signal-bar">
                      <span></span><span></span><span></span><span></span>
                    </div>
                  </div>
                  <div className="mini-laptop-deck"></div>
                </div>
              </div>

              <div className="rating-box">
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                  ))}
                  <span className="rating-score">4.9 / 5</span>
                </div>
                <div className="rating-sub">Over 12,000 households connected</div>
              </div>
            </div>
          </div>

          {/* Bottom Strip of 4 Trust Pills */}
          <div className="wireless-trust-row">
            <div className="trust-pill">
              <Radio size={16} />
              <span>Nationwide 5G Coverage</span>
            </div>
            <div className="trust-pill">
              <CreditCard size={16} />
              <span>No Credit Checks</span>
            </div>
            <div className="trust-pill">
              <Wifi size={16} />
              <span>Fast Mobile Hotspots</span>
            </div>
            <div className="trust-pill">
              <Smartphone size={16} />
              <span>Keep Your Phone Number</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .wireless-section {
          background: #ffffff;
          padding: 30px 0 85px;
        }

        .wireless-card-box {
          background: #09332b;
          border-radius: var(--radius-2xl);
          padding: 45px 40px 25px;
          color: #ffffff;
          box-shadow: 0 20px 40px rgba(9, 51, 43, 0.22);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .wireless-content-grid {
          display: grid;
          grid-template-columns: 1.2fr 1.6fr 1fr;
          gap: 36px;
          align-items: center;
          margin-bottom: 35px;
        }

        .wireless-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #5eead4;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .wireless-title {
          font-size: 2rem;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin-bottom: 4px;
        }

        .title-gold-underline {
          color: #fbbf24;
          position: relative;
        }

        .wireless-sub-lead {
          font-size: 1.15rem;
          font-weight: 700;
          color: #99f6e4;
          margin-bottom: 12px;
        }

        .wireless-desc {
          font-size: 0.85rem;
          color: #cbd5e1;
          line-height: 1.55;
        }

        /* Plans Grid */
        .wireless-plans-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .plan-card {
          background: #ffffff;
          border-radius: var(--radius-lg);
          padding: 20px 16px 16px;
          color: #0f172a;
          display: flex;
          flex-direction: column;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        .plan-top-badge {
          display: inline-block;
          align-self: flex-start;
          font-size: 0.76rem;
          font-weight: 800;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          margin-bottom: 10px;
        }

        .badge-free {
          background: #fef3c7;
          color: #b45309;
        }

        .badge-paid {
          background: #e6f7f5;
          color: #0f766e;
        }

        .plan-name {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0b342e;
          margin-bottom: 12px;
        }

        .plan-features {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 18px;
          flex: 1;
        }

        .plan-feat {
          display: flex;
          align-items: flex-start;
          gap: 6px;
          font-size: 0.75rem;
          color: #475569;
          line-height: 1.35;
        }

        .feat-check {
          color: #10b981;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .btn-plan {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 9px 12px;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 700;
          transition: all 0.2s ease;
        }

        .btn-plan-gold {
          background: #f59e0b;
          color: #0b342e;
        }

        .btn-plan-gold:hover {
          background: #fbbf24;
        }

        .btn-plan-outline {
          background: #ffffff;
          border: 1.5px solid #0d9488;
          color: #0d9488;
        }

        .btn-plan-outline:hover {
          background: #f0fdfa;
        }

        /* Right Proof */
        .wireless-right-proof {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
        }

        .wifi-graphic-wrap {
          position: relative;
          width: 120px;
          height: 100px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .wifi-waves-circle {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background: rgba(45, 212, 191, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(45, 212, 191, 0.3);
          box-shadow: 0 0 25px rgba(45, 212, 191, 0.2);
        }

        .wifi-icon-main {
          color: #2dd4bf;
        }

        .device-mini-laptop {
          width: 80px;
          margin-top: -10px;
        }

        .mini-laptop-screen {
          background: #1e293b;
          border: 2px solid #0f172a;
          border-radius: 4px 4px 0 0;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mini-signal-bar {
          display: flex;
          gap: 2px;
          align-items: flex-end;
          height: 12px;
        }

        .mini-signal-bar span {
          width: 3px;
          background: #2dd4bf;
          border-radius: 1px;
        }

        .mini-signal-bar span:nth-child(1) { height: 4px; }
        .mini-signal-bar span:nth-child(2) { height: 7px; }
        .mini-signal-bar span:nth-child(3) { height: 10px; }
        .mini-signal-bar span:nth-child(4) { height: 12px; }

        .mini-laptop-deck {
          height: 4px;
          background: #64748b;
          border-radius: 0 0 3px 3px;
        }

        .stars-row {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .rating-score {
          font-size: 0.82rem;
          font-weight: 700;
          color: #fbbf24;
          margin-left: 4px;
        }

        .rating-sub {
          font-size: 0.72rem;
          color: #94a3b8;
          margin-top: 4px;
        }

        /* Bottom Row */
        .wireless-trust-row {
          display: flex;
          align-items: center;
          justify-content: space-around;
          flex-wrap: wrap;
          gap: 14px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .trust-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          font-weight: 600;
          color: #99f6e4;
        }

        @media (max-width: 980px) {
          .wireless-content-grid {
            grid-template-columns: 1fr;
          }

          .wireless-plans-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .wireless-card-box {
            padding: 28px 20px 20px;
          }

          .wireless-plans-grid {
            grid-template-columns: 1fr;
          }

          .wireless-trust-row {
            justify-content: flex-start;
          }
        }
      `}</style>
    </section>
  );
}
