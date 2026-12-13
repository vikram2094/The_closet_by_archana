import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppEnquiryUrl } from '../utils/format';

export const ContactPage: React.FC = () => {
  const { siteContent, submitEnquiry } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(false);

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    siteContent.whatsappNumber,
    'Hello THE CLOSET BY ARCHANA, I have a couture enquiry.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitEnquiry({
      name,
      email,
      phone,
      preferredDate: '',
      outfitType: 'General Enquiry',
      notes,
    });
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  return (
    <div className="page-container">
      <div className="page-hero-banner">
        <span className="eyebrow-label">Get In Touch</span>
        <h1 className="page-title">Contact The Atelier</h1>
      </div>

      <div className="consultation-panel">
        <div className="consultation-copy">
          <h2 className="section-title">Hyderabad Bridal Couture</h2>
          <p className="editorial-copy">
            <MapPin size={15} /> {siteContent.studioLocation}
          </p>
          <p className="editorial-copy">
            <strong>Hours:</strong> {siteContent.studioHours}
          </p>
          <div className="hero-cta-row">
            <a
              href="https://instagram.com/theclosetby_archana"
              target="_blank"
              rel="noreferrer"
              className="btn-couture-outline"
            >
              <ExternalLink size={15} /> {siteContent.instagramHandle}
            </a>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-couture-primary"
              >
                <MessageCircle size={15} /> WhatsApp Us
              </a>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="couture-form-card">
          {sent && (
            <div className="form-success-banner">
              <CheckCircle2 size={18} />
              <span>Thank you. Your message has been sent to our studio.</span>
            </div>
          )}
          <label>
            Name *
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <div className="form-row-2">
            <label>
              Phone *
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
            <label>
              Email *
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
          <label>
            Message *
            <textarea
              rows={4}
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
          <button type="submit" className="btn-couture-primary full-width">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};
