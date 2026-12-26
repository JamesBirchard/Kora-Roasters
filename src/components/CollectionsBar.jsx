import { CATEGORIES } from '../data/products';
import './CollectionsBar.css';

const COLLECTION_COPY = {
  All: 'Complete seasonal lineup',
  'Single Origin': 'Micro-lot terroir',
  Espresso: 'Syrupy & balanced',
  Filter: 'Clean & aromatic',
  Decaf: 'Sugarcane process',
};

export default function CollectionsBar({ activeCategory, onSelectCategory }) {
  const handlePick = (category) => {
    onSelectCategory(category);
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="collections" className="collections-bar">
      <div className="container">
        <div className="collections-header">
          <p className="collections-eyebrow">Browse by Profile</p>
          <h2 className="collections-title">Shop Collections</h2>
        </div>

        <div className="collections-grid">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={
                  isActive ? 'collection-card active' : 'collection-card'
                }
                onClick={() => handlePick(category)}
              >
                <span className="collection-name">{category}</span>
                <span className="collection-desc">
                  {COLLECTION_COPY[category] || 'Curated roast'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}