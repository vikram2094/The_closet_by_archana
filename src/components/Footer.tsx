import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppEnquiryUrl } from '../utils/format';
import './Footer.css';

export const Footer: React.FC = () => {
  const { siteContent } = useStore();
  const whatsappUrl = buildWhatsAppEnquiryUrl(
    siteContent.whatsappNumber,
    'Hello THE CLOSET BY ARCHANA, I would like to enquire about bespoke couture.'
  );

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand-col">
          <img
            src="/logo-layers/logo-exact-transparent.png"
            alt="THE CLOSET BY ARCHANA"
            className="footer-logo"
          />
          <h3 className="footer-brand-name">THE CLOSET BY ARCHANA</h3>
          <p className="footer-brand-desc">
            Hyderabad Bridal Couture &amp; Designer Fashion. Handcrafted heirloom silhouettes,
            zardozi artistry, and made-to-measure elegance.
          </p>
          <div className="footer-socials">
            <a
              href="https://instagram.com/theclosetby_archana"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
            >
              Instagram ({siteContent.instagramHandle})
            </a>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
              >
                WhatsApp Atelier
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="footer-col-title">Shop Categories</h4>
          <ul className="footer-links">
            <li><Link to="/collection/sarees">Sarees</Link></li>
            <li><Link to="/collection/lehengas">Lehengas</Link></li>
            <li><Link to="/collection/anarkalis">Anarkalis</Link></li>
            <li><Link to="/collection/blouses">Designer Blouses</Link></li>
            <li><Link to="/collection/kidswear">Kidswear</Link></li>
            <li><Link to="/collection/bridal">Bridal Collection</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-col-title">Atelier &amp; Support</h4>
          <ul className="footer-links">
            <li><Link to="/bridal-studio">Bridal Studio</Link></li>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/account">My Account &amp; Orders</Link></li>
            <li><Link to="/admin">Studio Admin</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-col-title">Policies</h4>
          <ul className="footer-links">
            <li><Link to="/policy/shipping">Shipping Policy</Link></li>
            <li><Link to="/policy/returns">Return &amp; Alteration Policy</Link></li>
            <li><Link to="/policy/privacy">Privacy Policy</Link></li>
            <li><Link to="/policy/terms">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          &copy; {new Date().getFullYear()} THE CLOSET BY ARCHANA. All rights reserved.
        </span>
        <span>Hyderabad Bridal Couture &amp; Designer Fashion</span>
      </div>
    </footer>
  );
};

