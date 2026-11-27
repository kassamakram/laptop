'use client';

export default function PartnerStrip() {
  const partners = [
    { name: 'National Digital Inclusion Alliance', tag: 'NDIA Affiliate' },
    { name: 'PCs for People', tag: 'Refurbisher Network' },
    { name: 'EveryoneOn', tag: 'Equity Partner' },
    { name: 'ConnectAll', tag: 'Hardware Access' },
    { name: 'Human-I-T', tag: 'Certified Partner' },
  ];

  return (
    <section className="partner-strip">
      <div className="container strip-container">
        <div className="strip-title">
          <span>Supported by digital inclusion partners & vetted community recyclers nationwide</span>
        </div>
        <div className="partners-grid">
          {partners.map((p, idx) => (
            <div key={idx} className="partner-badge">
              <div className="partner-dot"></div>
              <span className="partner-name">{p.name}</span>
              <span className="partner-tag">{p.tag}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .partner-strip {
          border-top: 1px solid #eef2f6;
          border-bottom: 1px solid #eef2f6;
          background: #fafcfe;
          padding: 22px 0;
        }

        .strip-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .strip-title {
          font-size: 0.78rem;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          text-align: center;
        }

        .partners-grid {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 16px 28px;
        }

        .partner-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-full);
          transition: all 0.2s ease;
        }

        .partner-badge:hover {
          border-color: #cbd5e1;
          box-shadow: 0 2px 6px rgba(0,0,0,0.04);
        }

        .partner-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #0d9488;
        }

        .partner-name {
          font-size: 0.85rem;
          font-weight: 700;
          color: #1e293b;
        }

        .partner-tag {
          font-size: 0.72rem;
          font-weight: 600;
          color: #0f766e;
          background: #f0fdfa;
          padding: 2px 6px;
          border-radius: 4px;
        }

        @media (max-width: 768px) {
          .partners-grid {
            gap: 10px;
          }
        }
      `}</style>
    </section>
  );
}
