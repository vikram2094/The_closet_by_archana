import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, MessageCircle, Minus, Plus, ShoppingBag, ZoomIn } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppEnquiryUrl, formatINR } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, wishlist, toggleWishlist, addToCart, siteContent } = useStore();
  const product = products.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [customNotes, setCustomNotes] = useState('');

  useEffect(() => {
    setActiveImage(0);
    setZoomed(false);
    setSelectedSize(product?.sizes[0] || 'Custom');
    setSelectedColor(product?.colors[0] || 'Signature');
    setQuantity(1);
    setCustomNotes('');
  }, [product]);

  if (!product) {
    return (
      <div className="page-container empty-state-box">
        <h1>Couture Piece Not Found</h1>
        <Link to="/shop" className="btn-couture-primary">
          Return to Shop
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const related = products
    .filter((p) => p.id !== product.id && p.collection === product.collection)
    .slice(0, 3);

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    siteContent.whatsappNumber,
    `Hello THE CLOSET BY ARCHANA, I would like to enquire about "${product.name}" (Size: ${selectedSize}, Colour: ${selectedColor}).`
  );

  return (
    <div className="page-container">
      <div className="breadcrumb-row">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> /{' '}
        <Link to={`/collection/${product.collection}`}>{product.collection}</Link> /{' '}
        <span>{product.name}</span>
      </div>

      <div className="pdp-grid">
        <div className="pdp-gallery">
          <div
            className={`pdp-main-img-wrap ${zoomed ? 'is-zoomed' : ''}`}
            onClick={() => setZoomed((z) => !z)}
            title="Click to toggle zoom"
          >
            <img
              src={product.images[activeImage] || product.images[0]}
              alt={product.name}
              className="pdp-main-img"
            />
            <span className="pdp-zoom-badge">
              <ZoomIn size={14} /> {zoomed ? 'Reset Zoom' : 'Zoom'}
            </span>
          </div>

          {product.images.length > 1 && (
            <div className="pdp-thumbs">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`pdp-thumb-btn ${activeImage === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveImage(idx)}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <span className="eyebrow-label">{product.collection}</span>
          <h1 className="pdp-title">{product.name}</h1>

          <div className="product-card-pricing">
            {product.discountPrice ? (
              <>
                <span className="pdp-price">{formatINR(product.discountPrice)}</span>
                <span className="price-original">{formatINR(product.price)}</span>
              </>
            ) : (
              <span className="pdp-price">{formatINR(product.price)}</span>
            )}
          </div>

          <p className="pdp-availability">
            {product.inStock
              ? `Available (${product.stockCount} in studio)`
              : 'Made to Order / Currently Sold Out'}
          </p>

          <p className="editorial-copy">{product.description}</p>

          <div className="pdp-specs">
            <div>
              <strong>Fabric:</strong> {product.fabric}
            </div>
            <div>
              <strong>Embroidery:</strong> {product.embroidery}
            </div>
          </div>

          <div className="pdp-option-block">
            <label>Select Size</label>
            <div className="product-card-sizes">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`size-chip ${selectedSize === s ? 'is-selected' : ''}`}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-option-block">
            <label>Select Colour</label>
            <div className="product-card-sizes">
              {product.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`size-chip ${selectedColor === c ? 'is-selected' : ''}`}
                  onClick={() => setSelectedColor(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {(product.customTailoring || selectedSize === 'Custom') && (
            <div className="pdp-option-block">
              <label htmlFor="custom-notes">
                Custom Tailoring / Measurements Note (Optional)
              </label>
              <textarea
                id="custom-notes"
                rows={2}
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="Share bust/waist/length notes or sleeve preferences..."
                className="couture-textarea"
              />
            </div>
          )}

          <div className="pdp-action-row">
            <div className="qty-stepper">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              type="button"
              className="btn-couture-primary"
              disabled={!product.inStock}
              onClick={() =>
                addToCart({
                  productId: product.id,
                  size: selectedSize,
                  color: selectedColor,
                  quantity,
                  customNotes: customNotes.trim() || undefined,
                })
              }
            >
              <ShoppingBag size={16} /> Add to Bag
            </button>

            <button
              type="button"
              className="btn-couture-outline"
              disabled={!product.inStock}
              onClick={() => {
                addToCart({
                  productId: product.id,
                  size: selectedSize,
                  color: selectedColor,
                  quantity,
                  customNotes: customNotes.trim() || undefined,
                });
                navigate('/checkout');
              }}
            >
              Buy Now
            </button>

            <button
              type="button"
              className="btn-couture-outline"
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart size={16} fill={isWishlisted ? '#d8b1ae' : 'none'} />
              {isWishlisted ? 'Saved' : 'Wishlist'}
            </button>
          </div>

          <div className="pdp-whatsapp-box">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-couture-outline"
              >
                <MessageCircle size={16} /> WhatsApp Bridal Enquiry
              </a>
            ) : (
              <Link to="/bridal-studio" className="btn-couture-outline">
                <MessageCircle size={16} /> Book Custom Consultation
              </Link>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section-block">
          <h2 className="section-title">Related Couture</h2>
          <div className="products-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

