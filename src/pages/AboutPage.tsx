import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { siteContent } = useStore();

  return (
    <div className="page-container">
      <div className="page-hero-banner">
        <span className="eyebrow-label">Our Story</span>
        <h1 className="page-title">THE CLOSET BY ARCHANA</h1>
        <p className="editorial-copy centered-copy">
          Founded in Hyderabad, THE CLOSET BY ARCHANA celebrates heirloom Indian handloom
          weaving, delicate lotus-inspired zardozi embroidery, and bespoke bridal couture
          tailored for modern celebrations.
        </p>
      </div>

      <section className="craftsmanship-section">
        <div className="craftsmanship-copy">
          <span className="eyebrow-label">The Atelier Philosophy</span>
          <h2 className="section-title">Crafted With Patience &amp; Reverence</h2>
          <p className="editorial-copy">
            Every silhouette begins with pure natural silks, hand-dyed champagne, dusty rose,
            and botanical sage palettes, and bespoke pattern drafting so each garment drapes
            effortlessly around its wearer.
          </p>
          <p className="editorial-copy">
            <strong>Studio:</strong> {siteContent.studioLocation}
            <br />
            <strong>Instagram:</strong> {siteContent.instagramHandle}
          </p>
          <Link to="/bridal-studio" className="btn-couture-primary">
            Visit Bridal Studio
          </Link>
        </div>
        <div className="craftsmanship-media">
          <img src="/images/collection-sarees.png" alt="The Closet By Archana silk heritage" />
        </div>
      </section>
    </div>
  );
};

