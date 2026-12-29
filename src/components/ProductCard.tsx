import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types/store';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';
import { useTiltProps } from '../hooks/useLuxuryMotion';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist, addToCart, setQuickViewProduct } = useStore();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Custom');
  const [imgLoaded, setImgLoaded] = useState(false);
  const isWishlisted = wishlist.includes(product.id);
  const tiltProps = useTiltProps(2.5);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      productId: product.id,
      size: selectedSize,
      color: product.colors[0] || 'Signature',
      quantity: 1,
    });
  };

  return (
    <article className="product-card tilt-card" {...tiltProps}>
      <div className={`product-card-media ${imgLoaded ? '' : 'skeleton-shimmer'}`}>
        <Link to={`/product/${product.id}`} className="product-card-img-link">
          <img
            src={product.images[0]}
            alt={product.name}
            className={`product-card-img ${imgLoaded ? 'is-loaded' : ''}`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
          />
        </Link>

        <div className="product-card-badges">
          {product.isNewArrival && <span className="badge-pill">New Arrival</span>}
          {product.isSample && <span className="badge-pill badge-sample">Sample Piece</span>}
        </div>

        <button
          type="button"
          className={`product-wishlist-btn ${isWishlisted ? 'is-active' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart size={16} fill={isWishlisted ? '#d8b1ae' : 'none'} />
        </button>

        <div className="product-card-overlay-actions">
          <button
            type="button"
            className="overlay-action-btn"
            onClick={() => setQuickViewProduct(product)}
          >
            <Eye size={14} /> Quick View
          </button>
          <button
            type="button"
            className="overlay-action-btn overlay-action-primary"
            onClick={handleAdd}
            disabled={!product.inStock}
          >
            <ShoppingBag size={14} /> {product.inStock ? 'Add to Bag' : 'Sold Out'}
          </button>
        </div>
      </div>

      <div className="product-card-body">
        <span className="product-card-collection">{product.collection}</span>
        <Link to={`/product/${product.id}`} className="product-card-title">
          {product.name}
        </Link>

        <div className="product-card-pricing">
          {product.discountPrice ? (
            <>
              <span className="price-current">{formatINR(product.discountPrice)}</span>
              <span className="price-original">{formatINR(product.price)}</span>
            </>
          ) : (
            <span className="price-current">{formatINR(product.price)}</span>
          )}
        </div>

        <div className="product-card-sizes" aria-label="Available sizes">
          {product.sizes.map((sz) => (
            <button
              key={sz}
              type="button"
              className={`size-chip ${selectedSize === sz ? 'is-selected' : ''}`}
              onClick={() => setSelectedSize(sz)}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
};

