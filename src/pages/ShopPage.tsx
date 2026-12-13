import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { COLLECTIONS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ShopPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';

  const { products } = useStore();
  const [search, setSearch] = useState(initialQ);
  const [category, setCategory] = useState<string>(slug || 'all');
  const [sizeFilter, setSizeFilter] = useState<string>('all');
  const [colorFilter, setColorFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(200000);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);

  const activeCollection = COLLECTIONS.find((c) => c.slug === (slug || category));

  const allSizes = useMemo(() => {
    const s = new Set<string>();
    products.forEach((p) => p.sizes.forEach((sz) => s.add(sz)));
    return Array.from(s);
  }, [products]);

  const allColors = useMemo(() => {
    const c = new Set<string>();
    products.forEach((p) => p.colors.forEach((col) => c.add(col)));
    return Array.from(c);
  }, [products]);

  const filtered = useMemo(() => {
    const activeCat = slug || category;
    const list = products.filter((p) => {
      if (activeCat !== 'all' && p.collection !== activeCat) return false;
      const effectivePrice = p.discountPrice ?? p.price;
      if (effectivePrice > maxPrice) return false;
      if (onlyInStock && !p.inStock) return false;
      if (sizeFilter !== 'all' && !p.sizes.includes(sizeFilter)) return false;
      if (colorFilter !== 'all' && !p.colors.includes(colorFilter)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.embroidery.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    }
    return sorted;
  }, [category, colorFilter, maxPrice, onlyInStock, products, search, sizeFilter, slug, sortBy]);

  return (
    <div className="page-container">
      <div className="page-hero-banner">
        <span className="eyebrow-label">
          {activeCollection ? activeCollection.tagline : 'The Closet By Archana'}
        </span>
        <h1 className="page-title">
          {activeCollection ? activeCollection.name : 'All Couture Collections'}
        </h1>
        <p className="editorial-copy centered-copy">
          {activeCollection
            ? activeCollection.description
            : 'Explore sample bridal lehengas, handloom silk sarees, anarkalis, designer blouses, and festive kidswear.'}
        </p>
      </div>

      <div className="account-tabs" style={{ justifyContent: 'center' }}>
        <Link to="/shop" className={`tab-pill ${!slug ? 'is-active' : ''}`}>
          All Collections
        </Link>
        {COLLECTIONS.map((c) => (
          <Link
            key={c.slug}
            to={`/collection/${c.slug}`}
            className={`tab-pill ${slug === c.slug ? 'is-active' : ''}`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="shop-filters-bar">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, fabric, or embroidery..."
          className="filter-input"
        />

        {!slug && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="filter-select"
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            {COLLECTIONS.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        )}

        <select
          value={sizeFilter}
          onChange={(e) => setSizeFilter(e.target.value)}
          className="filter-select"
          aria-label="Filter by size"
        >
          <option value="all">All Sizes</option>
          {allSizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={colorFilter}
          onChange={(e) => setColorFilter(e.target.value)}
          className="filter-select"
          aria-label="Filter by colour"
        >
          <option value="all">All Colours</option>
          {allColors.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="filter-select"
          aria-label="Sort products"
        >
          <option value="featured">Sort: Featured</option>
          <option value="newest">Sort: Newest Arrivals</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>

        <label className="filter-range-label">
          Max ₹{maxPrice.toLocaleString('en-IN')}
          <input
            type="range"
            min={15000}
            max={200000}
            step={5000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </label>

        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
          />
          In Stock Only
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state-box">
          <p>No couture pieces match your current filters.</p>
          <button
            type="button"
            className="btn-couture-outline"
            onClick={() => {
              setSearch('');
              setCategory('all');
              setSizeFilter('all');
              setColorFilter('all');
              setMaxPrice(200000);
              setOnlyInStock(false);
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};

