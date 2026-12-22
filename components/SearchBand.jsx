'use client';

import { useState } from 'react';

export default function SearchBand({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `/programs/?q=${encodeURIComponent(query.trim())}`;
  };

  return (
    <section className="search-band">
      <div className="container">
        <div className="search-box">
          <strong>Search a program or question</strong>
          <form className="search-form" id="searchForm" onSubmit={handleSubmit}>
            <svg>
              <use href="#i-search" />
            </svg>
            <input
              id="searchInput"
              aria-label="Search a program or question"
              placeholder="SNAP, college grants, laptop help…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn btn-dark btn-small" type="submit">
              Search resources →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
