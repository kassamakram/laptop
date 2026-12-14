'use client';

import { POPULAR_PROGRAMS_DATA } from '../data/benefitsData';

export default function PopularProgramsSection({ onSelectProgram }) {
  return (
    <section className="section soft" id="programs">
      <div className="container popular-wrap">
        <div className="popular-intro">
          <div className="overline">Popular Programs &amp; Benefits</div>
          <h2>Know the Programs That Offer Support</h2>
          <p>Check popular programs from grocery assistance and healthcare to disability benefits. Understand their requirements and learn what steps you can take to get started.</p>
        </div>
        <div className="popular-stack-shell">
          <div className="popular-track">
            {POPULAR_PROGRAMS_DATA.map((prog) => (
              <article
                key={prog.code}
                className={`popular-card ${prog.toneClass}`}
                style={{ cursor: 'pointer' }}
                onClick={() => onSelectProgram && onSelectProgram(prog.query)}
              >
                <div className="popular-card-top">
                  <span className="popular-badge">{prog.badge}</span>
                  <span className="popular-code">{prog.code}</span>
                </div>
                <div className="popular-icon">{prog.iconEmoji}</div>
                <div className="popular-body">
                  <h3>{prog.title}</h3>
                  <p>{prog.desc}</p>
                </div>
                <div className="popular-link">{prog.linkText}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
