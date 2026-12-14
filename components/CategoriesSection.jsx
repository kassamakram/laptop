'use client';

import { CATEGORIES_DATA } from '../data/benefitsData';

export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="section-head">
          <div className="overline">Your Needs, Your Options</div>
          <h2>See Your Benefits Based on Your Needs</h2>
          <p>See these different assistance categories to discover available programs, understand their requirements and find helpful next steps.</p>
        </div>
        <div className="category-grid" id="categoryGrid">
          {CATEGORIES_DATA.map((cat) => (
            <a
              key={cat.category}
              className="category card lift reveal"
              href="#results"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory && onSelectCategory(cat.category);
              }}
              aria-label={cat.link}
            >
              <span className="icon-square">
                <svg aria-hidden="true">
                  <use href={`#${cat.iconId}`} />
                </svg>
              </span>
              <h3>{cat.title}</h3>
              <p>{cat.desc}</p>
              <span className="arrow link-arrow">{cat.link} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
