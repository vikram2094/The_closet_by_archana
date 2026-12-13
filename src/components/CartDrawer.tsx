import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';
import './CartDrawer.css';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    products,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartTotals,
  } = useStore();
  const navigate = useNavigate();

  if (!cartDrawerOpen) return null;

  return (
    <div className="cart-drawer-backdrop" onClick={() => setCartDrawerOpen(false)}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping Bag"
      >
        <div className="cart-drawer-header">
          <div className="cart-drawer-title-row">
            <ShoppingBag size={18} />
            <h2>Your Shopping Bag ({cartTotals.itemCount})</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {cart.length > 0 && (
              <button
                type="button"
                className="cart-clear-btn"
                onClick={clearCart}
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setCartDrawerOpen(false)}
              aria-label="Close bag"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="cart-drawer-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>Your couture bag is currently empty.</p>
              <button
                type="button"
                className="btn-couture-outline"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/shop');
                }}
              >
                Explore Collections
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const prod = products.find((p) => p.id === item.productId);
              if (!prod) return null;
              const unitPrice = prod.discountPrice ?? prod.price;

              return (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="cart-item-row"
                >
                  <img src={prod.images[0]} alt={prod.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{prod.name}</p>
                    <p className="cart-item-meta">
                      Size: {item.size} · Colour: {item.color}
                    </p>
                    {item.customNotes && (
                      <p className="cart-item-notes">Tailoring: {item.customNotes}</p>
                    )}
                    <p className="cart-item-price">{formatINR(unitPrice * item.quantity)}</p>

                    <div className="cart-item-controls">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() =>
                          removeFromCart(item.productId, item.size, item.color)
                        }
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-line">
              <span>Subtotal</span>
              <span>{formatINR(cartTotals.subtotal)}</span>
            </div>
            {cartTotals.discount > 0 && (
              <div className="cart-summary-line cart-discount">
                <span>Couture Savings</span>
                <span>−{formatINR(cartTotals.discount)}</span>
              </div>
            )}
            <div className="cart-summary-line cart-total">
              <span>Total</span>
              <span>{formatINR(cartTotals.total)}</span>
            </div>
            <button
              type="button"
              className="btn-couture-primary full-width"
              onClick={() => {
                setCartDrawerOpen(false);
                navigate('/checkout');
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

