import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  MessageCircle,
  MoveHorizontal,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppEnquiryUrl, formatINR } from '../utils/format';
import './CoutureLookRunway.css';

export const CoutureLookRunway: React.FC = () => {
  const { products, runwayLooks, addToCart, siteContent, showToast } = useStore();

  const [lookIndex, setLookIndex] = useState(0);
  const [angleIndex, setAngleIndex] = useState(0);
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const dragStartXRef = useRef<number | null>(null);
  const currentLook = runwayLooks[lookIndex] || runwayLooks[0];
  const currentAngle = currentLook.angles[angleIndex] || currentLook.angles[0];

  const lookProducts = useMemo(() => {
    return currentLook.productIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [currentLook.productIds, products]);

  const activePin = currentLook.hotspots.find((h) => h.id === activePinId) || null;
  const activePinProduct = activePin
    ? products.find((p) => p.id === activePin.productId) || null
    : null;

  const selectLook = (idx: number) => {
    const wrapped = (idx + runwayLooks.length) % runwayLooks.length;
    setLookIndex(wrapped);
    setAngleIndex(0);
    setActivePinId(null);
  };

  // Multi-angle horizontal drag scrubbing (only across real angle photos)
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartXRef.current = e.clientX;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) {
        setAngleIndex((prev) => (prev + 1) % currentLook.angles.length);
      } else {
        setAngleIndex(
          (prev) => (prev - 1 + currentLook.angles.length) % currentLook.angles.length
        );
      }
    }
  };

  const bundleTotal = lookProducts.reduce(
    (sum, p) => sum + (p.discountPrice ?? p.price),
    0
  );
  const bundleDiscounted = Math.round(
    bundleTotal * (1 - currentLook.bundleDiscountPercent / 100)
  );

  const handleCompleteLookAdd = () => {
    lookProducts.forEach((p) => {
      addToCart({
        productId: p.id,
        size: selectedSizes[p.id] || p.sizes[0] || 'Custom',
        color: p.colors[0] || 'Signature',
        quantity: 1,
      });
    });
    showToast(`Added Complete ${currentLook.collectionName} Look to Bag`);
  };

  return (
    <section
      id="runway-looks"
      className="runway-section"
      aria-label="Interactive Couture Look Runway"
    >
      <div className="runway-header">
        <div>
          <span className="eyebrow-label">
            Try The Look · {currentLook.number} / 0{runwayLooks.length}
          </span>
          <h2 className="section-title">{currentLook.collectionName}</h2>
          <p className="editorial-copy">{currentLook.subtitle}</p>
        </div>

        <div className="runway-nav-arrows">
          <button
            type="button"
            className="runway-circle-btn"
            onClick={() => selectLook(lookIndex - 1)}
            aria-label="Previous look"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="runway-circle-btn"
            onClick={() => selectLook(lookIndex + 1)}
            aria-label="Next look"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Main Slideshow Stage with Clickable Hotspots & Multi-Angle Drag */}
      <div
        className="runway-stage"
        onPointerDown={handleStagePointerDown}
        onPointerUp={handleStagePointerUp}
      >
        <div className="runway-visual-frame">
          <img
            key={`${currentLook.number}-${angleIndex}`}
            src={currentAngle.src}
            alt={`${currentLook.collectionName} — ${currentAngle.caption}`}
            className="runway-main-img"
            draggable={false}
          />

          {/* Numbered Antique-Gold Interactive Hotspot Pins */}
          {angleIndex === 0 &&
            currentLook.hotspots.map((pin, idx) => (
              <button
                key={pin.id}
                type="button"
                className={`runway-hotspot-pin ${
                  activePinId === pin.id ? 'is-active' : ''
                }`}
                style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                onClick={() =>
                  setActivePinId((prev) => (prev === pin.id ? null : pin.id))
                }
                aria-label={`Inspect ${pin.label}`}
                title={pin.label}
              >
                <span className="hotspot-dot">{idx + 1}</span>
                <span className="hotspot-label">{pin.label}</span>
              </button>
            ))}

          {/* Floating Product Card when a Hotspot Pin is Clicked */}
          {activePin && activePinProduct && (
            <div className="hotspot-product-card">
              <button
                type="button"
                className="hotspot-card-close"
                onClick={() => setActivePinId(null)}
                aria-label="Close product card"
              >
                <X size={15} />
              </button>
              <img src={activePinProduct.images[0]} alt={activePinProduct.name} />
              <div className="hotspot-card-info">
                <span className="eyebrow-label">{activePin.label}</span>
                <h4>{activePinProduct.name}</h4>
                <p className="hotspot-card-price">
                  {formatINR(activePinProduct.discountPrice ?? activePinProduct.price)}
                </p>
                <p className="hotspot-card-fabric">{activePinProduct.fabric}</p>
                <div className="hotspot-card-actions">
                  <button
                    type="button"
                    className="btn-couture-primary"
                    onClick={() =>
                      addToCart({
                        productId: activePinProduct.id,
                        size: activePinProduct.sizes[0] || 'Custom',
                        color: activePinProduct.colors[0] || 'Signature',
                        quantity: 1,
                      })
                    }
                  >
                    Add to Bag
                  </button>
                  <Link
                    to={`/product/${activePinProduct.id}`}
                    className="btn-couture-outline"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Multi-Angle Drag / Step Bar */}
        <div className="runway-angle-bar">
          <span className="runway-angle-hint">
            <MoveHorizontal size={14} /> Drag horizontally for multi-angle view (
            {angleIndex + 1}/{currentLook.angles.length}: {currentAngle.caption})
          </span>
          <div className="runway-angle-pills">
            {currentLook.angles.map((ang, i) => (
              <button
                key={i}
                type="button"
                className={`angle-pill ${angleIndex === i ? 'is-active' : ''}`}
                onClick={() => setAngleIndex(i)}
              >
                {ang.caption}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 6 Look Selectors */}
      <div className="runway-look-tabs" role="tablist" aria-label="Select Couture Look">
        {runwayLooks.map((look, idx) => (
          <button
            key={look.number}
            type="button"
            role="tab"
            aria-selected={lookIndex === idx}
            className={`look-tab-btn ${lookIndex === idx ? 'is-active' : ''}`}
            onClick={() => selectLook(idx)}
          >
            {look.shortLabel}
          </button>
        ))}
      </div>

      {/* Product Discovery: IN THIS LOOK */}
      <div className="in-this-look-wrap">
        <div className="in-this-look-head">
          <div>
            <span className="eyebrow-label">Shop The Curated Pieces</span>
            <h3 className="in-this-look-title">IN THIS LOOK</h3>
          </div>
        </div>

        <div className="in-this-look-grid">
          {lookProducts.map((prod) => {
            const activeSize = selectedSizes[prod.id] || prod.sizes[0] || 'Custom';
            const waUrl = buildWhatsAppEnquiryUrl(
              siteContent.whatsappNumber,
              `Hello THE CLOSET BY ARCHANA, I would like to enquire about "${prod.name}" (Size: ${activeSize}).`
            );

            return (
              <article key={prod.id} className="look-product-card">
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="look-product-img"
                  loading="lazy"
                />
                <div className="look-product-body">
                  <h4>{prod.name}</h4>
                  <p className="look-product-price">
                    {formatINR(prod.discountPrice ?? prod.price)}
                  </p>
                  <div className="product-card-sizes">
                    {prod.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        className={`size-chip ${activeSize === sz ? 'is-selected' : ''}`}
                        onClick={() =>
                          setSelectedSizes((prev) => ({ ...prev, [prod.id]: sz }))
                        }
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                  <div className="look-product-actions">
                    <button
                      type="button"
                      className="btn-couture-primary"
                      onClick={() =>
                        addToCart({
                          productId: prod.id,
                          size: activeSize,
                          color: prod.colors[0] || 'Signature',
                          quantity: 1,
                        })
                      }
                    >
                      <ShoppingBag size={14} /> Add to Cart
                    </button>
                    <Link to={`/product/${prod.id}`} className="btn-couture-outline">
                      <Eye size={14} /> View Details
                    </Link>
                    {waUrl ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-couture-outline"
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </a>
                    ) : (
                      <Link to="/bridal-studio" className="btn-couture-outline">
                        <MessageCircle size={14} /> Enquire
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* COMPLETE THE LOOK Bundle */}
        {lookProducts.length > 1 && (
          <div className="complete-look-banner">
            <div>
              <span className="eyebrow-label">
                <Sparkles size={13} /> Complete The Look · Save {currentLook.bundleDiscountPercent}%
              </span>
              <h4>Curated {currentLook.collectionName} Ensemble</h4>
              <p>
                Bundle all {lookProducts.length} pieces together for{' '}
                <strong>{formatINR(bundleDiscounted)}</strong>{' '}
                <span className="price-original">{formatINR(bundleTotal)}</span>
              </p>
            </div>
            <button
              type="button"
              className="btn-couture-primary"
              onClick={handleCompleteLookAdd}
            >
              Add Complete Look to Bag
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

