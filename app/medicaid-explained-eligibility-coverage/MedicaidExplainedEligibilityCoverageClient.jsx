'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SvgSymbols from '../../components/SvgSymbols';
import MedicaidExplainedEligibilityCoverage from './MedicaidExplainedEligibilityCoverage';

export default function MedicaidExplainedEligibilityCoverageClient() {
  const [currentPage, setCurrentPage] = useState('contact');
  const [currentState, setCurrentState] = useState('California');
  const [searchParams, setSearchParams] = useState({ query: '', category: '', state: '' });

  const handleGoHome = (anchorId) => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.location.href = anchorId && anchorId !== 'home' ? `/#${anchorId}` : '/';
      return;
    }
    setCurrentPage('home');
    if (anchorId && anchorId !== 'home') {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGoState = (stateName) => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.location.href = `/?state=${encodeURIComponent(stateName || 'California')}`;
      return;
    }
    setCurrentState(stateName || 'California');
    setCurrentPage('state');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSearch = (query = '', category = '', state = '') => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      const p = new URLSearchParams();
      if (query) p.set('q', query);
      if (category) p.set('category', category);
      if (state) p.set('state', state);
      window.location.href = `/?${p.toString()}`;
      return;
    }
    setSearchParams({ query, category, state });
    setCurrentPage('results');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <>
            <SvgSymbols />
    
      <Header onSearch={handleSearch} onGoHome={handleGoHome} />
      <MedicaidExplainedEligibilityCoverage/>
      <Footer onGoHome={handleGoHome} onGoState={handleGoState} />
    </>
  );
}