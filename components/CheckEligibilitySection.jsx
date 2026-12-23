'use client';

import { useState } from 'react';
import { sendWebsiteForm } from '../lib/emailjs';

const BENEFITS = [
  'SNAP & EBT',
  'Medicaid',
  'WIC',
  'SSI',
  'SSDI',
  'SUN Bucks',
  'LIHEAP',
];

export default function CheckEligibilitySection({ onSearch }) {
  const [benefit, setBenefit] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await sendWebsiteForm('Benefit Eligibility', e.currentTarget).catch((error) => console.error('EmailJS submission failed:', error));
    const params = benefit ? `?benefit=${encodeURIComponent(benefit)}` : '';
    window.location.href = `/find-benefits-you-may-qualify/${params}`;
  };

  return (
    <section className="section" id="check-eligibility">
      <div className="container state-layout" style={{ gridTemplateColumns: '1.15fr .85fr' }}>
        <div className="state-copy reveal">
          <div className="overline">Check Eligibility</div>
          <h2>Every Benefit Has Its Own Eligibility Requirements</h2>
          <p>
            Income limits, household size, age, disability status and other qualifying factors can affect your
            eligibility. Explore the requirements for individual programs to understand who can qualify and
            what you may need before applying.
          </p>
          <div className="checks">
            <span><b>✓</b>Income and household size limits</span>
            <span><b>✓</b>Age and qualifying conditions</span>
            <span><b>✓</b>Program-specific requirements</span>
          </div>
        </div>

        <form className="state-finder card reveal" onSubmit={handleSubmit}>
          <h3>See if You Qualify</h3>
          <div className="field">
            <label htmlFor="eligibilityBenefit">Select Your Benefit</label>
            <select
              id="eligibilityBenefit"
              name="benefit"
              value={benefit}
              onChange={(e) => setBenefit(e.target.value)}
            >
              <option value="">Choose a benefit</option>
              {BENEFITS.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary" type="submit">
            Check Eligibility →
          </button>
        </form>
      </div>
    </section>
  );
}
