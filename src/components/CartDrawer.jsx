import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD } from '../data/products';
import { formatCurrency } from '../utils/formatCurrency';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    closeCart,
    updateQty,
    removeItem,
    clearCart,
  } = useCart();

  // Close drawer when user presses Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeCart();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeCart]);

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  const handleBrowseClick = () => {
    closeCart();
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Dimmed Backdrop Overlay */}
      <div
        className={isOpen ? 'cart-overlay open' : 'cart-overlay'}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Slide-Out Drawer Panel */}
      <aside
        className={isOpen ? 'cart-drawer open' : 'cart-drawer'}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <div className="cart-header">
          <h2 className="cart-title">
            Your Bag <span className="cart-count">({totalItems})</span>
          </h2>
          <button
            type="button"
            className="cart-close-btn"
            onClick={closeCart}
            aria-label="Close shopping bag"
          >
            &times;
          </button>
        </div>

        {/* Free-Shipping Progress Bar */}
        {items.length > 0 && (
          <div className="cart-shipping">
            <p className="cart-shipping-text">
              {remainingForFreeShipping > 0 ? (
                <>
                  Add <strong>{formatCurrency(remainingForFreeShipping)}</strong>{' '}
                  more for complimentary shipping.
                </>
              ) : (
                <span className="cart-shipping-unlocked">
                  Complimentary shipping unlocked!
                </span>
              )}
            </p>
            <div className="cart-shipping-track">
              <div
                className="cart-shipping-fill"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p className="cart-empty-title">Your bag is currently empty.</p>
              <p className="cart-empty-text">
                Explore our seasonal single-origin micro-lots and espresso
                blends, roasted to order.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleBrowseClick}
              >
                Shop Roasts
              </button>
            </div>
          ) : (
            <ul className="cart-items-list">
              {items.map((item) => (
                <li key={item.cartKey} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />

                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <h3 className="cart-item-name">{item.name}</h3>
                      <span className="cart-item-total">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>

                    <p className="cart-item-meta">
                      {item.grind} · {item.weight}
                    </p>
                    <p className="cart-item-unit">
                      {formatCurrency(item.unitPrice)} each
                    </p>

                    <div className="cart-item-actions">
                      <div className="cart-qty-control">
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => updateQty(item.cartKey, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          &minus;
                        </button>
                        <span className="cart-qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => updateQty(item.cartKey, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => removeItem(item.cartKey)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal-row">
              <span>Subtotal</span>
              <span className="cart-subtotal-amount">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="cart-footer-note">
              Shipping and taxes calculated at checkout. Demo storefront — no
              real payment is processed.
            </p>
            <button
              type="button"
              className="btn btn-primary cart-checkout-btn"
              onClick={() => {
                alert(
                  `Demo checkout complete! Order total: ${formatCurrency(subtotal)}`
                );
                clearCart();
                closeCart();
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}