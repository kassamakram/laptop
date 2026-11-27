'use client';

export default function Footer({ onGoHome, onGoState }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a 
              className="brand" 
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onGoHome && onGoHome('home');
              }}
            >
              <span className="brand-symbol">
                <svg>
                  <use href="#i-leaf" />
                </svg>
              </span>
              <span>
                <strong>Free Benefits Insider</strong>
                <small>Independent benefits information</small>
              </span>
            </a>
            <p>Clear, independent program information to help you find resources and understand your next steps.</p>
          </div>

          <div>
            <h3>Main resources</h3>
            <a href="/how-to-apply">How to Apply</a>
            <a href="/documents">Documents Checklist</a>
            <a href="#categories" onClick={(e) => { e.preventDefault(); onGoHome && onGoHome('categories'); }}>Find Benefits</a>
            <a href="#calculators" onClick={(e) => { e.preventDefault(); onGoHome && onGoHome('calculators'); }}>Calculators</a>
            <a href="#education" onClick={(e) => { e.preventDefault(); onGoHome && onGoHome('education'); }}>Education Funding</a>
            <a href="#technology" onClick={(e) => { e.preventDefault(); onGoHome && onGoHome('technology'); }}>Technology Assistance</a>
          </div>

          <div>
            <h3>State directory</h3>
            <a href="#states" onClick={(e) => { e.preventDefault(); onGoHome && onGoHome('states'); }}>Browse by State</a>
            <a href="#state" onClick={(e) => { e.preventDefault(); onGoState ? onGoState('California') : (onGoHome && onGoHome('states')); }}>California</a>
            <a href="#states" onClick={(e) => { e.preventDefault(); onGoHome && onGoHome('states'); }}>State Resources</a>
          </div>

          <div>
            <h3>Organization</h3>
            <a href="/about">About Us</a>
            <a href="#editorial" onClick={(e) => { e.preventDefault(); onGoHome && onGoHome('editorial'); }}>Editorial Process</a>
            <a href="#editorial" onClick={(e) => { e.preventDefault(); onGoHome && onGoHome('editorial'); }}>Contributors</a>
            <a href="/contact">Contact</a>
          </div>

          <div>
            <h3>Policies</h3>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/term-and-condition">Terms &amp; Conditions</a>
            <a href="/disclaimer">Disclaimer</a>

            <a href="#editorial" onClick={(e) => { e.preventDefault(); onGoHome && onGoHome('editorial'); }}>Source Standards</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {currentYear} Free Benefits Insider • Independent, not affiliated with any government agency
          </span>
          <span>
            Interactive front-end design prototype · Verify all content before publishing
          </span>
        </div>
      </div>
    </footer>
  );
}
