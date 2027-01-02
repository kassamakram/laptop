'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  GraduationCap,
  Heart,
  HeartPulse,
  House,
  RefreshCcw,
  Search,
  Utensils,
  WalletCards,
  Wifi,
  X,
} from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SvgSymbols from '../../components/SvgSymbols';

const topicIcons = [
  ['Food & Nutrition', Utensils],
  ['Health Coverage', HeartPulse],
  ['Cash & Disability', WalletCards],
  ['Housing & Energy', House],
  ['Education', GraduationCap],
  ['Technology', Wifi],
];

const resourceIcons = [
  [ClipboardCheck, 'Application Help', 'Understand the application process', 'Get familiar with the steps before you apply.'],
  [Utensils, 'Food & Nutrition', 'Explore food assistance resources', 'Find guides to help you research available options.'],
  [Wifi, 'Technology', 'Learn about technology assistance', 'Explore information about devices and connectivity.'],
];

const articles = [
  {
    id: 'featured',
    category: 'Application Help',
    title: 'Finding the right benefits starts here.',
    desc: 'Learn how to explore assistance programs, understand common eligibility factors and prepare for your next steps.',
  },
  {
    id: 'tanf-benefits',
    category: 'Cash & Disability',
    title: 'What Is TANF? Benefits, Eligibility, Income Limits & How to Apply',
    desc: 'Learn what TANF is, who qualifies, income limits, work requirements, monthly benefits, and how to apply for Temporary Assistance for Needy Families.',
    updated: 'Jan 2, 2027',
    image: '/assets/what-is-tanf-benefits-eligibility.webp',
    href: '/what-is-tanf-benefits-eligibility/',
  },
  {
    id: 'hud-housing',
    category: 'Housing & Energy',
    title: 'What Is HUD Housing? Programs, Eligibility & How to Apply',
    desc: 'Learn what HUD housing is, who qualifies, how income limits work and what rent you pay. Compare public housing, Section 8 and senior programs and apply.',
    updated: 'Dec 30, 2026',
    image: '/assets/what-is-hud-housing-programs-eligibility.webp',
    href: '/what-is-hud-housing-programs-eligibility/',
  },
  {
    id: 'medicaid-explained',
     category: 'Health Coverage',
     title: 'Medicaid Eligibility: Income Limits & How to Apply',
    desc: 'Learn who qualifies for Medicaid in 2026, including income limits, MAGI and non-MAGI rules, covered benefits, asset limits, and how to apply',
    updated: 'Dec 28, 2026',
    image: '/assets/medicaid-explained-eligibility-coverage.webp',
    href: '/medicaid-explained-eligibility-coverage/',
  },
  {
    id: 'snap-ebt',
    category: 'Food & Nutrition',
    title: 'SNAP EBT: What It Is, Who Qualifies & How to Use It in 2027',
    desc: 'Learn what SNAP EBT is, who qualifies in 2027, income and asset limits, maximum monthly benefits, what you can buy, and how to apply for food assistance.',
    updated: 'Dec 25, 2026',
    image: '/assets/snap-ebt-what-it-is.webp',
    href: '/snap-ebt-what-it-is/',
  },
];

export default function BlogClient() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem('fbi-blog-saved') || '[]'));
    } catch {
      setSaved([]);
    }
  }, []);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = articles.filter((item) => item.id !== 'featured').filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesSaved = !savedOnly || saved.includes(item.id);
      const matchesQuery = !q || [item.title, item.category, item.desc].join(' ').toLowerCase().includes(q);
      return matchesCategory && matchesSaved && matchesQuery;
    });

    if (sort === 'az') result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'za') result = [...result].sort((a, b) => b.title.localeCompare(a.title));
    return result;
  }, [query, category, sort, savedOnly, saved]);

  function persistSaved(nextSaved) {
    setSaved(nextSaved);
    try {
      localStorage.setItem('fbi-blog-saved', JSON.stringify(nextSaved));
    } catch {}
  }

  function toggleSaved(id) {
    persistSaved(saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id]);
  }

  function resetFilters() {
    setQuery('');
    setCategory('All');
    setSort('featured');
    setSavedOnly(false);
    setVisibleCount(6);
  }

  function handleGoHome(anchorId) {
    if (anchorId && anchorId !== 'home') {
      window.location.href = `/#${anchorId}`;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSearch(query = '') {
    const destination = query
      ? `/state/?q=${encodeURIComponent(query)}`
      : '/state/';
    window.location.href = destination;
  }

  function openArticle(item) {
    if (item.href) {
      window.location.href = item.href;
      return;
    }
    setActiveArticle(item);
  }

  return (
    <>
      <SvgSymbols />
      <Header onSearch={handleSearch} onGoHome={handleGoHome} />
      <main className="blg-page">
      <section className="blg-hero">
        <div className="blg-shell">
          <nav className="blg-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">›</span>
            {category === 'All' ? (
              <strong>Blog &amp; Guides</strong>
            ) : (
              <>
                <a href="/blog/">Blog &amp; Guides</a>
                <span aria-hidden="true">›</span>
                <strong>{category}</strong>
              </>
            )}
          </nav>

          <div className="blg-hero-copy">
            <div>
              <div className="blg-eyebrow">Benefits knowledge center</div>
              <h1>Better information.<br /><span>Better possibilities.</span></h1>
            </div>
            <p>Explore helpful guides, practical explainers and resources to better understand benefits and assistance programs.</p>
          </div>

          <article className="blg-feature">
            <div className="blg-feature-copy">
              <div className="blg-feature-tag">Featured guide · Application help</div>
              <h2>Finding the right benefits starts here.</h2>
              <p>Learn how to explore assistance programs, understand common eligibility factors and prepare for your next steps.</p>
              <button className="blg-button blg-button-light" type="button" onClick={() => setActiveArticle(articles[0])}>
                Explore the guide <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
            <div className="blg-feature-media" aria-hidden="true">
              <img src="/assets/blog.jpg" alt="" />
            </div>
          </article>
        </div>
      </section>

      <section className="blg-topics" aria-label="Browse popular topics">
        <div className="blg-shell blg-topic-list">
          <div className="blg-topic-label">Explore by topic<small>Find what matters to you.</small></div>
          {topicIcons.map(([name, Icon]) => (
            <button
              type="button"
              key={name}
              className={`blg-topic${category === name ? ' blg-topic-active' : ''}`}
              onClick={() => { setCategory(name); setVisibleCount(6); }}
              aria-pressed={category === name}
            >
              <i><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></i>{name}
            </button>
          ))}
        </div>
      </section>

      <section className="blg-library blg-shell" id="articles">
        <div className="blg-section-heading">
          <div>
            <div className="blg-eyebrow">The resource library</div>
            <h2>All articles &amp; guides.</h2>
            <p>Find the information you need, all in one place.</p>
          </div>
          <button
            type="button"
            className={`blg-saved-toggle${savedOnly ? ' blg-saved-toggle-active' : ''}`}
            aria-pressed={savedOnly}
            onClick={() => setSavedOnly((value) => !value)}
          >
            <Heart size={15} fill={savedOnly ? 'currentColor' : 'none'} aria-hidden="true" />
            Saved articles ({saved.length})
          </button>
        </div>

        <div className="blg-toolbar">
          <label className="blg-search">
            <span className="blg-visually-hidden">Search articles</span>
            <Search className="blg-search-icon" size={17} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search articles, programs, or topics..." />
          </label>
          <label>
            <span className="blg-visually-hidden">Filter by topic</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="All">All categories</option>
              <option>Food &amp; Nutrition</option>
              <option>Health Coverage</option>
              <option>Cash &amp; Disability</option>
              <option>Housing &amp; Energy</option>
              <option>Education</option>
              <option>Technology</option>
              <option>Application Help</option>
            </select>
          </label>
          <label>
            <span className="blg-visually-hidden">Sort articles</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured order</option>
              <option value="az">Title A–Z</option>
              <option value="za">Title Z–A</option>
            </select>
          </label>
        </div>

        <div className="blg-results">
          <span role="status">{filteredArticles.length ? `Showing ${Math.min(visibleCount, filteredArticles.length)} of ${filteredArticles.length} articles` : 'No articles found'}</span>
          <button type="button" className="blg-reset" onClick={resetFilters}><RefreshCcw size={13} aria-hidden="true" />Clear filters</button>
        </div>

        <div className="blg-grid">
          {filteredArticles.length ? filteredArticles.slice(0, visibleCount).map((item) => (
            <article className="blg-card" key={item.id}>
              <button
                type="button"
                className="blg-card-media blg-card-media-link"
                aria-label={`Read ${item.title}`}
                onClick={() => openArticle(item)}
              >
                <img
                  src={item.image || '/assets/about-banner.png'}
                  alt={item.image ? item.title : ''}
                  loading="lazy"
                />
              </button>
              <button
                type="button"
                className="blg-save"
                aria-pressed={saved.includes(item.id)}
                aria-label={saved.includes(item.id) ? 'Remove saved article' : 'Save article'}
                onClick={() => toggleSaved(item.id)}
              >
                <Heart size={18} fill={saved.includes(item.id) ? 'currentColor' : 'none'} aria-hidden="true" />
              </button>
              <div className="blg-card-body">
                <div className="blg-meta"><span>{item.category}</span><i /><span>Guide</span></div>
                <h3>
                  <button
                    type="button"
                    className="blg-card-title"
                    onClick={() => openArticle(item)}
                  >
                    {item.title}
                  </button>
                </h3>
                <p>{item.desc}</p>
                {item.updated && <span className="blg-card-updated">Updated {item.updated}</span>}
                <button
                  type="button"
                  className="blg-read"
                  onClick={() => openArticle(item)}
                >
                  Read guide <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          )) : (
            <div className="blg-empty">
              <h3>No matching articles</h3>
              <p>Try a different keyword or category.</p>
            </div>
          )}
        </div>

        {filteredArticles.length > visibleCount && (
          <button type="button" className="blg-load" onClick={() => setVisibleCount((count) => count + 6)}>Load more articles <ArrowDown size={15} aria-hidden="true" /></button>
        )}
      </section>

      <section className="blg-resources">
        <div className="blg-shell blg-resource-layout">
          <div>
            <div className="blg-eyebrow">Make your next step clearer</div>
            <h2>Not sure where to start?</h2>
            <p>Explore guides organized around the questions readers often have when looking for assistance.</p>
          </div>
          <div className="blg-resource-list">
            {resourceIcons.map(([Icon, cat, title, desc]) => (
              <button type="button" className="blg-resource" key={title} onClick={() => { setCategory(cat); setVisibleCount(6); document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' }); }}>
                <i><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></i>
                <span><b>{title}</b><small>{desc}</small></span>
                <span className="blg-resource-arrow"><ArrowRight size={18} aria-hidden="true" /></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="blg-cta">
        <div className="blg-shell">
          <div className="blg-cta-card">
            <div className="blg-cta-copy">
              <div className="blg-cta-eyebrow">Stay informed</div>
              <h2>Good decisions start with <span>clear information.</span></h2>
              <p>Explore our full collection of guides and discover resources that match your needs.</p>
            </div>
            <button
              type="button"
              className="blg-cta-button"
              onClick={() => {
                resetFilters();
                document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore all articles <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {activeArticle && (
        <div className="blg-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveArticle(null); }}>
          <section className="blg-modal" role="dialog" aria-modal="true" aria-labelledby="blg-modal-title">
            <button type="button" className="blg-modal-close" aria-label="Close article preview" onClick={() => setActiveArticle(null)}><X size={20} aria-hidden="true" /></button>
            <img src="/assets/blog.jpg" alt="" />
            <div className="blg-modal-body">
              <div className="blg-modal-category">{activeArticle.category}</div>
              <h2 id="blg-modal-title">{activeArticle.title}</h2>
              <p>{activeArticle.desc}</p>
              <p>{activeArticle.id === 'featured' ? 'Begin by identifying the kind of support you need. Research the responsible organization, learn about its requirements and confirm the application process through its official website.' : 'Use official program resources to confirm current eligibility requirements, application steps and available support before making a decision.'}</p>
              <p className="blg-modal-note">Article preview — verify eligibility and current program rules through official sources.</p>
            </div>
          </section>
        </div>
      )}
      </main>
      <Footer />
    </>
  );
}
