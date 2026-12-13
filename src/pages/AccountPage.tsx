import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, LogOut, MapPin, Package, User as UserIcon } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { formatINR } from '../utils/format';

export const AccountPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'wishlist' ? 'wishlist' : 'orders';

  const {
    user,
    orders,
    wishlist,
    products,
    loginCustomer,
    registerCustomer,
    logout,
    updateProfile,
  } = useStore();

  const [tab, setTab] = useState<'orders' | 'wishlist' | 'profile'>(initialTab);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));
  const myOrders = user
    ? orders.filter((o) => o.customerId === user.id || o.email === user.email)
    : orders;

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res =
      authMode === 'login'
        ? loginCustomer(email, password)
        : registerCustomer(name, email, phone, password);
    if (!res.ok) setError(res.error || 'Authentication failed.');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    updateProfile({
      addresses: [
        ...user.addresses,
        {
          id: `addr-${Date.now()}`,
          label: 'Saved Address',
          fullName: user.name,
          phone: user.phone,
          street,
          city,
          state: stateName,
          pincode,
        },
      ],
    });
    setStreet('');
    setCity('');
    setStateName('');
    setPincode('');
  };

  return (
    <div className="page-container">
      <div className="page-hero-banner">
        <span className="eyebrow-label">Client Atelier</span>
        <h1 className="page-title">
          {user ? `Welcome, ${user.name}` : 'Your Couture Account'}
        </h1>
      </div>

      <div className="account-tabs">
        <button
          type="button"
          className={`tab-pill ${tab === 'orders' ? 'is-active' : ''}`}
          onClick={() => setTab('orders')}
        >
          <Package size={15} /> Orders ({myOrders.length})
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'wishlist' ? 'is-active' : ''}`}
          onClick={() => setTab('wishlist')}
        >
          <Heart size={15} /> Wishlist ({wishlistProducts.length})
        </button>
        <button
          type="button"
          className={`tab-pill ${tab === 'profile' ? 'is-active' : ''}`}
          onClick={() => setTab('profile')}
        >
          <UserIcon size={15} /> {user ? 'Profile & Addresses' : 'Sign In / Register'}
        </button>
        {user && (
          <button type="button" className="tab-pill" onClick={logout}>
            <LogOut size={15} /> Sign Out
          </button>
        )}
      </div>

      {tab === 'wishlist' && (
        <div>
          {wishlistProducts.length === 0 ? (
            <div className="empty-state-box">
              <p>You have no saved wishlist items yet.</p>
              <Link to="/shop" className="btn-couture-outline">
                Browse Collections
              </Link>
            </div>
          ) : (
            <div className="products-grid">
              {wishlistProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'orders' && (
        <div className="orders-list">
          {myOrders.length === 0 ? (
            <div className="empty-state-box">
              <p>No orders placed yet.</p>
              <Link to="/shop" className="btn-couture-outline">
                Explore Couture
              </Link>
            </div>
          ) : (
            myOrders.map((o) => (
              <div key={o.id} className="order-history-card">
                <div className="order-history-head">
                  <div>
                    <strong>{o.id}</strong>
                    <span className="order-date">
                      {new Date(o.createdAt).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  <span className="badge-pill">{o.status}</span>
                </div>
                <p className="order-track-note">{o.trackingNote}</p>
                <div className="confirm-items-list">
                  {o.items.map((it, idx) => (
                    <div key={idx} className="confirm-item-row">
                      <span>
                        {it.name} ({it.size}) × {it.quantity}
                      </span>
                      <span>{formatINR(it.unitPrice * it.quantity)}</span>
                    </div>
                  ))}
                  <div className="confirm-total-row">
                    <span>Total ({o.paymentMethod})</span>
                    <span>{formatINR(o.total)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'profile' && !user && (
        <div className="auth-card-wrap">
          <div className="auth-toggle-row">
            <button
              type="button"
              className={authMode === 'login' ? 'is-active' : ''}
              onClick={() => setAuthMode('login')}
            >
              Sign In
            </button>
            <button
              type="button"
              className={authMode === 'register' ? 'is-active' : ''}
              onClick={() => setAuthMode('register')}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="couture-form-card">
            {error && <p className="form-error">{error}</p>}
            {authMode === 'register' && (
              <>
                <label>
                  Full Name *
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label>
                  Phone Number
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
              </>
            )}
            <label>
              Email Address *
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Password *
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button type="submit" className="btn-couture-primary full-width">
              {authMode === 'login' ? 'Sign In' : 'Register'}
            </button>
          </form>
        </div>
      )}

      {tab === 'profile' && user && (
        <div className="profile-grid">
          <div className="couture-form-card">
            <h3>Profile Details</h3>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone || 'Not provided'}
            </p>

            <h3 className="mt-gap">
              <MapPin size={16} /> Saved Addresses
            </h3>
            {user.addresses.length === 0 ? (
              <p className="muted-copy">No saved addresses yet.</p>
            ) : (
              user.addresses.map((a) => (
                <div key={a.id} className="saved-address-item">
                  {a.street}, {a.city}, {a.state} — {a.pincode}
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAddAddress} className="couture-form-card">
            <h3>Add Delivery Address</h3>
            <label>
              Street Address *
              <input
                type="text"
                required
                value={street}
                onChange={(e) => setStreet(e.target.value)}
              />
            </label>
            <div className="form-row-3">
              <label>
                City *
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </label>
              <label>
                State *
                <input
                  type="text"
                  required
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                />
              </label>
              <label>
                PIN *
                <input
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
              </label>
            </div>
            <button type="submit" className="btn-couture-primary">
              Save Address
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

