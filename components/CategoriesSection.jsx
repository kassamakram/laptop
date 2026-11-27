'use client';

import { CATEGORIES_DATA } from '../data/benefitsData';

export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="section-head">
          <div className="overline">Explore by need</div>
          <h2>What kind of help are you looking for?</h2>
          <p>Choose a category to see a simple overview and the guides that may be relevant to you.</p>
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
