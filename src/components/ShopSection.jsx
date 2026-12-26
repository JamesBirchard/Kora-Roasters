import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';
import './ShopSection.css';

export default function ShopSection({ activeCategory, onSelectCategory }) {
  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <section id="shop" className="shop-section">
      <div className="container">
        <div className="shop-header">
          <div>
            <p className="shop-eyebrow">Freshly Roasted</p>
            <h2 className="shop-title">The Roastery Shop</h2>
          </div>

          <div
            className="shop-filters"
            role="tablist"
            aria-label="Filter coffees by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? 'filter-pill active' : 'filter-pill'}
                  onClick={() => onSelectCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="shop-count">
          Showing {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'roast' : 'roasts'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
        </p>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}