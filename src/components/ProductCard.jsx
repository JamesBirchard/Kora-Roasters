import { useState, useRef, useEffect } from 'react';
import { GRIND_OPTIONS, WEIGHT_OPTIONS } from '../data/products';
import { formatCurrency } from '../utils/formatCurrency';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addItem, openCart } = useCart();

  const [selectedGrind, setSelectedGrind] = useState(product.defaults.grind);
  const [selectedWeight, setSelectedWeight] = useState(product.defaults.weight);
  const [justAdded, setJustAdded] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const currentPrice = product.prices[selectedWeight];

  const handleAddToCart = () => {
    addItem(product, selectedGrind, selectedWeight, 1);
    setJustAdded(true);
    openCart();

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  };

  return (
    <article className="product-card">
      <div className="product-media">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        <span className="product-roast-badge">{product.roastLevel} Roast</span>
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <span className="product-origin">{product.origin}</span>
          <span className="product-category">{product.category}</span>
        </div>

        <h3 className="product-name">{product.name}</h3>
        <p className="product-notes">{product.tastingNotes.join(' · ')}</p>
        <p className="product-description">{product.description}</p>

        {/* Weight Selector */}
        <div className="variant-group">
          <span className="variant-label">Weight</span>
          <div className="variant-pills">
            {WEIGHT_OPTIONS.map((weight) => (
              <button
                key={weight}
                type="button"
                className={
                  selectedWeight === weight
                    ? 'variant-pill active'
                    : 'variant-pill'
                }
                onClick={() => setSelectedWeight(weight)}
                aria-pressed={selectedWeight === weight}
              >
                {weight}
              </button>
            ))}
          </div>
        </div>

        {/* Grind Selector */}
        <div className="variant-group">
          <span className="variant-label">Grind</span>
          <div className="variant-pills">
            {GRIND_OPTIONS.map((grind) => (
              <button
                key={grind}
                type="button"
                className={
                  selectedGrind === grind
                    ? 'variant-pill active'
                    : 'variant-pill'
                }
                onClick={() => setSelectedGrind(grind)}
                aria-pressed={selectedGrind === grind}
              >
                {grind}
              </button>
            ))}
          </div>
        </div>

        <div className="product-footer">
          <span className="product-price">{formatCurrency(currentPrice)}</span>
          <button
            type="button"
            className={
              justAdded
                ? 'btn btn-primary product-add-btn added'
                : 'btn btn-primary product-add-btn'
            }
            onClick={handleAddToCart}
          >
            {justAdded ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}