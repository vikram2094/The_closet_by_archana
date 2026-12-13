import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  MessageCircle,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { COLLECTIONS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CoutureLookRunway } from '../components/CoutureLookRunway';
import { ProductCard } from '../components/ProductCard';
import { buildWhatsAppEnquiryUrl } from '../utils/format';

const FEATURED_COLLECTIONS = [
  {
    title: 'Bridal Wear',
    subtitle: 'Signature Bridal Lehengas',
    image: '/images/collection-bridal.png',
    to: '/collection/bridal',
  },
  {
    title: 'Wedding Blouses',
    subtitle: 'Hand-Embroidered Cholies',
    image: '/images/collection-blouses.png',
    to: '/collection/blouses',
  },
  {
    title: 'Custom Outfits',
    subtitle: 'Bespoke Bridal Studio',
    image: '/images/collection-anarkali.png',
    to: '/bridal-studio',
  },
  {
    title: 'Party Wear',
    subtitle: 'Sarees & Festive Silks',
    image: '/images/collection-sarees.png',
    to: '/collection/sarees',
  },
];

const SERVICES = [
  {
    title: 'Custom Stitching',
    desc: 'Precision pattern drafting and made-to-measure tailoring sculpted for your exact proportions.',
  },
  {
    title: 'Bridal Collections',
    desc: 'Heirloom bridal lehengas and reception trousseaus woven in pure silk and antique zardozi.',
  },
  {
    title: 'Wedding Blouse Designs',
    desc: 'Intricate hand-worked zardozi, kasab, resham, and pearl bridal blouses tailored to perfection.',
  },
  {
    title: 'Personal Styling',
    desc: 'One-on-one colour, drape, and jewellery pairing consultations for your wedding festivities.',
  },
];

const GALLERY_IMAGES = [
  { src: '/images/collection-bridal.png', alt: 'Dusty rose bridal lehenga' },
  { src: '/images/collection-sarees.png', alt: 'Champagne Banarasi silk saree' },
  { src: '/images/collection-anarkali.png', alt: 'Sage and ivory silk Anarkali' },
  { src: '/images/collection-blouses.png', alt: 'Zardozi bridal blouse' },
  { src: '/images/craftsmanship-zari.png', alt: 'Hand zardozi embroidery detail' },
  { src: '/images/collection-kidswear.png', alt: 'Festive heirloom kidswear' },
];

const HERO_LOOKS = [
  {
    number: '01',
    caption: 'Bridal Couture',
    image: '/images/hero-bride-transparent.png',
    alt: 'Dusty rose and antique gold bridal lehenga',
    isCutout: true,
  },
  {
    number: '02',
    caption: 'Handwoven Sarees',
    image: '/images/collection-sarees.png',
    alt: 'Champagne Banarasi silk saree',
  },
  {
    number: '03',
    caption: 'Silk Anarkalis',
    image: '/images/collection-anarkali.png',
    alt: 'Sage and ivory silk Anarkali',
  },
  {
    number: '04',
    caption: 'Designer Blouses',
    image: '/images/collection-blouses.png',
    alt: 'Hand-embroidered bridal blouse',
  },
  {
    number: '05',
    caption: 'Zardozi Atelier',
    image: '/images/craftsmanship-zari.png',
    alt: 'Close-up hand zardozi embroidery',
  },
  {
    number: '06',
    caption: 'Festive Kidswear',
    image: '/images/collection-kidswear.png',
    alt: 'Festive heirloom kidswear',
  },
];

export const HomePage: React.FC = () => {
  const { products, siteContent, submitEnquiry, subscribeNewsletter } = useStore();
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 45);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeHeroLook = HERO_LOOKS[heroSlideIdx];
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    siteContent.whatsappNumber,
    'Hello THE CLOSET BY ARCHANA, I would like to book a couture consultation.'
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitEnquiry({
      name,
      phone,
      email,
      preferredDate: '',
      outfitType: 'Boutique Enquiry',
      notes: message,
    });
    setSent(true);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    subscribeNewsletter(newsletterEmail);
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="home-page">
      {/* 2. Large Bridal Fashion Hero (6 Looks + 01/06 Slide Indicator) */}
      <section className="hero-section hero-2d-editorial" aria-label="The Closet by Archana">
        <img
          src="/logo-layers/petal-1.png"
          alt=""
          className="hero-floating-petal petal-a"
          aria-hidden="true"
        />
        <img
          src="/logo-layers/petal-1.png"
          alt=""
          className="hero-floating-petal petal-b"
          aria-hidden="true"
        />

        <div className="hero-content">
          <div className="hero-brand-pill">
            <img
              src="/logo-layers/logo-exact-transparent.png"
              alt="TC Monogram"
              className="hero-mini-logo"
            />
            <span>Hyderabad Bridal Couture · {activeHeroLook.caption}</span>
          </div>

          <h1 className="hero-heading">
            <span className="hero-line">TIMELESS</span>
            <span className="hero-line delay-1">ELEGANCE,</span>
            <span className="hero-line delay-2">BEAUTIFULLY</span>
            <span className="hero-line delay-3">CRAFTED</span>
          </h1>
          <p className="hero-subheading">
            Discover bespoke bridal couture and timeless handcrafted designs.
          </p>

          <div className="hero-cta-row">
            <Link to="/shop" className="btn-couture-primary">
              Explore Collection <ArrowRight size={15} />
            </Link>
            <Link to="/bridal-studio" className="btn-couture-outline">
              Book A Consultation
            </Link>
          </div>
        </div>

        <div className={`hero-2d-media-frame ${activeHeroLook.isCutout ? 'is-transparent-cutout' : ''}`}>
          <img
            key={activeHeroLook.number}
            src={activeHeroLook.image}
            alt={activeHeroLook.alt}
            className="hero-2d-photo"
          />
          <div className="hero-2d-caption-badge">
            <span>{activeHeroLook.caption}</span>
          </div>
        </div>

        {/* Bottom 01 / 06 Progress Bar + Circular Prev/Next + Scroll Cue */}
        <div className="hero-bottom-bar">
          <div className="hero-slide-counter">
            <span>{activeHeroLook.number} / 0{HERO_LOOKS.length}</span>
            <div className="hero-progress-track">
              <div
                className="hero-progress-fill"
                style={{ width: `${((heroSlideIdx + 1) / HERO_LOOKS.length) * 100}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            className={`hero-scroll-cue ${scrolledPastHero ? 'is-faded' : ''}`}
            onClick={() =>
              document.getElementById('runway-looks')?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Scroll to Explore
          </button>

          <div className="hero-slide-arrows">
            <button
              type="button"
              className="hero-arrow-circle"
              onClick={() =>
                setHeroSlideIdx((p) => (p - 1 + HERO_LOOKS.length) % HERO_LOOKS.length)
              }
              aria-label="Previous hero look"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="hero-arrow-circle"
              onClick={() => setHeroSlideIdx((p) => (p + 1) % HERO_LOOKS.length)}
              aria-label="Next hero look"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Interactive Fashion Runway Slideshow */}
      <CoutureLookRunway />

      {/* 4. Shop by Category */}
      <section
        id="shop-by-category"
        className="section-block section-ivory"
        aria-labelledby="category-heading"
      >
        <div className="section-header">
          <span className="eyebrow-label">Shop By Category</span>
          <h2 id="category-heading" className="section-title">
            Explore Our Collections
          </h2>
        </div>

        <div className="collections-grid">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              to={`/collection/${col.slug}`}
              className="collection-card"
            >
              <div className="collection-card-media">
                <img src={col.image} alt={col.name} loading="lazy" />
              </div>
              <div className="collection-card-body">
                <span className="collection-tagline">{col.tagline}</span>
                <h3 className="collection-name">{col.name}</h3>
                <p className="collection-desc">{col.description}</p>
                <span className="collection-link-cta">
                  View Collection <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.75rem' }}>
          <Link to="/shop" className="btn-couture-primary">
            View All Collections <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* 5. New Arrivals */}
      <section className="section-block" aria-labelledby="arrivals-heading">
        <div className="section-header-row">
          <div>
            <span className="eyebrow-label">Sample Atelier Catalog</span>
            <h2 id="arrivals-heading" className="section-title">
              New Arrivals
            </h2>
          </div>
          <Link to="/shop" className="btn-couture-outline">
            View All Couture
          </Link>
        </div>

        <div className="products-grid">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Featured Collections */}
      <section
        id="featured-collections"
        className="section-block section-ivory"
        aria-labelledby="featured-heading"
      >
        <div className="section-header">
          <span className="eyebrow-label">Curated Edits</span>
          <h2 id="featured-heading" className="section-title">
            Featured Collections
          </h2>
        </div>

        <div className="featured-4-grid">
          {FEATURED_COLLECTIONS.map((card) => (
            <Link key={card.title} to={card.to} className="collection-card">
              <div className="collection-card-media">
                <img src={card.image} alt={card.title} loading="lazy" />
              </div>
              <div className="collection-card-body">
                <span className="collection-tagline">{card.subtitle}</span>
                <h3 className="collection-name">{card.title}</h3>
                <span className="collection-link-cta">
                  Explore <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Best Sellers */}
      <section className="section-block" aria-labelledby="bestsellers-heading">
        <div className="section-header-row">
          <div>
            <span className="eyebrow-label">Most Requested Silhouettes</span>
            <h2 id="bestsellers-heading" className="section-title">
              Best Sellers
            </h2>
          </div>
          <Link to="/shop" className="btn-couture-outline">
            Shop Best Sellers
          </Link>
        </div>

        <div className="products-grid">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 8. Brand Craftsmanship Story & Services */}
      <section id="about" className="section-block section-ivory">
        <div className="bridal-spotlight" style={{ padding: 0 }}>
          <div className="bridal-spotlight-media">
            <img
              src="/images/craftsmanship-zari.png"
              alt="The Closet by Archana craftsmanship"
              loading="lazy"
            />
          </div>
          <div className="bridal-spotlight-copy">
            <span className="eyebrow-label">Brand Craftsmanship Story</span>
            <h2 className="section-title">A Story Woven with Elegance</h2>
            <p className="editorial-copy">
              Rooted in Hyderabad&apos;s rich textile heritage, The Closet by Archana brings
              together heirloom handloom silks, delicate lotus-inspired zardozi artistry, and
              contemporary bridal tailoring. Every ensemble is thoughtfully crafted to honour
              your celebration with timeless grace.
            </p>
            <div className="hero-cta-row">
              <Link to="/about" className="btn-couture-outline">
                Read Our Story
              </Link>
              <Link to="/bridal-studio" className="btn-couture-primary">
                Bespoke Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-block">
        <div className="section-header">
          <span className="eyebrow-label">Bespoke Atelier</span>
          <h2 className="section-title">Our Services</h2>
        </div>

        <div className="services-4-grid">
          {SERVICES.map((srv, idx) => (
            <div key={srv.title} className="service-card">
              <span className="service-icon-badge">
                {idx % 2 === 0 ? <Scissors size={18} /> : <Sparkles size={18} />}
              </span>
              <h3 className="collection-name">{srv.title}</h3>
              <p className="collection-desc">{srv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Customer Testimonials */}
      <section className="section-block section-ivory" aria-labelledby="testimonials-heading">
        <div className="section-header">
          <span className="eyebrow-label">Client Stories</span>
          <h2 id="testimonials-heading" className="section-title">
            Brides &amp; Testimonials
          </h2>
          <p className="editorial-copy centered-copy">
            Approved client photographs and verified bridal testimonials are curated directly
            with our brides and can be published from the Studio Admin portal—no fabricated
            reviews are ever displayed.
          </p>
        </div>

        <div className="testimonials-note-card">
          <p className="editorial-copy" style={{ margin: 0 }}>
            Share your fitting experience or bridal photographs with{' '}
            <strong>{siteContent.instagramHandle}</strong> to be featured in our upcoming
            Bridal Journal.
          </p>
          <Link to="/bridal-studio" className="btn-couture-outline">
            Book Your Bridal Fitting
          </Link>
        </div>
      </section>

      {/* 10. Instagram Gallery */}
      <section id="gallery" className="section-block">
        <div className="section-header">
          <span className="eyebrow-label">Lookbook · {siteContent.instagramHandle}</span>
          <h2 className="section-title">Instagram Gallery</h2>
        </div>

        <div className="gallery-grid-3">
          {GALLERY_IMAGES.map((img, i) => (
            <a
              key={i}
              href="https://instagram.com/theclosetby_archana"
              target="_blank"
              rel="noreferrer"
              className="gallery-card"
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
            </a>
          ))}
        </div>
      </section>

      {/* 11. Newsletter Subscription & Contact */}
      <section id="newsletter" className="section-block section-ivory">
        <div className="newsletter-panel">
          <div>
            <span className="eyebrow-label">Atelier Journal</span>
            <h2 className="section-title" style={{ marginBottom: '0.4rem' }}>
              Subscribe to Private Trunk Shows
            </h2>
            <p className="editorial-copy" style={{ margin: 0 }}>
              Receive seasonal couture previews, bridal appointment openings, and private
              collection launches.
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address..."
              aria-label="Email address for newsletter"
            />
            <button type="submit" className="btn-couture-primary">
              <Mail size={15} /> {newsletterSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </form>
        </div>
      </section>

      <section id="contact" className="section-block">
        <div className="consultation-panel">
          <div className="consultation-copy">
            <span className="eyebrow-label">Visit &amp; Connect</span>
            <h2 className="section-title">Contact The Atelier</h2>
            <p className="editorial-copy">
              <MapPin size={15} /> {siteContent.studioLocation}
            </p>
            <p className="editorial-copy">
              <strong>Hours:</strong> {siteContent.studioHours}
              <br />
              <strong>Instagram:</strong>{' '}
              <a
                href="https://instagram.com/theclosetby_archana"
                target="_blank"
                rel="noreferrer"
                className="inline-gold-link"
              >
                {siteContent.instagramHandle}
              </a>
            </p>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-couture-outline"
              >
                <MessageCircle size={15} /> WhatsApp Atelier
              </a>
            )}
          </div>

          <form onSubmit={handleContactSubmit} className="couture-form-card">
            {sent && (
              <div className="form-success-banner">
                <CheckCircle2 size={18} />
                <span>Thank you. Your enquiry has been received by our boutique.</span>
              </div>
            )}
            <div className="form-row-2">
              <label>
                Name *
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label>
                Phone *
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
            </div>
            <label>
              Email *
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Message *
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your occasion date or bespoke outfit enquiry..."
              />
            </label>
            <button type="submit" className="btn-couture-primary full-width">
              Send Enquiry
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
