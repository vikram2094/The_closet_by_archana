import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import LanyardBadge from './ui/lanyard-badge';
import { useStore } from '../context/StoreContext';
import './CoutureLanyardModal.css';

const ONE_MINUTE_MS = 1 * 60 * 1000;
const STORAGE_KEY = 'tc_lanyard_last_shown';

interface CoutureLanyardModalProps {
  active: boolean;
}

export const CoutureLanyardModal: React.FC<CoutureLanyardModalProps> = ({ active }) => {
  const { user, submitEnquiry } = useStore();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [occasion, setOccasion] = useState('Bridal Consultation');

  // Show once every 1 minute after intro completes
  useEffect(() => {
    if (!active) return;

    const getDelay = () => {
      try {
        const last = Number(localStorage.getItem(STORAGE_KEY) || '0');
        if (!last) return ONE_MINUTE_MS;
        const elapsed = Date.now() - last;
        return elapsed >= ONE_MINUTE_MS ? ONE_MINUTE_MS : ONE_MINUTE_MS - elapsed;
      } catch {
        return ONE_MINUTE_MS;
      }
    };

    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, String(Date.now()));
      } catch {
        // ignore storage errors
      }
      setSubmitted(false);
      setOpen(true);
    }, getDelay());

    return () => window.clearTimeout(timer);
  }, [active, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitEnquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      preferredDate: '',
      outfitType: occasion,
      notes: 'Submitted via 1-minute Atelier VIP Lanyard Pass popup.',
    });
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
    window.setTimeout(() => {
      setOpen(false);
    }, 1500);
  };

  const isCompact = typeof window !== 'undefined' && window.innerWidth < 460;

  return (
    <div
      className="lanyard-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Private Couture Pass Registration"
      onClick={(e) => {
        const target = e.target as HTMLElement;
        if (e.target === e.currentTarget || target.classList.contains('lyd-root')) {
          setOpen(false);
        }
      }}
    >
      <div className="lanyard-modal-stage">
        <button
          type="button"
          className="lanyard-close-btn"
          aria-label="Close private pass popup"
          onClick={() => setOpen(false)}
        >
          <X size={16} />
        </button>

        <LanyardBadge
          height="100svh"
          cardWidth={isCompact ? 248 : 272}
          strapColor="#493b32"
          inkColor="#c5a77d"
          cardColor="#f8f4ec"
          strapText="the closet by archana"
          strapLabel="BRIDAL ATELIER"
          front={
            <div className="lanyard-card-front">
              <div className="lanyard-card-head">
                <img
                  src="/logo-layers/logo-exact-transparent.png"
                  alt="TC Monogram"
                  className="lanyard-card-logo"
                />
                <span className="lanyard-card-eyebrow">Private Atelier Pass</span>
                <h2 className="lanyard-card-title">THE CLOSET BY ARCHANA</h2>
              </div>

              {submitted ? (
                <div className="lanyard-success-box">
                  <CheckCircle2 size={28} color="#8c6b32" />
                  <strong>Thank you, {name || 'Guest'}.</strong>
                  <span>Our Hyderabad bridal stylists will connect with you shortly.</span>
                </div>
              ) : (
                <form className="lanyard-card-form" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    aria-label="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp *"
                    aria-label="Phone or WhatsApp number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    aria-label="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <select
                    aria-label="Occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                  >
                    <option value="Bridal Consultation">Bridal Consultation</option>
                    <option value="Custom Lehenga">Custom Lehenga</option>
                    <option value="Designer Blouse">Designer Blouse</option>
                    <option value="Saree Trousseau">Saree Trousseau</option>
                  </select>
                  <button type="submit" className="lanyard-submit-btn">
                    Request Atelier Pass
                  </button>
                </form>
              )}
            </div>
          }
          back={
            <div className="lanyard-card-back">
              <img
                src="/logo-layers/logo-exact-transparent.png"
                alt="TC Monogram"
                className="lanyard-card-logo"
                style={{ margin: '0 auto', width: 46, height: 46 }}
              />
              <span className="lanyard-back-sub">VIP Couture Guest</span>
              <div className="lanyard-back-divider" />
              <div className="lanyard-back-name">{name.trim() || 'Honoured Guest'}</div>
              <span className="lanyard-back-sub">{occasion}</span>
              <span style={{ fontSize: '0.68rem', opacity: 0.78 }}>
                Hyderabad Bridal Couture · @theclosetby_archana
              </span>
            </div>
          }
        />

        <div className="lanyard-hint-bar">Drag badge to swing · Click Show back to flip</div>
      </div>
    </div>
  );
};
