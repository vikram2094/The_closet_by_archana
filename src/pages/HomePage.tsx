import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { COLLECTIONS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import RunwayLookbook, { type RunwayLook } from '../components/ui/runway-lookbook';
import { type FolderSheet } from '../components/ui/frosted-folder-lookbook';
import { CoutureArchiveBook } from '../components/CoutureArchiveBook';
import { ProductCard } from '../components/ProductCard';
import { buildWhatsAppEnquiryUrl, formatINR } from '../utils/format';
import {
  useMagneticProps,
  useScrollReveal,
  useTiltProps,
} from '../hooks/useLuxuryMotion';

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

const GALLERY_SHEETS: FolderSheet[] = [
  {
    image: '/images/collection-bridal.png',
    alt: 'Dusty rose bridal lehenga',
    code: 'Look 01',
    title: 'Bridal Lehenga',
    detail: 'Dusty rose & zardozi',
  },
  {
    image: '/images/collection-sarees.png',
    alt: 'Champagne Banarasi silk saree',
    code: 'Look 02',
    title: 'Banarasi Silk',
    detail: 'Champagne handloom',
  },
  {
    image: '/images/collection-anarkali.png',
    alt: 'Sage and ivory silk Anarkali',
    code: 'Look 03',
    title: 'Kalidar Anarkali',
    detail: 'Sage & ivory silk',
  },
  {
    image: '/images/collection-blouses.png',
    alt: 'Zardozi bridal blouse',
    code: 'Look 04',
    title: 'Couture Blouse',
    detail: 'Handworked kasab',
  },
];

const MENS_SHEETS: FolderSheet[] = [
  {
    image: '/images/mens-sherwani.jpg',
    alt: 'Ivory silk sherwani with antique gold embroidery',
    code: 'Look 01',
    title: 'Ivory Silk Sherwani',
    detail: 'Antique gold zardozi',
  },
  {
    image: '/images/mens-kurta.jpg',
    alt: 'Champagne-sage silk kurta and Nehru jacket',
    code: 'Look 02',
    title: 'Champagne Nehru Set',
    detail: 'Raw silk tailoring',
  },
  {
    image: '/images/craftsmanship-zari.png',
    alt: 'Handcrafted zardozi sherwani embroidery detail',
    code: 'Look 03',
    title: 'Zardozi Achkan',
    detail: 'Heirloom handwork',
  },
  {
    image: '/images/mens-sherwani.jpg',
    alt: 'Bespoke groom bandhgala ensemble',
    code: 'Look 04',
    title: 'Royal Bandhgala',
    detail: 'Bespoke groom edit',
  },
];

const KIDS_SHEETS: FolderSheet[] = [
  {
    image: '/images/kids-festive.jpg',
    alt: 'Pastel rose and ivory festive kids lehenga and kurta',
    code: 'Look 01',
    title: 'Festive Silk Duo',
    detail: 'Dusty rose & ivory',
  },
  {
    image: '/images/collection-kidswear.png',
    alt: 'Heirloom festive kidswear silk lehenga',
    code: 'Look 02',
    title: 'Heirloom Pattu Set',
    detail: 'Soft handloom silk',
  },
  {
    image: '/images/craftsmanship-zari.png',
    alt: 'Delicate zari border on kidswear',
    code: 'Look 03',
    title: 'Zari Border Edit',
    detail: 'Gentle cotton lining',
  },
  {
    image: '/images/kids-festive.jpg',
    alt: 'Bespoke kids wedding celebration outfit',
    code: 'Look 04',
    title: 'Celebration Kurta',
    detail: 'Tailored festive wear',
  },
];

export const HomePage: React.FC = () => {
  const {
    products,
    siteContent,
    wishlist,
    toggleWishlist,
    addToCart,
    cartTotals,
    setCartDrawerOpen,
    submitEnquiry,
    subscribeNewsletter,
  } = useStore();
  const navigate = useNavigate();

  useScrollReveal('home');
  const magneticProps = useMagneticProps(5);
  const tiltProps = useTiltProps(3);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [womenBookOpen, setWomenBookOpen] = useState(false);
  const [menBookOpen, setMenBookOpen] = useState(false);
  const [kidsBookOpen, setKidsBookOpen] = useState(false);

  const bestSellers = useMemo(() => {
    const flagged = products.filter((p) => p.isBestSeller);
    return (flagged.length > 0 ? flagged : products).slice(0, 4);
  }, [products]);

  const runwayLookbookLooks: RunwayLook[] = useMemo(() => {
    const cutoutSources = [
      '/images/dresses/dress-rose.png',
      '/images/dresses/dress-blush.png',
      '/images/dresses/dress-champagne.png',
      '/images/dresses/dress-sage.png',
      '/images/dresses/dress-royal-red.png',
      '/images/dresses/dress-lavender.png',
    ];
    return cutoutSources.map((src, idx) => {
      const p1 = products[idx % Math.max(1, products.length)];
      const p2 = products[(idx + 1) % Math.max(1, products.length)];
      const toRunwayProduct = (
        p: (typeof products)[number],
        crop: { top: number; bottom: number }
      ) => ({
        id: p.id,
        name: p.name,
        price: formatINR(p.discountPrice ?? p.price),
        crop,
        sizes: p.sizes,
        isWishlisted: wishlist.includes(p.id),
        onToggleWishlist: () => toggleWishlist(p.id),
        onOpenProduct: () => navigate(`/product/${p.id}`),
        onAddToBag: (size?: string) => {
          addToCart({
            productId: p.id,
            size: size || p.sizes[0] || 'Custom',
            color: p.colors[0] || 'Signature',
            quantity: 1,
          });
        },
      });
      return {
        src,
        alt: p1 ? `${p1.name} — ${p1.collection}` : `Couture Look ${idx + 1}`,
        products: p1
          ? [
              toRunwayProduct(p1, { top: 0.05, bottom: 0.56 }),
              ...(p2 ? [toRunwayProduct(p2, { top: 0.44, bottom: 0.98 })] : []),
            ]
          : [],
      };
    });
  }, [products, wishlist, toggleWishlist, addToCart, navigate]);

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
      {/* 2. Hero Section: Scroll-Driven Runway Fashion Lookbook Carousel */}
      <section aria-label="Runway Fashion Lookbook Carousel">
        <RunwayLookbook
          looks={runwayLookbookLooks}
          height="calc(100svh - 58px)"
          stickyTop="58px"
          showHeader={false}
          topOffset="0px"
          scrollPerLook={0.75}
          brand="THE CLOSET BY ARCHANA"
          tabs={['Runway', 'Bridal Studio', 'Atelier']}
          nav={COLLECTIONS.map((c) => c.name)}
          activeNav={0}
          title="THE CLOSET BY ARCHANA"
          blurb="Discover timeless bridal elegance, exquisite hand-embroidered lehengas, and bespoke blouse designs, thoughtfully crafted to make every occasion unforgettable."
          ctaLabel="Shop the look"
          cartCount={cartTotals.itemCount}
          loop={false}
          fontSrc={null}
          onShopLook={(idx) => {
            const matched = products[idx % Math.max(1, products.length)];
            navigate(matched ? `/product/${matched.id}` : '/shop');
          }}
          onNavigate={(target) => {
            if (target.kind === 'cart') setCartDrawerOpen(true);
            else if (target.kind === 'wishlist') navigate('/account?tab=wishlist');
            else if (target.kind === 'login') navigate('/account');
            else if (target.kind === 'search') navigate('/shop');
            else if (target.kind === 'nav' && typeof target.index === 'number') {
              const col = COLLECTIONS[target.index];
              navigate(col ? `/collection/${col.slug}` : '/shop');
            } else if (target.kind === 'tab') {
              if (target.index === 1) navigate('/bridal-studio');
              else if (target.index === 2) navigate('/about');
            }
          }}
        />
      </section>

      {/* 3. Shop by Category — Arched Portrait Cards Strip */}
      <section
        id="shop-by-category"
        className="section-block section-ivory category-arch-section"
        aria-labelledby="category-heading"
      >
        <div className="lotus-seam-emblem" aria-hidden="true">
          <svg viewBox="0 0 64 40" fill="none">
            <path
              d="M32 6 C26 16, 26 26, 32 32 C38 26, 38 16, 32 6Z"
              stroke="#b89559"
              strokeWidth="1.4"
            />
            <path
              d="M32 32 C22 28, 16 18, 18 11 C24 14, 29 22, 32 32Z"
              stroke="#b89559"
              strokeWidth="1.3"
            />
            <path
              d="M32 32 C42 28, 48 18, 46 11 C40 14, 35 22, 32 32Z"
              stroke="#b89559"
              strokeWidth="1.3"
            />
            <path
              d="M32 32 C19 32, 10 26, 8 19 C15 20, 24 25, 32 32Z"
              stroke="#b89559"
              strokeWidth="1.2"
            />
            <path
              d="M32 32 C45 32, 54 26, 56 19 C49 20, 40 25, 32 32Z"
              stroke="#b89559"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        <div className="section-header category-arch-header" data-reveal="">
          <h2 id="category-heading" className="section-title">
            Shop by Category
          </h2>
        </div>

        <div className="category-arch-grid">
          {COLLECTIONS.map((col, idx) => (
            <Link
              key={col.slug}
              to={`/collection/${col.slug}`}
              className="category-arch-card tilt-card"
              data-reveal=""
              style={{ '--reveal-delay': `${idx * 55}ms` } as React.CSSProperties}
              {...tiltProps}
            >
              <div className="category-arch-media">
                <img src={col.image} alt={col.name} loading="lazy" />
              </div>
              <div className="category-arch-label">
                <span>{col.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Featured Collections */}
      <section
        id="featured-collections"
        className="section-block section-ivory gradient-mesh-ivory"
        aria-labelledby="featured-heading"
      >
        <div className="section-header" data-reveal="">
          <span className="eyebrow-label">Curated Edits</span>
          <h2 id="featured-heading" className="section-title">
            Featured Collections
          </h2>
        </div>

        <div className="featured-4-grid featured-bento-grid">
          {FEATURED_COLLECTIONS.map((card, idx) => (
            <Link
              key={card.title}
              to={card.to}
              className={`collection-card featured-bento-tile-${idx + 1} tilt-card`}
              data-reveal=""
              style={{ '--reveal-delay': `${idx * 75}ms` } as React.CSSProperties}
              {...tiltProps}
            >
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
      <section id="about" className="section-block section-ivory gradient-mesh-ivory">
        <div className="bridal-spotlight" style={{ padding: 0 }}>
          <div className="bridal-spotlight-media" data-parallax="14" data-reveal="">
            <img
              src="/images/craftsmanship-zari.png"
              alt="The Closet by Archana craftsmanship"
              loading="lazy"
            />
            <div className="spotlight-glass-badge glass-surface">
              <span>Handcrafted Zardozi · Hyderabad Atelier</span>
            </div>
          </div>
          <div className="bridal-spotlight-copy" data-reveal="">
            <span className="eyebrow-label">Brand Craftsmanship Story</span>
            <h2 className="section-title">A Story Woven with Elegance</h2>
            <p className="editorial-copy">
              Rooted in Hyderabad&apos;s rich textile heritage, The Closet by Archana brings
              together heirloom handloom silks, delicate lotus-inspired zardozi artistry, and
              contemporary bridal tailoring. Every ensemble is thoughtfully crafted to honour
              your celebration with timeless grace.
            </p>
            <div className="hero-cta-row">
              <Link to="/about" className="btn-couture-outline magnetic-btn" {...magneticProps}>
                Read Our Story
              </Link>
              <Link
                to="/bridal-studio"
                className="btn-couture-primary magnetic-btn"
                {...magneticProps}
              >
                Bespoke Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-block">
        <div className="section-header" data-reveal="">
          <span className="eyebrow-label">Bespoke Atelier</span>
          <h2 className="section-title">Our Services</h2>
        </div>

        <div className="services-4-grid">
          {SERVICES.map((srv, idx) => (
            <div
              key={srv.title}
              className="service-card neu-surface tilt-card"
              data-reveal=""
              style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
              {...tiltProps}
            >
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
      <section
        className="section-block section-ivory gradient-mesh-ivory"
        aria-labelledby="testimonials-heading"
      >
        <div className="section-header" data-reveal="">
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

        <div className="testimonials-note-card glass-surface" data-reveal="">
          <p className="editorial-copy" style={{ margin: 0 }}>
            Share your fitting experience or bridal photographs with{' '}
            <strong>{siteContent.instagramHandle}</strong> to be featured in our upcoming
            Bridal Journal.
          </p>
          <Link to="/bridal-studio" className="btn-couture-outline magnetic-btn" {...magneticProps}>
            Book Your Bridal Fitting
          </Link>
        </div>
      </section>

      {/* 10. Instagram Gallery — Three Vertical Editorial Lookbook Collections */}
      <section id="gallery" className="section-block lookbook-archive-section">
        <div className="section-header">
          <span className="eyebrow-label">Lookbook · {siteContent.instagramHandle}</span>
          <h2 className="section-title">Instagram Gallery</h2>
        </div>

        {/* FILE 01 – WOMEN'S COLLECTION (Image Left | Text Right) */}
        <div className="lookbook-editorial-row">
          <div className="lookbook-editorial-media">
            <CoutureArchiveBook
              coverImage="/images/dresses/dress-blush.png"
              coverAlt="Women's Bridal Couture Lookbook"
              archiveLabelTop="LOOKBOOK"
              archiveLabelBottom="ARCHIVE"
              discoverCaption="Discover Our Collections"
              sheets={GALLERY_SHEETS}
              open={womenBookOpen}
              onOpenChange={setWomenBookOpen}
              openLabel="Open Women's Lookbook"
              closeLabel="Close Women's Lookbook"
            />
          </div>
          <div className="lookbook-editorial-copy">
            <span className="lookbook-index-pill">
              <strong>01</strong> WOMEN&apos;S COLLECTION
            </span>
            <h3 className="lookbook-editorial-heading">
              Timeless Elegance, Beautifully Curated.
            </h3>
            <p className="editorial-copy">
              Discover exquisite bridal lehengas, elegant sarees and bespoke blouse designs
              for every special occasion.
            </p>
            <div className="lookbook-editorial-actions">
              <button
                type="button"
                className="btn-couture-primary magnetic-btn"
                onClick={() => setWomenBookOpen((prev) => !prev)}
                {...magneticProps}
              >
                {womenBookOpen ? "Close Women's Lookbook" : "Explore Women's Collection"}{' '}
                <ArrowRight size={15} />
              </button>
              <Link to="/collection/bridal" className="btn-couture-outline">
                Shop Women&apos;s
              </Link>
            </div>
          </div>
        </div>

        <hr className="lookbook-row-divider" />

        {/* FILE 02 – MEN'S COLLECTION (Text Left | Image Right) */}
        <div className="lookbook-editorial-row is-reversed">
          <div className="lookbook-editorial-copy">
            <span className="lookbook-index-pill">
              <strong>02</strong> MEN&apos;S COLLECTION
            </span>
            <h3 className="lookbook-editorial-heading">
              Redefining Traditional Elegance.
            </h3>
            <p className="editorial-copy">
              Explore sophisticated sherwanis, refined kurtas and timeless occasion wear
              crafted for unforgettable celebrations.
            </p>
            <div className="lookbook-editorial-actions">
              <button
                type="button"
                className="btn-couture-primary magnetic-btn"
                onClick={() => setMenBookOpen((prev) => !prev)}
                {...magneticProps}
              >
                {menBookOpen ? "Close Men's Lookbook" : "Explore Men's Collection"}{' '}
                <ArrowRight size={15} />
              </button>
              <Link to="/bridal-studio" className="btn-couture-outline">
                Book Men&apos;s Styling
              </Link>
            </div>
          </div>
          <div className="lookbook-editorial-media">
            <CoutureArchiveBook
              coverImage="/images/mens-sherwani.jpg"
              coverAlt="Men's Sherwani & Ethnic Collection"
              archiveLabelTop="MEN'S"
              archiveLabelBottom="COLLECTION"
              discoverCaption="Redefining Traditional Elegance"
              sheets={MENS_SHEETS}
              open={menBookOpen}
              onOpenChange={setMenBookOpen}
              openLabel="Open Men's Lookbook"
              closeLabel="Close Men's Lookbook"
            />
          </div>
        </div>

        <hr className="lookbook-row-divider" />

        {/* FILE 03 – KIDS' COLLECTION (Image Left | Text Right) */}
        <div className="lookbook-editorial-row">
          <div className="lookbook-editorial-media">
            <CoutureArchiveBook
              coverImage="/images/kids-festive.jpg"
              coverAlt="Kids' Festive Ethnic Collection"
              archiveLabelTop="KIDS'"
              archiveLabelBottom="COLLECTION"
              discoverCaption="Little Moments, Beautifully Dressed"
              sheets={KIDS_SHEETS}
              open={kidsBookOpen}
              onOpenChange={setKidsBookOpen}
              openLabel="Open Kids' Lookbook"
              closeLabel="Close Kids' Lookbook"
            />
          </div>
          <div className="lookbook-editorial-copy">
            <span className="lookbook-index-pill">
              <strong>03</strong> KIDS&apos; COLLECTION
            </span>
            <h3 className="lookbook-editorial-heading">
              Little Moments, Beautifully Dressed.
            </h3>
            <p className="editorial-copy">
              Discover charming festive outfits and adorable ethnic styles designed for your
              little ones.
            </p>
            <div className="lookbook-editorial-actions">
              <button
                type="button"
                className="btn-couture-primary magnetic-btn"
                onClick={() => setKidsBookOpen((prev) => !prev)}
                {...magneticProps}
              >
                {kidsBookOpen ? "Close Kids' Lookbook" : "Explore Kids' Collection"}{' '}
                <ArrowRight size={15} />
              </button>
              <Link to="/collection/kidswear" className="btn-couture-outline">
                Shop Kidswear
              </Link>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
          <a
            href="https://instagram.com/theclosetby_archana"
            target="_blank"
            rel="noreferrer"
            className="btn-couture-outline magnetic-btn"
            {...magneticProps}
          >
            Follow {siteContent.instagramHandle} <ArrowRight size={15} />
          </a>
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
