'use client';

import { useState } from 'react';
import { SEARCH_INDEX, US_STATES } from '../data/benefitsData';
import { sendWebsiteForm } from '../lib/emailjs';

export default function ResultsPage({
  initialQuery = '',
  initialCategory = '',
  initialState = '',
  onGoHome,
  onShowToast
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [state, setState] = useState(initialState);
  const [type, setType] = useState('');

  const alias = {
    'food stamps': 'SNAP',
    'calfresh': 'SNAP',
    'food assistance': 'SNAP',
    'ebt': 'SNAP',
    'college aid': 'college grants'
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await sendWebsiteForm('Results Search', e.currentTarget).catch((error) => console.error('EmailJS submission failed:', error));
  };

  const handleClear = () => {
    setQuery('');
    setCategory('');
    setState('');
    setType('');
  };

  let term = query.trim().toLowerCase();
  term = alias[term]?.toLowerCase() || term;

  const matched = SEARCH_INDEX.filter((item) => {
    const q = `${item.title} ${item.description} ${item.keywords || ''} ${item.category}`.toLowerCase();
    const matchesTerm = !term || q.includes(term) || term.split(/\s+/).some((t) => t.length > 3 && q.includes(t));
    const matchesCat = !category || item.category === category;
    const matchesType = !type || item.type === type;
    const matchesState = !state || !item.state || item.state === state;
    return matchesTerm && matchesCat && matchesType && matchesState;
  });

  return (
    <div className="page active" id="resultsPage">
      <div className="search-results-head">
        <div className="container">
          <nav className="crumb">
            <a href="#home" onClick={(e) => { e.preventDefault(); onGoHome('home'); }}>Home</a>
            <span>›</span>Search resources
          </nav>
          <div className="overline">Browse directory</div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Search resources</h1>
          <p>Search program names and common questions, and filter by location, category, or resource type.</p>
        </div>
      </div>

      <section className="section" style={{ paddingTop: '25px' }}>
        <div className="container">
          <form id="resultsForm" className="searchfilters" onSubmit={handleUpdate}>
            <input
              id="resultsQuery"
              name="query"
              aria-label="Search keyword"
              placeholder="Search a program or question"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              id="resultsState"
              name="state"
              aria-label="State filter"
              value={state}
              onChange={(e) => setState(e.target.value)}
            >
              <option value="">All states</option>
              {US_STATES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
            <select
              id="resultsCategory"
              name="category"
              aria-label="Category filter"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All categories</option>
              <option value="Food">Food</option>
              <option value="Health">Health</option>
              <option value="Cash">Cash</option>
              <option value="Energy">Energy</option>
              <option value="Education">Education</option>
              <option value="Technology">Technology</option>
            </select>
            <select
              id="resultsType"
              name="type"
              aria-label="Resource type"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="">All resource types</option>
              <option value="Guide">Guide</option>
              <option value="Calculator">Calculator</option>
              <option value="State Resource">State Resource</option>
              <option value="Program Overview">Program Overview</option>
            </select>
            <button className="btn btn-primary" type="submit">
              Update results →
            </button>
          </form>

          <p id="resultCount" role="status" style={{ fontSize: '14px', margin: '20px 0' }}>
            {matched.length} resource{matched.length === 1 ? '' : 's'} in this prototype directory
          </p>

          <div id="resultList">
            {matched.map((item, idx) => (
              <article key={idx} className="result-card card">
                <span className="tag">{item.type}</span>{' '}
                {item.state && <span className="tag">{item.state}</span>}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <button
                  className="arrow link-arrow"
                  onClick={() => onShowToast && onShowToast('This resource guide is a navigation preview and is not yet published.')}
                >
                  View resource →
                </button>
              </article>
            ))}
          </div>

          {matched.length === 0 && (
            <div id="emptyResults" className="empty">
              <h3>No matching resources found</h3>
              <p>Try a different term, browse a related category, or reset your filters.</p>
              <button className="btn btn-outline" type="button" onClick={handleClear}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
