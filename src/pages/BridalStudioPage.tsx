import React, { useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppEnquiryUrl } from '../utils/format';

export const BridalStudioPage: React.FC = () => {
  const { siteContent, submitEnquiry } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [outfitType, setOutfitType] = useState('Bridal Lehenga');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    siteContent.whatsappNumber,
    'Hello THE CLOSET BY ARCHANA Bridal Studio, I would like to book a bespoke bridal consultation.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitEnquiry({ name, phone, email, preferredDate, outfitType, notes });
    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setNotes('');
  };

  return (
    <div className="page-container">
      <div className="page-hero-banner">
        <span className="eyebrow-label">The Bridal Studio · Hyderabad</span>
        <h1 className="page-title">{siteContent.bridalHeadline}</h1>
        <p className="editorial-copy centered-copy">
          Private bridal consultations, bespoke lehenga sketches, custom hand-embroidered
          blouses, and heirloom trousseau curation.
        </p>
      </div>

      <div className="studio-gallery-grid">
        <figure className="studio-gallery-card">
          <img src="/images/collection-bridal.png" alt="Bridal Lehenga Gallery" />
          <figcaption>Bridal Lehenga Couture</figcaption>
        </figure>
        <figure className="studio-gallery-card">
          <img src="/images/collection-blouses.png" alt="Custom Blouse Designs" />
          <figcaption>Custom Zardozi Blouses</figcaption>
        </figure>
        <figure className="studio-gallery-card">
          <img src="/images/craftsmanship-zari.png" alt="Hand Embroidery Showcase" />
          <figcaption>Hand-Embroidered Heritage</figcaption>
        </figure>
      </div>

      <section className="consultation-panel">
        <div className="consultation-copy">
          <span className="eyebrow-label">Private Appointment</span>
          <h2 className="section-title">Book Your Bridal Consultation</h2>
          <p className="editorial-copy">
            Share your wedding dates, preferred silhouettes, and colour palette. Our design
            team will prepare fabric swatches and zardozi samples for your session.
          </p>
          <p className="editorial-copy">
            <strong>Studio:</strong> {siteContent.studioLocation}
            <br />
            <strong>Hours:</strong> {siteContent.studioHours}
          </p>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-couture-outline"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          )}
        </div>

        <form onSubmit={handleSubmit} className="couture-form-card">
          {submitted && (
            <div className="form-success-banner">
              <CheckCircle2 size={18} />
              <span>Your consultation request has been received by our studio.</span>
            </div>
          )}

          <div className="form-row-2">
            <label>
              Full Name *
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
              />
            </label>
            <label>
              Phone Number *
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 ..."
              />
            </label>
          </div>

          <div className="form-row-2">
            <label>
              Email Address *
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Preferred Date
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
              />
            </label>
          </div>

          <label>
            Outfit Category
            <select value={outfitType} onChange={(e) => setOutfitType(e.target.value)}>
              <option>Bridal Lehenga</option>
              <option>Custom Bridal Blouse</option>
              <option>Trousseau Saree</option>
              <option>Reception Anarkali</option>
              <option>Family / Kidswear Coordination</option>
            </select>
          </label>

          <label>
            Vision &amp; Notes
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us about your ceremony, colours, or embroidery preferences..."
            />
          </label>

          <button type="submit" className="btn-couture-primary full-width">
            <Calendar size={16} /> Request Appointment
          </button>
        </form>
      </section>
    </div>
  );
};

