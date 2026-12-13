import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, RotateCcw, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import './Navbar.css';

interface NavbarProps {
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/bridal-studio' },
  { label: 'Gallery', to: '/collection/bridal' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro }) => {
  const { cartTotals, wishlist, setCartDrawerOpen, products } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const searchResults = searchQuery.trim()
    ? products
        .filter((p) => {
          const q = searchQuery.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.collection.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q) ||
            p.embroidery.toLowerCase().includes(q)
          );
        })
        .slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
    <header className={`site-header ${isHome ? 'is-transparent-home' : ''}`}>

      <nav className="site-nav" aria-label="Main navigation">
        <div className="site-nav-left">
          <button
            type="button"
            className="nav-icon-btn mobile-only"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          <Link to="/" className="nav-brand">
            <img
              src="/logo-layers/logo-exact-transparent.png"
              alt="THE CLOSET BY ARCHANA"
              className="nav-brand-logo"
            />
            <div className="nav-brand-text">
              <span className="nav-brand-title">THE CLOSET</span>
              <span className="nav-brand-sub">BY ARCHANA</span>
            </div>
          </Link>
        </div>

        <ul className="nav-links-desktop">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="nav-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="site-nav-actions">
          <button
            type="button"
            className="nav-replay-pill"
            onClick={onReplayIntro}
            title="Replay Intro Animation"
          >
            <RotateCcw size={13} />
            <span>Replay Intro</span>
          </button>

          <button
            type="button"
            className="nav-icon-btn"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search couture"
          >
            <Search size={19} />
          </button>

          <Link to="/account" className="nav-icon-btn desktop-tablet-only" aria-label="Customer account">
            <User size={19} />
          </Link>

          <Link
            to="/account?tab=wishlist"
            className="nav-icon-btn nav-badge-wrap"
            aria-label="Wishlist"
          >
            <Heart size={19} />
            {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
          </Link>

          <button
            type="button"
            className="nav-icon-btn nav-badge-wrap"
            onClick={() => setCartDrawerOpen(true)}
            aria-label="Shopping cart"
          >
            <ShoppingBag size={19} />
            {cartTotals.itemCount > 0 && (
              <span className="nav-badge">{cartTotals.itemCount}</span>
            )}
          </button>
        </div>
      </nav>

      {searchOpen && (
        <div className="nav-search-bar">
          <form onSubmit={handleSearchSubmit} className="nav-search-form">
            <Search size={17} className="nav-search-icon" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by silhouette, fabric (silk, organza), or embroidery (zardozi)..."
              autoFocus
            />
            <button type="submit" className="nav-search-submit">
              Search
            </button>
            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
            >
              <X size={18} />
            </button>
          </form>

          {searchResults.length > 0 && (
            <div className="nav-search-dropdown">
              {searchResults.map((prod) => (
                <Link
                  key={prod.id}
                  to={`/product/${prod.id}`}
                  className="nav-search-item"
                  onClick={() => setSearchOpen(false)}
                >
                  <img src={prod.images[0]} alt={prod.name} />
                  <div>
                    <p className="nav-search-item-name">{prod.name}</p>
                    <p className="nav-search-item-meta">
                      {prod.collection.toUpperCase()} · {prod.fabric}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-head">
              <img
                src="/logo-layers/logo-exact-transparent.png"
                alt="THE CLOSET BY ARCHANA"
                className="mobile-drawer-logo"
              />
              <button
                type="button"
                className="nav-icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <ul className="mobile-drawer-links">
              {[
                { label: 'Home', to: '/' },
                { label: 'Collections', to: '/shop' },
                { label: 'Bridal Studio', to: '/bridal-studio' },
                { label: 'About', to: '/about' },
                { label: 'Contact', to: '/contact' },
                { label: 'My Account', to: '/account' },
                { label: 'Wishlist', to: '/account?tab=wishlist' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`mobile-drawer-link ${pathname === item.to ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setCartDrawerOpen(true);
                  }}
                  className="mobile-drawer-link mobile-drawer-btn-link"
                >
                  <span>Cart</span>
                  {cartTotals.itemCount > 0 && (
                    <span className="drawer-cart-badge">{cartTotals.itemCount}</span>
                  )}
                </button>
              </li>
            </ul>
            <button
              type="button"
              className="mobile-replay-btn"
              onClick={() => {
                setMobileOpen(false);
                onReplayIntro();
              }}
            >
              <RotateCcw size={14} /> Replay Intro Animation
            </button>
          </div>
        </div>
      )}
    </header>

      {/* Compact Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        <Link to="/" className={`bottom-nav-item ${pathname === '/' ? 'is-active' : ''}`}>
          <span>Home</span>
        </Link>
        <Link to="/shop" className={`bottom-nav-item ${pathname === '/shop' ? 'is-active' : ''}`}>
          <span>Shop</span>
        </Link>
        <Link
          to="/account?tab=wishlist"
          className="bottom-nav-item"
        >
          <span>Wishlist</span>
        </Link>
        <button
          type="button"
          className="bottom-nav-item"
          onClick={() => setCartDrawerOpen(true)}
        >
          <span>Cart {cartTotals.itemCount > 0 ? `(${cartTotals.itemCount})` : ''}</span>
        </button>
        <Link
          to="/account"
          className={`bottom-nav-item ${pathname === '/account' ? 'is-active' : ''}`}
        >
          <span>Account</span>
        </Link>
      </nav>
    </>
  );
};

