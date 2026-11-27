'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SvgSymbols from '../../components/SvgSymbols';
import DocumentChecklist from '../../components/DocumentChecklist';
import './documents.css';
import { Sparkles, FileText, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';

export default function DocumentsClient() {
  const handleGoHome = (anchorId) => {
    if (typeof window !== 'undefined') {
      window.location.href = anchorId && anchorId !== 'home' ? `/#${anchorId}` : '/';
    }
  };

  const handleGoState = (stateName) => {
    if (typeof window !== 'undefined') {
      window.location.href = `/?state=${encodeURIComponent(stateName || 'California')}`;
    }
  };

  const handleSearch = (query = '', category = '', state = '') => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams();
      if (query) p.set('q', query);
      if (category) p.set('category', category);
      if (state) p.set('state', state);
      window.location.href = `/?${p.toString()}`;
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="doc-page">
      <SvgSymbols />
      <Header
        onSearch={handleSearch}
        onGoHome={handleGoHome}
        activePage="documents"
      />

      <main>
        {/* ===== Hero ===== */}
        <section className="doc-hero no-print">
          <div className="doc-container">
            <div className="doc-hero-panel">
              <span className="doc-eyebrow">
                <Sparkles size={14} />
                <span>Preparation Guide</span>
              </span>
              <h1>
                Application <span className="doc-accent">Documents Checklist</span>
              </h1>
              <p className="doc-lead">
                Ensure you have all necessary paperwork gathered and verified before applying for tablet or internet assistance. You can interactively tick off items as you prepare them and use the <strong>Print Checklist</strong> button to print a clean paper copy or save it as a PDF.
              </p>

              <div className="doc-hero-meta">
                <span className="doc-meta-item">
                  <CheckCircle2 size={15} style={{ color: '#0b8b95' }} />
                  <span><strong>11 verified</strong> document types</span>
                </span>
                <span className="doc-meta-divider">•</span>
                <span className="doc-meta-item">
                  <ShieldCheck size={15} style={{ color: '#0b8b95' }} />
                  <span><strong>Privacy safe:</strong> No sensitive data stored</span>
                </span>
                <span className="doc-meta-divider">•</span>
                <span className="doc-meta-item">
                  <Printer size={15} style={{ color: '#0b8b95' }} />
                  <span><strong>Print-ready:</strong> Formatted for standard 8.5&quot; x 11&quot; paper</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Checklist Section ===== */}
        <section className="doc-checklist-section">
          <div className="doc-container">
            <div className="doc-checklist-box">
              <DocumentChecklist
                showHeader={false}
                title="Interactive Document Checklist"
                subtitle="Select each document as you locate it. When you are ready, print your checklist to keep with your application records."
              />
            </div>
          </div>
        </section>

        {/* ===== Helpful FAQs Section ===== */}
        <section className="doc-faq-section no-print">
          <div className="doc-container">
            <div className="doc-faq-grid">
              <div className="doc-faq-card">
                <h3>Can I submit photos taken on my phone?</h3>
                <p>
                  Yes, over 95% of assistance providers accept smartphone photos. Ensure all four corners are visible, the lighting is even, and there is no camera flash glare covering text or numbers.
                </p>
              </div>

              <div className="doc-faq-card">
                <h3>What if my address doesn’t match my ID?</h3>
                <p>
                  Submit a secondary proof of address such as a recent electric, water, or internet utility bill, or an active signed lease agreement dated within the last 60 days.
                </p>
              </div>

              <div className="doc-faq-card">
                <h3>Should I mail original documents?</h3>
                <p>
                  No, never send original government documents, Social Security cards, or birth certificates through the mail unless specifically required by an in-person state social services office.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onGoHome={handleGoHome} onGoState={handleGoState} />
    </div>
  );
}
