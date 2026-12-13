import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order, PaymentMethod } from '../types/store';
import { formatINR } from '../utils/format';

export const CheckoutPage: React.FC = () => {
  const { cart, products, cartTotals, user, siteContent, placeOrder } = useStore();

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState(user?.addresses[0]?.street || '');
  const [city, setCity] = useState(user?.addresses[0]?.city || '');
  const [stateName, setStateName] = useState(user?.addresses[0]?.state || '');
  const [pincode, setPincode] = useState(user?.addresses[0]?.pincode || '');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (confirmedOrder) {
    return (
      <div className="page-container">
        <div className="order-confirm-card">
          <CheckCircle2 size={42} className="confirm-icon" />
          <span className="eyebrow-label">Order Confirmed</span>
          <h1 className="page-title">Thank You, {confirmedOrder.customerName}</h1>
          <p className="editorial-copy">
            Order Reference: <strong>{confirmedOrder.id}</strong> · Status:{' '}
            <strong>{confirmedOrder.status}</strong> ({confirmedOrder.paymentStatus})
          </p>

          <div className="confirm-items-list">
            {confirmedOrder.items.map((item, idx) => (
              <div key={idx} className="confirm-item-row">
                <span>
                  {item.name} ({item.size}, {item.color}) × {item.quantity}
                </span>
                <span>{formatINR(item.unitPrice * item.quantity)}</span>
              </div>
            ))}
            <div className="confirm-total-row">
              <span>Total</span>
              <span>{formatINR(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="hero-cta-row">
            <Link to="/account" className="btn-couture-primary">
              Track Order in Account
            </Link>
            <Link to="/shop" className="btn-couture-outline">
              Continue Browsing
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="page-container empty-state-box">
        <h1 className="page-title">Your Couture Bag is Empty</h1>
        <Link to="/shop" className="btn-couture-primary">
          Explore Collections
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder({
      customerName,
      phone,
      email,
      address,
      city,
      state: stateName,
      pincode,
      paymentMethod,
    });
    setConfirmedOrder(order);
  };

  return (
    <div className="page-container">
      <div className="page-hero-banner">
        <span className="eyebrow-label">Secure Couture Checkout</span>
        <h1 className="page-title">Delivery &amp; Payment</h1>
      </div>

      <div className="checkout-grid">
        <form onSubmit={handlePlaceOrder} className="couture-form-card">
          <h2 className="checkout-section-title">1. Customer &amp; Delivery Details</h2>
          <div className="form-row-2">
            <label>
              Full Name *
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </label>
            <label>
              Phone Number *
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
          </div>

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
            Street / House / Apartment Address *
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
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
              PIN Code *
              <input
                type="text"
                required
                pattern="[0-9]{6}"
                title="6-digit Indian PIN code"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
              />
            </label>
          </div>

          <h2 className="checkout-section-title">2. Payment Method</h2>
          <div className="payment-options-grid">
            {(['UPI', 'Card', 'NetBanking'] as PaymentMethod[]).map((method) => (
              <label
                key={method}
                className={`payment-option-card ${paymentMethod === method ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                />
                <span>
                  {method === 'Card'
                    ? 'Credit / Debit Card (Razorpay)'
                    : method === 'NetBanking'
                    ? 'Net Banking (Razorpay)'
                    : 'UPI / QR (Razorpay)'}
                </span>
              </label>
            ))}

            {siteContent.codEnabled && (
              <label
                className={`payment-option-card ${paymentMethod === 'COD' ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                />
                <span>Cash on Delivery (Atelier Approved)</span>
              </label>
            )}
          </div>

          <p className="security-note">
            <ShieldCheck size={16} /> Raw card details are never stored. Online payments use
            Razorpay when gateway keys are configured in server environment variables;
            test-mode orders are marked accordingly.
          </p>

          <button type="submit" className="btn-couture-primary full-width">
            <Lock size={15} /> Complete Order · {formatINR(cartTotals.total)}
          </button>
        </form>

        <aside className="checkout-summary-card">
          <h2 className="checkout-section-title">Order Summary</h2>
          <div className="checkout-items-list">
            {cart.map((c) => {
              const p = products.find((prod) => prod.id === c.productId);
              if (!p) return null;
              return (
                <div
                  key={`${c.productId}-${c.size}-${c.color}`}
                  className="checkout-item-row"
                >
                  <img src={p.images[0]} alt={p.name} />
                  <div>
                    <p className="cart-item-name">{p.name}</p>
                    <p className="cart-item-meta">
                      {c.size} · {c.color} · Qty {c.quantity}
                    </p>
                  </div>
                  <span>{formatINR((p.discountPrice ?? p.price) * c.quantity)}</span>
                </div>
              );
            })}
          </div>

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
            <span>Final Total</span>
            <span>{formatINR(cartTotals.total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
};

