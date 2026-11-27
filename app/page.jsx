'use client';

import { useState } from 'react';
import SvgSymbols from '../components/SvgSymbols';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import SearchBand from '../components/SearchBand';
import CategoriesSection from '../components/CategoriesSection';
import StatesSection from '../components/StatesSection';
import CalculatorsSection from '../components/CalculatorsSection';
import PopularProgramsSection from '../components/PopularProgramsSection';
import EducationSection from '../components/EducationSection';
import TechnologySection from '../components/TechnologySection';
import ApplicationSection from '../components/ApplicationSection';
import GuidesSection from '../components/GuidesSection';
import EditorialSection from '../components/EditorialSection';
import ResourcesHeroSection from '../components/ResourcesHeroSection';
import StatePage from '../components/StatePage';
import ResultsPage from '../components/ResultsPage';
import Toast from '../components/Toast';

export default function Home() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'state' | 'results'
  const [currentState, setCurrentState] = useState('California');
  const [searchParams, setSearchParams] = useState({ query: '', category: '', state: '' });
  const [toast, setToast] = useState({ message: '', visible: false });

  const showToast = (message) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast({ message: '', visible: false });
    }, 3000);
  };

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
      <div className="site-wrapper">
        {/* SVG Icon Sprite Definitions */}
        <SvgSymbols />

      {/* Header with Navigation & Topline */ }
      <Header
        onSearch={handleSearch}
        onGoHome={handleGoHome}
      />

      <main>
        {currentPage === 'home' && (
          <div className="page active" id="homePage">
            <Hero
              onGoState={handleGoState}
              onSearch={handleSearch}
              onGoHome={handleGoHome}
            />

            <SearchBand onSearch={handleSearch} />

            <CategoriesSection onSelectCategory={(cat) => handleSearch('', cat)} />

            <StatesSection onGoState={handleGoState} />

            <CalculatorsSection onShowToast={showToast} />

            <PopularProgramsSection onSelectProgram={(prog) => handleSearch(prog)} />

            <EducationSection onSearch={handleSearch} />

            <TechnologySection onSearch={handleSearch} />

            <ApplicationSection onSearch={handleSearch} />

            <GuidesSection onSearch={handleSearch} />

            {/* Editorial Interactive Section (Before footer) */}
            <EditorialSection />

            {/* Helpful Resources Start With Your State Hero (Before footer) */}
            <ResourcesHeroSection onGoState={handleGoState} />
          </div>
        )}

        {currentPage === 'state' && (
          <StatePage
            state={currentState}
            onGoHome={handleGoHome}
            onShowToast={showToast}
          />
        )}

        {currentPage === 'results' && (
          <ResultsPage
            initialQuery={searchParams.query}
            initialCategory={searchParams.category}
            initialState={searchParams.state}
            onGoHome={handleGoHome}
            onShowToast={showToast}
          />
        )}
      </main>

  {/* Footer */ }
  <Footer
    onGoHome={handleGoHome}
    onGoState={handleGoState}
  />

  {/* Interactive Toast Notifications */ }
  <Toast message={toast.message} visible={toast.visible} />
    </div >
  );
}
