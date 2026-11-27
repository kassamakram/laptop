'use client';

import { useState } from 'react';
import Contact from './Contact';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SvgSymbols from '../../components/SvgSymbols';

export default function ContactClient() {
  const [currentPage, setCurrentPage] = useState('contact');
  const [currentState, setCurrentState] = useState('California');
  const [searchParams, setSearchParams] = useState({ query: '', category: '', state: '' });

  const handleGoHome = (anchorId) => {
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
    setCurrentState(stateName || 'California');
    setCurrentPage('state');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSearch = (query = '', category = '', state = '') => {
    setSearchParams({ query, category, state });
    setCurrentPage('results');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <>
            <SvgSymbols />
    
      <Header onSearch={handleSearch} onGoHome={handleGoHome} />
      <Contact />
      <Footer onGoHome={handleGoHome} onGoState={handleGoState} />
    </>
  );
}