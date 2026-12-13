import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [size, setSize] = useState<string>('');
  const [color, setColor] = useState<string>('');

  if (!quickViewProduct) return null;

  const activeSize = size || quickViewProduct.sizes[0] || 'Custom';
  const activeColor = color || quickViewProduct.colors[0] || 'Signature';

  return (
    <div className="modal-backdrop" onClick={() => setQuickViewProduct(null)}>
      <div className="quick-view-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
        >
          <X size={20} />
        </button>

        <div className="quick-view-grid">
          <img
            src={quickViewProduct.images[0]}
            alt={quickViewProduct.name}
            className="quick-view-img"
          />
          <div className="quick-view-details">
            <span className="eyebrow-label">{quickViewProduct.collection}</span>
            <h2 className="quick-view-title">{quickViewProduct.name}</h2>
            <div className="product-card-pricing">
              {quickViewProduct.discountPrice ? (
                <>
                  <span className="price-current">
                    {formatINR(quickViewProduct.discountPrice)}
                  </span>
                  <span className="price-original">
                    {formatINR(quickViewProduct.price)}
                  </span>
                </>
              ) : (
                <span className="price-current">{formatINR(quickViewProduct.price)}</span>
              )}
            </div>
            <p className="quick-view-desc">{quickViewProduct.description}</p>
            <p className="quick-view-spec">
              <strong>Fabric:</strong> {quickViewProduct.fabric}
            </p>
            <p className="quick-view-spec">
              <strong>Embroidery:</strong> {quickViewProduct.embroidery}
            </p>

            <div className="quick-view-select">
              <span>Size:</span>
              <div className="product-card-sizes">
                {quickViewProduct.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`size-chip ${activeSize === s ? 'is-selected' : ''}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="quick-view-select">
              <span>Colour:</span>
              <div className="product-card-sizes">
                {quickViewProduct.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`size-chip ${activeColor === c ? 'is-selected' : ''}`}
                    onClick={() => setColor(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="quick-view-actions">
              <button
                type="button"
                className="btn-couture-primary"
                onClick={() => {
                  addToCart({
                    productId: quickViewProduct.id,
                    size: activeSize,
                    color: activeColor,
                    quantity: 1,
                  });
                  setQuickViewProduct(null);
                }}
              >
                Add to Bag
              </button>
              <Link
                to={`/product/${quickViewProduct.id}`}
                className="btn-couture-outline"
                onClick={() => setQuickViewProduct(null)}
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

