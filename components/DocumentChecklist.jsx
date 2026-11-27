'use client';

import { useState } from 'react';
import {
  CheckSquare,
  Square,
  Printer,
  Sparkles,
  Info,
  CheckCircle2,
  FileCheck,
  ShieldAlert,
  RotateCcw,
  Download,
} from 'lucide-react';

export const CHECKLIST_CATEGORIES = [
  {
    id: 'identity',
    title: '1. Identity Verification',
    badge: 'Required',
    note: 'Must be current, unexpired, and clearly show your legal name and date of birth.',
    items: [
      {
        id: 'id-state',
        title: 'State Driver’s License or Real ID Card',
        purpose: 'Primary government verification of applicant identity and legal age.',
        accepted: 'Clear color photo or PDF scan (front and back).',
        required: true,
      },
      {
        id: 'id-passport',
        title: 'U.S. Passport or Passport Card',
        purpose: 'Federal identity and citizenship / permanent resident verification.',
        accepted: 'Photo & personal data page with unexpired date.',
        required: true,
      },
      {
        id: 'id-tribal',
        title: 'Tribal Identification or BIA Document',
        purpose: 'Identity verification for applicants qualifying through Tribal programs.',
        accepted: 'Official tribal photo card or Bureau of Indian Affairs letter.',
        required: false,
      },
      {
        id: 'id-military',
        title: 'U.S. Military or Veterans ID Card',
        purpose: 'Verification for active military, veterans, and military dependents.',
        accepted: 'Official Department of Defense or VA card.',
        required: false,
      },
    ],
  },
  {
    id: 'benefit-income',
    title: '2. Income or Government Benefit Proof',
    badge: 'Required (1 of these)',
    note: 'Provide official documentation from within the last 12 months confirming benefit participation or qualifying income (typically under 200% Federal Poverty Guidelines).',
    items: [
      {
        id: 'ben-snap',
        title: 'SNAP / EBT Official Award or Benefit Notice',
        purpose: 'Confirms qualifying participation in the Supplemental Nutrition Assistance Program.',
        accepted: 'Notice of action or award letter showing applicant name and active dates.',
        required: true,
      },
      {
        id: 'ben-medicaid',
        title: 'Medicaid or Medi-Cal Eligibility Notice',
        purpose: 'Proves current enrollment in state Medicaid assistance.',
        accepted: 'State Medicaid award letter, renewal approval, or member notice.',
        required: true,
      },
      {
        id: 'ben-ssi',
        title: 'SSI or SSDI Annual Benefit Statement',
        purpose: 'Verifies Supplemental Security Income or Social Security Disability.',
        accepted: 'Current year SSA-1099 or official SSA benefit verification letter.',
        required: true,
      },
      {
        id: 'inc-tax',
        title: 'Prior Year Federal Tax Return (IRS 1040) or W-2',
        purpose: 'For income-based qualification: verifies household gross annual income.',
        accepted: 'First 2 pages of Form 1040 or all employer W-2 statements.',
        required: false,
      },
      {
        id: 'inc-paystubs',
        title: 'Recent Pay Stubs (Last 3 Consecutive Periods)',
        purpose: 'Used when tax returns do not reflect a recent reduction in income.',
        accepted: 'Three consecutive pay stubs showing employee name, pay dates, and gross earnings.',
        required: false,
      },
    ],
  },
  {
    id: 'residency',
    title: '3. Proof of Residential Address',
    badge: 'Required',
    note: 'Must show the physical street address where the tablet or device will be delivered. P.O. Boxes are not eligible for hardware shipments.',
    items: [
      {
        id: 'res-utility',
        title: 'Recent Utility Bill (Electric, Water, Gas, or Internet)',
        purpose: 'Verifies current physical address within the program’s operating territory.',
        accepted: 'Statement dated within the past 60 days showing service address and applicant name.',
        required: true,
      },
      {
        id: 'res-lease',
        title: 'Current Signed Residential Lease or Mortgage Statement',
        purpose: 'Confirms active residency agreement at the listed address.',
        accepted: 'Signed lease agreement showing tenant name, address, and expiration date.',
        required: true,
      },
      {
        id: 'res-mail',
        title: 'Official Government or Benefit Agency Correspondence',
        purpose: 'Alternative address verification if utilities are included in rent.',
        accepted: 'Official government agency letter dated within 60 days displaying address.',
        required: false,
      },
    ],
  },
  {
    id: 'student-education',
    title: '4. Student, Senior, or Education Verification',
    badge: 'Program-Specific',
    note: 'Required only when applying through school districts, community colleges, or university student technology grants.',
    items: [
      {
        id: 'edu-enroll',
        title: 'Official School Enrollment Letter or Term Schedule',
        purpose: 'Confirms active student status for school tablet loaner or grant programs.',
        accepted: 'Registrar verification letter, term schedule, or current student ID.',
        required: false,
      },
      {
        id: 'edu-lunch',
        title: 'National School Lunch Program (NSLP) Letter',
        purpose: 'Demonstrates household eligibility through free/reduced school meal programs.',
        accepted: 'School district approval notification for the current academic year.',
        required: false,
      },
      {
        id: 'edu-pell',
        title: 'Federal Pell Grant Award Confirmation',
        purpose: 'Qualifies college students for low-income educational device grants.',
        accepted: 'Financial aid award letter showing active Pell Grant disbursement.',
        required: false,
      },
    ],
  },
];

export default function DocumentChecklist({
  showHeader = true,
  title = 'Application Documents Checklist',
  subtitle = 'Check off each document as you gather it. Use the print button to print or save a clean checklist PDF for your application.',
}) {
  const [checked, setChecked] = useState({});
  const [filter, setFilter] = useState('all'); // 'all' | 'required'

  // Flatten all items
  const allItems = CHECKLIST_CATEGORIES.flatMap((c) => c.items);
  const requiredItems = allItems.filter((i) => i.required);
  const displayCategories = CHECKLIST_CATEGORIES.map((cat) => ({
    ...cat,
    items: filter === 'required' ? cat.items.filter((i) => i.required) : cat.items,
  })).filter((cat) => cat.items.length > 0);

  const totalCount = allItems.length;
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / totalCount) * 100);

  const toggleItem = (id) => {
    setChecked((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectAll = () => {
    const next = {};
    allItems.forEach((item) => {
      next[item.id] = true;
    });
    setChecked(next);
  };

  const handleClearAll = () => {
    setChecked({});
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="dcl-wrapper" id="document-checklist-root">
      {/* ===== Formal Printable Header (Only visible in Print) ===== */}
      <div className="dcl-print-header">
        <div className="dcl-print-badge">OFFICIAL APPLICATION PREPARATION DOCUMENT</div>
        <h1 className="dcl-print-title">Free Government iPad &amp; Tablet Assistance Checklist</h1>
        <p className="dcl-print-subtitle">
          Complete and verify this required documents checklist before submitting your official application to authorized providers, school districts, or nonprofit organizations.
        </p>

        <div className="dcl-print-metadata-box">
          <div className="dcl-meta-field">
            <span className="dcl-meta-label">Applicant Legal Name:</span>
            <span className="dcl-meta-line">___________________________________________________</span>
          </div>
          <div className="dcl-meta-field">
            <span className="dcl-meta-label">Application Date:</span>
            <span className="dcl-meta-line">____________________</span>
          </div>
          <div className="dcl-meta-field">
            <span className="dcl-meta-label">Target Program / Provider:</span>
            <span className="dcl-meta-line">___________________________________________________</span>
          </div>
          <div className="dcl-meta-field">
            <span className="dcl-meta-label">Physical Street Address:</span>
            <span className="dcl-meta-line">___________________________________________________</span>
          </div>
        </div>
      </div>

      {/* ===== Screen Top Header ===== */}
      {showHeader && (
        <div className="dcl-header no-print">
          <div className="dcl-header-text">
            <div className="dcl-eyebrow">
              <Sparkles size={14} />
              <span>Step-by-step verification</span>
            </div>
            <h2 className="dcl-main-title">{title}</h2>
            <p className="dcl-main-sub">{subtitle}</p>
          </div>

          <div className="dcl-header-actions">
            <button
              type="button"
              className="dcl-btn-print"
              onClick={handlePrint}
              title="Print checklist or save as PDF"
            >
              <Printer size={16} />
              <span>Print Checklist</span>
            </button>
          </div>
        </div>
      )}

      {/* ===== Interactive Progress & Controls Bar ===== */}
      <div className="dcl-controls-card no-print">
        <div className="dcl-progress-info">
          <div className="dcl-progress-label">
            <FileCheck size={16} className="dcl-teal-icon" />
            <span>
              Preparation Progress: <strong>{checkedCount}</strong> of <strong>{totalCount}</strong> ready
            </span>
          </div>
          <span className="dcl-progress-pill">{progressPercent}% complete</span>
        </div>

        <div className="dcl-progress-bar-track" aria-hidden="true">
          <div
            className="dcl-progress-bar-fill"
            style={{ width: `${Math.max(progressPercent, 4)}%` }}
          />
        </div>

        <div className="dcl-toolbar">
          <div className="dcl-filter-tabs">
            <button
              type="button"
              className={`dcl-tab-btn ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Documents ({allItems.length})
            </button>
            <button
              type="button"
              className={`dcl-tab-btn ${filter === 'required' ? 'is-active' : ''}`}
              onClick={() => setFilter('required')}
            >
              Required Only ({requiredItems.length})
            </button>
          </div>

          <div className="dcl-batch-actions">
            <button
              type="button"
              className="dcl-text-btn"
              onClick={handleSelectAll}
            >
              Select All
            </button>
            <span className="dcl-dot">•</span>
            <button
              type="button"
              className="dcl-text-btn"
              onClick={handleClearAll}
            >
              <RotateCcw size={12} />
              <span>Clear</span>
            </button>
            <span className="dcl-dot">•</span>
            <button
              type="button"
              className="dcl-btn-print-mini"
              onClick={handlePrint}
            >
              <Printer size={13} />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* ===== Checklist Categories & Items ===== */}
      <div className="dcl-categories-list">
        {displayCategories.map((cat) => (
          <div key={cat.id} className="dcl-category-block">
            <div className="dcl-category-header">
              <div className="dcl-category-title-wrap">
                <h3 className="dcl-category-title">{cat.title}</h3>
                <span className="dcl-cat-badge">{cat.badge}</span>
              </div>
              <p className="dcl-category-note">{cat.note}</p>
            </div>

            <div className="dcl-items-grid">
              {cat.items.map((item) => {
                const isChecked = Boolean(checked[item.id]);
                return (
                  <div
                    key={item.id}
                    className={`dcl-item-card ${isChecked ? 'is-checked' : ''}`}
                    onClick={() => toggleItem(item.id)}
                    role="checkbox"
                    aria-checked={isChecked}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        toggleItem(item.id);
                      }
                    }}
                  >
                    <div className="dcl-checkbox-col">
                      <span className="dcl-screen-check no-print">
                        {isChecked ? (
                          <CheckSquare size={20} className="dcl-checked-ico" />
                        ) : (
                          <Square size={20} className="dcl-unchecked-ico" />
                        )}
                      </span>
                      {/* Printable Box (Always square box for paper) */}
                      <span className="dcl-print-box print-only">
                        {isChecked ? '[✓]' : '[  ]'}
                      </span>
                    </div>

                    <div className="dcl-item-body">
                      <div className="dcl-item-title-row">
                        <h4 className="dcl-item-title">{item.title}</h4>
                        {item.required && (
                          <span className="dcl-required-tag">Required</span>
                        )}
                      </div>
                      <p className="dcl-item-purpose">{item.purpose}</p>
                      <div className="dcl-item-accepted">
                        <span className="dcl-accepted-label">Accepted format:</span>{' '}
                        <span className="dcl-accepted-text">{item.accepted}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* ===== Helpful Photography / Scanning Tips Box ===== */}
      <div className="dcl-tips-card">
        <div className="dcl-tips-icon">
          <Info size={20} />
        </div>
        <div className="dcl-tips-content">
          <h4 className="dcl-tips-heading">Tips for Fast Approval</h4>
          <ul className="dcl-tips-list">
            <li>
              <strong>Clear Smartphone Photos Accepted:</strong> Lay documents flat on a dark, well-lit surface and capture all four corners with zero flash glare.
            </li>
            <li>
              <strong>Check Expiration Dates:</strong> ID cards and utility bills must be unexpired or within the required 60-day window.
            </li>
            <li>
              <strong>Matching Names:</strong> Ensure the applicant name matches across your ID, benefit letters, and application form.
            </li>
          </ul>
        </div>
      </div>

      {/* ===== Privacy & Anti-Scam Callout ===== */}
      <div className="dcl-security-card">
        <div className="dcl-sec-icon">
          <ShieldAlert size={20} />
        </div>
        <div className="dcl-sec-content">
          <strong>Security Notice:</strong> Free Government iPad Insider is an independent informational guide. Never submit your Social Security card, passwords, or bank account PINs to third-party or unverified sites. Only submit paperwork through the verified provider’s secure official portal.
        </div>
      </div>

      {/* ===== Formal Printable Footer Signature (Only visible in Print) ===== */}
      <div className="dcl-print-footer print-only">
        <div className="dcl-sign-row">
          <div className="dcl-sign-block">
            <span className="dcl-sign-label">Applicant Signature:</span>
            <div className="dcl-sign-line">________________________________________________</div>
          </div>
          <div className="dcl-sign-block">
            <span className="dcl-sign-label">Date Completed:</span>
            <div className="dcl-sign-line">____________________</div>
          </div>
        </div>
        <p className="dcl-print-disclaimer">
          This checklist is prepared as a free educational tool for eligible households seeking technology assistance. Always confirm exact requirements with the designated organization before submitting applications.
        </p>
      </div>

      <style jsx>{`
        .dcl-wrapper {
          width: 100%;
          font-family: inherit;
          color: #17324a;
        }

        /* Screen Header */
        .dcl-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .dcl-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #0b8b95;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .dcl-main-title {
          font-size: clamp(1.8rem, 2.8vw, 2.3rem);
          font-weight: 800;
          color: #0d2f47;
          margin: 0 0 8px;
          letter-spacing: -0.03em;
          line-height: 1.2;
        }

        .dcl-main-sub {
          margin: 0;
          color: #648096;
          font-size: 14.5px;
          line-height: 1.55;
          max-width: 680px;
        }

        .dcl-btn-print {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #087f83;
          color: #ffffff;
          padding: 12px 22px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(8, 127, 131, 0.25);
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .dcl-btn-print:hover {
          background: #06676a;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(8, 127, 131, 0.32);
        }

        /* Controls Card */
        .dcl-controls-card {
          background: #f7fbfd;
          border: 1px solid #e2edf3;
          border-radius: 18px;
          padding: 18px 22px;
          margin-bottom: 26px;
        }

        .dcl-progress-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
          font-size: 13.5px;
        }

        .dcl-progress-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #0d2f47;
        }

        .dcl-teal-icon {
          color: #0b8b95;
        }

        .dcl-progress-pill {
          background: #e6f6f7;
          color: #097b83;
          font-size: 12px;
          font-weight: 800;
          padding: 3px 10px;
          border-radius: 999px;
        }

        .dcl-progress-bar-track {
          width: 100%;
          height: 8px;
          background: #e2edf2;
          border-radius: 999px;
          overflow: hidden;
          margin-bottom: 16px;
        }

        .dcl-progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #14b8a6, #0b8b95);
          border-radius: 999px;
          transition: width 0.3s ease;
        }

        .dcl-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          padding-top: 10px;
          border-top: 1px solid #e7eff4;
        }

        .dcl-filter-tabs {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .dcl-tab-btn {
          background: transparent;
          border: 1px solid transparent;
          color: #648096;
          font-size: 12.5px;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .dcl-tab-btn.is-active {
          background: #ffffff;
          color: #0d2f47;
          border-color: #dbe7ef;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
        }

        .dcl-batch-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .dcl-text-btn {
          background: none;
          border: none;
          color: #0b8b95;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px;
        }

        .dcl-text-btn:hover {
          color: #076269;
          text-decoration: underline;
        }

        .dcl-dot {
          color: #c4d5e2;
        }

        .dcl-btn-print-mini {
          background: #ffffff;
          border: 1px solid #d4e4ed;
          color: #087780;
          font-size: 12px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s ease;
        }

        .dcl-btn-print-mini:hover {
          background: #f0f8fa;
          border-color: #0b8b95;
        }

        /* Category Blocks */
        .dcl-categories-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 24px;
        }

        .dcl-category-block {
          background: #ffffff;
          border: 1px solid #e7eff4;
          border-radius: 20px;
          padding: 24px 26px;
          box-shadow: 0 4px 16px rgba(13, 47, 71, 0.03);
        }

        .dcl-category-header {
          margin-bottom: 18px;
        }

        .dcl-category-title-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 6px;
        }

        .dcl-category-title {
          font-size: 1.18rem;
          font-weight: 800;
          color: #0d2f47;
          margin: 0;
          letter-spacing: -0.02em;
        }

        .dcl-cat-badge {
          background: #edf8f8;
          color: #0b8b95;
          font-size: 11px;
          font-weight: 800;
          padding: 3px 9px;
          border-radius: 999px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .dcl-category-note {
          color: #648096;
          font-size: 13px;
          line-height: 1.5;
          margin: 0;
        }

        .dcl-items-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 10px;
        }

        /* Item Cards */
        .dcl-item-card {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 14px 18px;
          border-radius: 14px;
          background: #fafcfe;
          border: 1px solid #edf3f7;
          cursor: pointer;
          transition: all 0.2s ease;
          user-select: none;
        }

        .dcl-item-card:hover {
          background: #ffffff;
          border-color: #cde1ec;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(13, 47, 71, 0.04);
        }

        .dcl-item-card.is-checked {
          background: #f1faf9;
          border-color: #a7e4de;
        }

        .dcl-checkbox-col {
          display: flex;
          align-items: center;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .dcl-checked-ico {
          color: #0b8b95;
        }

        .dcl-unchecked-ico {
          color: #a3b6c5;
        }

        .dcl-item-body {
          flex-grow: 1;
        }

        .dcl-item-title-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 4px;
        }

        .dcl-item-title {
          font-size: 14px;
          font-weight: 700;
          color: #0d2f47;
          margin: 0;
          line-height: 1.35;
        }

        .dcl-item-card.is-checked .dcl-item-title {
          color: #09686e;
        }

        .dcl-required-tag {
          font-size: 10.5px;
          font-weight: 700;
          color: #dc2626;
          background: #fee2e2;
          padding: 1px 7px;
          border-radius: 6px;
          text-transform: uppercase;
        }

        .dcl-item-purpose {
          color: #556e82;
          font-size: 12.5px;
          line-height: 1.45;
          margin: 0 0 6px;
        }

        .dcl-item-accepted {
          font-size: 12px;
          color: #648096;
        }

        .dcl-accepted-label {
          font-weight: 700;
          color: #3b5266;
        }

        .dcl-accepted-text {
          color: #0b8b95;
          font-weight: 500;
        }

        /* Tips and Security Cards */
        .dcl-tips-card {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          background: #f2f9fa;
          border: 1px solid #dbeff1;
          border-radius: 16px;
          padding: 18px 22px;
          margin-bottom: 14px;
        }

        .dcl-tips-icon {
          color: #0b8b95;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .dcl-tips-heading {
          font-size: 14px;
          font-weight: 800;
          color: #0d2f47;
          margin: 0 0 6px;
        }

        .dcl-tips-list {
          margin: 0;
          padding-left: 18px;
          color: #536c80;
          font-size: 13px;
          line-height: 1.55;
        }

        .dcl-tips-list li {
          margin-bottom: 4px;
        }

        .dcl-security-card {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #fffbf2;
          border: 1px solid #fae8c8;
          border-radius: 14px;
          padding: 14px 18px;
          font-size: 12.5px;
          color: #7c5812;
          line-height: 1.5;
        }

        .dcl-sec-icon {
          color: #b45309;
          margin-top: 2px;
          flex-shrink: 0;
        }

        /* Print visibility helpers */
        .print-only {
          display: none !important;
        }

        .dcl-print-header {
          display: none;
        }

        .dcl-print-footer {
          display: none;
        }

        /* ===== PRINT STYLES ===== */
        @media print {
          .no-print {
            display: none !important;
          }

          .print-only {
            display: block !important;
          }

          .dcl-wrapper {
            background: white !important;
            color: #000000 !important;
            padding: 0 !important;
          }

          .dcl-print-header {
            display: block !important;
            margin-bottom: 24px;
            padding-bottom: 16px;
            border-bottom: 2px solid #000000;
          }

          .dcl-print-badge {
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 0.15em;
            color: #333333;
            text-transform: uppercase;
            margin-bottom: 6px;
          }

          .dcl-print-title {
            font-size: 22px;
            font-weight: 900;
            color: #000000;
            margin: 0 0 6px;
          }

          .dcl-print-subtitle {
            font-size: 12px;
            color: #444444;
            line-height: 1.4;
            margin: 0 0 16px;
          }

          .dcl-print-metadata-box {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px 24px;
            background: #f8f8f8;
            padding: 12px 16px;
            border: 1px solid #cccccc;
            border-radius: 6px;
            font-size: 11px;
          }

          .dcl-meta-field {
            display: flex;
            flex-direction: column;
            gap: 3px;
          }

          .dcl-meta-label {
            font-weight: 700;
            color: #111111;
          }

          .dcl-meta-line {
            color: #666666;
            font-size: 10px;
          }

          .dcl-categories-list {
            gap: 18px !important;
          }

          .dcl-category-block {
            border: 1px solid #999999 !important;
            border-radius: 8px !important;
            padding: 14px 16px !important;
            background: #ffffff !important;
            box-shadow: none !important;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .dcl-category-title {
            font-size: 14px !important;
            color: #000000 !important;
          }

          .dcl-category-note {
            font-size: 11px !important;
            color: #333333 !important;
          }

          .dcl-items-grid {
            gap: 8px !important;
          }

          .dcl-item-card {
            border: 1px solid #bbbbbb !important;
            border-radius: 6px !important;
            padding: 8px 12px !important;
            background: #ffffff !important;
            box-shadow: none !important;
            break-inside: avoid;
          }

          .dcl-item-title {
            font-size: 12px !important;
            color: #000000 !important;
          }

          .dcl-item-purpose {
            font-size: 10.5px !important;
            color: #333333 !important;
            margin-bottom: 2px !important;
          }

          .dcl-item-accepted {
            font-size: 10px !important;
            color: #444444 !important;
          }

          .dcl-accepted-text {
            color: #111111 !important;
            font-weight: 600 !important;
          }

          .dcl-print-box {
            font-family: monospace;
            font-size: 14px;
            font-weight: 800;
            color: #000000;
            display: inline-block;
            min-width: 28px;
          }

          .dcl-tips-card {
            border: 1px solid #999999 !important;
            background: #fdfdfd !important;
            padding: 12px 14px !important;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .dcl-tips-heading {
            font-size: 12px !important;
            color: #000000 !important;
          }

          .dcl-tips-list {
            font-size: 10.5px !important;
            color: #222222 !important;
          }

          .dcl-security-card {
            border: 1px solid #999999 !important;
            background: #fdfdfd !important;
            color: #222222 !important;
            font-size: 10px !important;
            break-inside: avoid;
          }

          .dcl-print-footer {
            display: block !important;
            margin-top: 24px;
            padding-top: 18px;
            border-top: 1px solid #000000;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .dcl-sign-row {
            display: flex;
            justify-content: space-between;
            gap: 40px;
            margin-bottom: 12px;
          }

          .dcl-sign-block {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .dcl-sign-label {
            font-size: 11px;
            font-weight: 700;
            color: #000000;
          }

          .dcl-sign-line {
            font-size: 11px;
            color: #666666;
          }

          .dcl-print-disclaimer {
            font-size: 9.5px;
            color: #555555;
            line-height: 1.4;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}
