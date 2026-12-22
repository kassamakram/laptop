'use client';

import { useState, useEffect } from 'react';

export default function Header({ onSearch, onGoHome }) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchPopOpen, setSearchPopOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [miniSearchQuery, setMiniSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setCompact(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMiniSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(miniSearchQuery.trim());
    }
    setSearchPopOpen(false);
  };

  const handleTopicClick = (topic) => {
    setMegaOpen(false);
    if (onSearch) {
      onSearch(topic);
    }
  };

  return (
    <>
      <div className="topline">
        <div className="container">
          <span>Independent benefits information · Not a government website</span>
          <span className="links">
            <a href="/about/">About Us</a>
            <a href="/#editorial" onClick={() => onGoHome && onGoHome('editorial')}>Editorial Process</a>
            <a href="/contact/">Contact</a>
          </span>
        </div>
      </div>

      <header className={`site-header ${compact ? 'compact' : ''}`} id="header">
        <div className="container navrow">
          <a
            href="/"
            className="brand"
            onClick={(e) => {
              if (onGoHome && window.location.pathname === '/') {
                e.preventDefault();
                onGoHome('home');
              }
            }}
          >
            <span className="brand-symbol">
              <svg>
                <use href="/" />
              </svg>
            </span>
            <span>
              <strong>Free Benefits Insider</strong>
              <small>Independent benefits information</small>
            </span>
          </a>

          <nav className="nav-main" aria-label="Main navigation">
            <a
              className="nav-link"
              href="/about/"
            >
              About
            </a>
            <a
              className="nav-link"
              href="/how-to-apply/"
              onClick={() => onGoHome && onGoHome('calculators')}
            >
              How To Apply
            </a>
            <a
              className="nav-link"
              href="/documents/"
            >
              Documents
            </a>
            <a
              className="nav-link"
              href="/browse-benefits/"
              onClick={() => onGoHome && onGoHome('education')}
            >
Browse Benefits            </a>

               <a
              className="nav-link"
              href="/find-benefits-you-may-qualify/"
              onClick={() => onGoHome && onGoHome('education')}
            >
             Find Benefits
            </a>
             <a
              className="nav-link"
              href="/find-government-benefits/"
              onClick={() => onGoHome && onGoHome('education')}
            >
             Find Government Benefits
            </a>

               <a
              className="nav-link"
              href="/blog/"
            >
              Blog
            </a>
            <a
              className="nav-link"
              href="/contact/"
            >
              Contact
            </a>
          </nav>

          <div className="nav-tools">
            <button
              className="search-toggle"
              id="searchToggle"
              aria-label="Open search"
              aria-expanded={searchPopOpen}
              onClick={() => {
                setSearchPopOpen(!searchPopOpen);
                setMegaOpen(false);
              }}
            >
              <svg className="icon-inline">
                <use href="#i-search" />
              </svg>
            </button>
            <button
              className="menu-toggle"
              id="menuToggle"
              aria-label="Open menu"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <div className={`mega ${megaOpen ? 'open' : ''}`} id="megaPanel">
          <div className="mega-inner">
            <div>
              <h3>Food assistance</h3>
              <button type="button" onClick={() => handleTopicClick('SNAP')}>SNAP &amp; EBT <span>→</span></button>
              <button type="button" onClick={() => handleTopicClick('WIC')}>WIC <span>→</span></button>
              <button type="button" onClick={() => handleTopicClick('SUN Bucks')}>SUN Bucks <span>→</span></button>
              <button type="button" onClick={() => handleTopicClick('school meals')}>School meals <span>→</span></button>
            </div>
            <div>
              <h3>Health &amp; household support</h3>
              <button type="button" onClick={() => handleTopicClick('Medicaid')}>Medicaid &amp; CHIP <span>→</span></button>
              <button type="button" onClick={() => handleTopicClick('cash assistance')}>Cash assistance <span>→</span></button>
              <button type="button" onClick={() => handleTopicClick('disability')}>Disability benefits <span>→</span></button>
              <button type="button" onClick={() => handleTopicClick('energy')}>Energy assistance <span>→</span></button>
            </div>
            <div>
              <h3>Getting started</h3>
              <button type="button" onClick={() => handleTopicClick('application help')}>Application help <span>→</span></button>
              <button type="button" onClick={() => handleTopicClick('documents')}>Required documents <span>→</span></button>
              <button type="button" onClick={() => handleTopicClick('renewals')}>Renewals <span>→</span></button>
              <button type="button" onClick={() => handleTopicClick('benefit comparisons')}>Benefit comparisons <span>→</span></button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${mobileNavOpen ? 'open' : ''}`} id="mobileNav">
          <a href="/about/">About</a>
          <a href="/how-to-apply/">How To Apply</a>
          <a href="/documents/">Documents Checklist</a>
          <a href="#states" onClick={() => { setMobileNavOpen(false); onGoHome && onGoHome('states'); }}>By State</a>
          <a href="#calculators" onClick={() => { setMobileNavOpen(false); onGoHome && onGoHome('calculators'); }}>Calculators</a>
          <a href="#education" onClick={() => { setMobileNavOpen(false); onGoHome && onGoHome('education'); }}>Education</a>
          <a href="#technology" onClick={() => { setMobileNavOpen(false); onGoHome && onGoHome('technology'); }}>Technology Help</a>
          <a href="#editorial" onClick={() => { setMobileNavOpen(false); onGoHome && onGoHome('editorial'); }}>Editorial Process</a>
        </div>

        {/* Search Popover */}
        <div className={`search-pop ${searchPopOpen ? 'open' : ''}`} id="searchPop">
          <form id="miniSearch" onSubmit={handleMiniSearchSubmit}>
            <input
              id="miniSearchInput"
              aria-label="Search benefits"
              placeholder="SNAP, Medicaid, scholarships…"
              value={miniSearchQuery}
              onChange={(e) => setMiniSearchQuery(e.target.value)}
              autoFocus={searchPopOpen}
            />
            <button className="btn btn-primary btn-small" type="submit">Search →</button>
          </form>
        </div>
      </header>
    </>
  );
}
