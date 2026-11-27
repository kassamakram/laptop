'use client';

import { useState } from 'react';
import { Laptop, ArrowRight, Menu, X, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="navbar-wrapper">
      <div className="container nav-container">
        <a href="#" className="nav-brand">
          <div className="logo-icon-box">
            <Laptop className="logo-icon" size={20} strokeWidth={2.3} />
            <Sparkles className="logo-sparkle" size={10} />
          </div>
          <span className="brand-text">
            Free Laptop <span className="brand-accent">Finder</span>
          </span>
        </a>

        <nav className="nav-links desktop-nav">
          <a href="#how-it-works" className="nav-link">How it Works</a>
          <a href="#programs" className="nav-link">Programs</a>
          <a href="#eligibility" className="nav-link">Eligibility</a>
          <a href="#states" className="nav-link">States</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </nav>

        <div className="nav-actions">
          <a href="#get-started" className="btn-nav-primary">
            <span>Find Assistance</span>
            <ArrowRight size={15} />
          </a>
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
          <a href="#programs" onClick={() => setMobileMenuOpen(false)}>Programs</a>
          <a href="#eligibility" onClick={() => setMobileMenuOpen(false)}>Eligibility</a>
          <a href="#states" onClick={() => setMobileMenuOpen(false)}>States</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
          <a href="#get-started" className="btn-nav-primary full-width" onClick={() => setMobileMenuOpen(false)}>
            <span>Find Assistance</span>
            <ArrowRight size={15} />
          </a>
        </div>
      )}

      <style jsx>{`
        .navbar-wrapper {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(226, 232, 240, 0.7);
          transition: all 0.2s ease;
        }

        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo-icon-box {
          position: relative;
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: linear-gradient(135deg, #0e4c41 0%, #156d5e 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          box-shadow: 0 4px 10px rgba(14, 76, 65, 0.2);
        }

        .logo-sparkle {
          position: absolute;
          top: 4px;
          right: 4px;
          color: #fcd34d;
        }

        .brand-text {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 800;
          color: #0b342e;
          letter-spacing: -0.02em;
        }

        .brand-accent {
          color: #176559;
          font-weight: 700;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-link {
          font-size: 0.92rem;
          font-weight: 500;
          color: #475569;
          transition: color 0.15s ease;
          position: relative;
        }

        .nav-link:hover {
          color: #0b342e;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .btn-nav-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 20px;
          background: #0b352e;
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 600;
          border-radius: var(--radius-full);
          transition: all 0.2s ease;
          box-shadow: 0 2px 6px rgba(11, 53, 46, 0.15);
        }

        .btn-nav-primary:hover {
          background: #114e44;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(11, 53, 46, 0.22);
        }

        .mobile-toggle {
          display: none;
          color: #0b342e;
          padding: 6px;
        }

        .mobile-menu {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 20px 24px;
          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
        }

        .full-width {
          width: 100%;
          justify-content: center;
        }

        @media (max-width: 868px) {
          .desktop-nav {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}

