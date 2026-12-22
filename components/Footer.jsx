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
              href="/"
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
            <p>Clear, independent program information to help you find resources and understand your next steps.</p>
          </div>

          <div>
            <h3>Main resources</h3>
            <a href="/how-to-apply/">How to Apply</a>
            <a href="/documents/">Documents Checklist</a>
            <a href="/find-benefits-you-may-qualify/">Find Benefits</a>
            <a href="/find-government-benefits/">Find Government Benefits</a>
            <a href="/blog/">Blog</a>
          </div>

          <div>
            <h3>State directory</h3>
            <a href="/browse-benefits/">Browse by State</a>

          </div>

          <div>
            <h3>Organization</h3>
            <a href="/about/">About Us</a>
            <a href="/contact/">Contact</a>
          </div>

          <div>
            <h3>Policies</h3>
            <a href="/privacy-policy/">Privacy Policy</a>
            <a href="/term-and-condition/">Terms &amp; Conditions</a>
            <a href="/disclaimer/">Disclaimer</a>
              <a href="/scam/">Scam Alert</a>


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
