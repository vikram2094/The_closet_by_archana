import React, { useMemo, useState } from 'react';
import { Lock, Plus, Trash2 } from 'lucide-react';
import { COLLECTIONS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CollectionSlug, OrderStatus, Product } from '../types/store';
import { formatINR } from '../utils/format';

export const AdminDashboardPage: React.FC = () => {
  const {
    user,
    loginAdmin,
    logout,
    products,
    orders,
    enquiries,
    registeredCustomers,
    newsletterSubscribers,
    runwayLooks,
    siteContent,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    updateSiteContent,
    updateRunwayLook,
  } = useStore();

  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<
    'overview' | 'products' | 'orders' | 'customers' | 'runway' | 'content'
  >('overview');

  // New Product Form
  const [newName, setNewName] = useState('');
  const [newCollection, setNewCollection] = useState<CollectionSlug>('bridal');
  const [newPrice, setNewPrice] = useState(45000);
  const [newStock, setNewStock] = useState(3);
  const [newSizes, setNewSizes] = useState('S, M, L, Custom');
  const [newColors, setNewColors] = useState('Champagne Ivory, Dusty Rose');
  const [newFabric, setNewFabric] = useState('Pure Raw Silk');
  const [newEmbroidery, setNewEmbroidery] = useState('Hand Zardozi');
  const [newImages, setNewImages] = useState<string[]>(['/images/collection-bridal.png']);

  const [orderSearch, setOrderSearch] = useState('');
  const [contentDraft, setContentDraft] = useState(siteContent);

  const revenueTotal = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0),
    [orders]
  );

  const filteredOrders = useMemo(() => {
    if (!orderSearch.trim()) return orders;
    const q = orderSearch.toLowerCase();
    return orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.email.toLowerCase().includes(q)
    );
  }, [orders, orderSearch]);

  if (user?.role !== 'admin') {
    return (
      <div className="page-container">
        <div className="auth-card-wrap">
          <div className="page-hero-banner">
            <Lock size={28} className="confirm-icon" />
            <h1 className="page-title">Studio Admin Access</h1>
            <p className="editorial-copy">
              Protected atelier management portal. Enter your studio passcode to manage
              products, orders, and storefront content.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setAuthError(null);
              const res = loginAdmin(passcode);
              if (!res.ok) setAuthError(res.error || 'Access denied');
            }}
            className="couture-form-card"
          >
            {authError && <p className="form-error">{authError}</p>}
            <label>
              Admin Passcode *
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter studio passcode"
              />
            </label>
            <button type="submit" className="btn-couture-primary full-width">
              Unlock Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      name: newName,
      collection: newCollection,
      price: Number(newPrice),
      sizes: newSizes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      colors: newColors
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      fabric: newFabric,
      embroidery: newEmbroidery,
      description: `${newName} crafted in ${newFabric} with ${newEmbroidery}.`,
      images: newImages.length > 0 ? newImages : ['/images/collection-bridal.png'],
      inStock: newStock > 0,
      stockCount: Number(newStock),
      isNewArrival: true,
      customTailoring: true,
      isSample: false,
    });
    setNewName('');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setNewImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleQuickPriceBump = (prod: Product, newVal: number) => {
    updateProduct({ ...prod, price: Math.max(0, newVal) });
  };

  return (
    <div className="page-container">
      <div className="section-header-row">
        <div>
          <span className="eyebrow-label">Protected Atelier Portal</span>
          <h1 className="page-title">Studio Admin Dashboard</h1>
        </div>
        <button type="button" className="btn-couture-outline" onClick={logout}>
          Lock Admin Session
        </button>
      </div>

      <div className="account-tabs">
        {(['overview', 'products', 'orders', 'customers', 'runway', 'content'] as const).map((t) => (
          <button
            key={t}
            type="button"
            className={`tab-pill ${activeTab === t ? 'is-active' : ''}`}
            onClick={() => setActiveTab(t)}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="admin-kpi-grid">
            <div className="admin-kpi-card">
              <span>Total Orders</span>
              <strong>{orders.length}</strong>
            </div>
            <div className="admin-kpi-card">
              <span>Revenue Summary</span>
              <strong>{formatINR(revenueTotal)}</strong>
            </div>
            <div className="admin-kpi-card">
              <span>Catalog Products</span>
              <strong>{products.length}</strong>
            </div>
            <div className="admin-kpi-card">
              <span>Bridal Enquiries</span>
              <strong>{enquiries.length}</strong>
            </div>
          </div>

          <div className="couture-form-card">
            <h3>Recent Bridal Consultations</h3>
            {enquiries.length === 0 ? (
              <p className="muted-copy">No consultation requests yet.</p>
            ) : (
              enquiries.slice(0, 5).map((enq) => (
                <div key={enq.id} className="saved-address-item">
                  <strong>{enq.name}</strong> ({enq.phone}) — {enq.outfitType} ·{' '}
                  {enq.preferredDate || 'Flexible Date'}
                  <br />
                  <small>{enq.notes}</small>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {activeTab === 'products' && (
        <div className="admin-two-col">
          <form onSubmit={handleAddProduct} className="couture-form-card">
            <h3>Add Couture Product</h3>
            <label>
              Product Name *
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </label>
            <div className="form-row-2">
              <label>
                Collection
                <select
                  value={newCollection}
                  onChange={(e) => setNewCollection(e.target.value as CollectionSlug)}
                >
                  {COLLECTIONS.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Price (INR) *
                <input
                  type="number"
                  required
                  min={1000}
                  value={newPrice}
                  onChange={(e) => setNewPrice(Number(e.target.value))}
                />
              </label>
            </div>
            <div className="form-row-2">
              <label>
                Stock Quantity
                <input
                  type="number"
                  min={0}
                  value={newStock}
                  onChange={(e) => setNewStock(Number(e.target.value))}
                />
              </label>
              <label>
                Sizes (comma separated)
                <input
                  type="text"
                  value={newSizes}
                  onChange={(e) => setNewSizes(e.target.value)}
                />
              </label>
            </div>
            <label>
              Colours (comma separated)
              <input
                type="text"
                value={newColors}
                onChange={(e) => setNewColors(e.target.value)}
              />
            </label>
            <label>
              Fabric
              <input
                type="text"
                value={newFabric}
                onChange={(e) => setNewFabric(e.target.value)}
              />
            </label>
            <label>
              Embroidery
              <input
                type="text"
                value={newEmbroidery}
                onChange={(e) => setNewEmbroidery(e.target.value)}
              />
            </label>
            <label>
              Upload Multiple Product Photographs ({newImages.length} selected)
              <input type="file" accept="image/*" multiple onChange={handleImageUpload} />
            </label>
            <button type="submit" className="btn-couture-primary">
              <Plus size={15} /> Add Product
            </button>
          </form>

          <div className="couture-form-card">
            <h3>Manage Products ({products.length})</h3>
            <div className="admin-list">
              {products.map((p) => (
                <div key={p.id} className="admin-product-row">
                  <img src={p.images[0]} alt={p.name} />
                  <div className="admin-product-meta">
                    <strong>{p.name}</strong>
                    <small>
                      {p.collection} · Stock: {p.stockCount}
                    </small>
                    <div className="admin-inline-edit">
                      <span>₹</span>
                      <input
                        type="number"
                        value={p.price}
                        onChange={(e) => handleQuickPriceBump(p, Number(e.target.value))}
                        aria-label={`Price for ${p.name}`}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => deleteProduct(p.id)}
                    aria-label={`Delete ${p.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="couture-form-card">
          <div className="section-header-row">
            <h3>Order Management</h3>
            <input
              type="search"
              value={orderSearch}
              onChange={(e) => setOrderSearch(e.target.value)}
              placeholder="Search order ID or customer..."
              className="filter-input"
            />
          </div>

          {filteredOrders.length === 0 ? (
            <p className="muted-copy">No matching orders.</p>
          ) : (
            filteredOrders.map((o) => (
              <div key={o.id} className="order-history-card">
                <div className="order-history-head">
                  <div>
                    <strong>{o.id}</strong> — {o.customerName} ({o.phone})
                    <div className="muted-copy">
                      {o.address}, {o.city}, {o.state} {o.pincode} · {formatINR(o.total)}
                    </div>
                  </div>
                  <select
                    value={o.status}
                    onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                    className="filter-select"
                    aria-label={`Status for order ${o.id}`}
                  >
                    {(
                      [
                        'Placed',
                        'Confirmed',
                        'In Tailoring',
                        'Shipped',
                        'Delivered',
                        'Cancelled',
                      ] as OrderStatus[]
                    ).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'customers' && (
        <div className="admin-two-col">
          <div className="couture-form-card">
            <h3>Registered Customers ({registeredCustomers.length})</h3>
            {registeredCustomers.length === 0 ? (
              <p className="muted-copy">No registered customers yet.</p>
            ) : (
              registeredCustomers.map((c) => (
                <div key={c.id} className="saved-address-item">
                  <strong>{c.name}</strong> · {c.email}
                  <br />
                  <small>Phone: {c.phone || 'Not provided'} · Addresses: {c.addresses.length}</small>
                </div>
              ))
            )}
          </div>

          <div className="couture-form-card">
            <h3>Newsletter Subscribers ({newsletterSubscribers.length})</h3>
            {newsletterSubscribers.length === 0 ? (
              <p className="muted-copy">No newsletter subscribers yet.</p>
            ) : (
              newsletterSubscribers.map((em) => (
                <div key={em} className="saved-address-item">
                  {em}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'runway' && (
        <div className="couture-form-card">
          <h3>Manage Runway Slideshow Looks &amp; Bundle Offers</h3>
          {runwayLooks.map((look) => (
            <div key={look.number} className="order-history-card">
              <div className="form-row-3">
                <label>
                  Look {look.number} Title
                  <input
                    type="text"
                    value={look.collectionName}
                    onChange={(e) =>
                      updateRunwayLook({ ...look, collectionName: e.target.value })
                    }
                  />
                </label>
                <label>
                  Subtitle
                  <input
                    type="text"
                    value={look.subtitle}
                    onChange={(e) =>
                      updateRunwayLook({ ...look, subtitle: e.target.value })
                    }
                  />
                </label>
                <label>
                  Bundle Discount (%)
                  <input
                    type="number"
                    min={0}
                    max={40}
                    value={look.bundleDiscountPercent}
                    onChange={(e) =>
                      updateRunwayLook({
                        ...look,
                        bundleDiscountPercent: Number(e.target.value),
                      })
                    }
                  />
                </label>
              </div>
              <small className="muted-copy">
                Hotspots ({look.hotspots.length}):{' '}
                {look.hotspots.map((h) => `${h.label} → ${h.productId}`).join(' · ')}
              </small>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'content' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateSiteContent(contentDraft);
          }}
          className="couture-form-card"
        >
          <h3>Website Content &amp; Store Settings</h3>
          <label>
            Hero Heading
            <input
              type="text"
              value={contentDraft.heroHeading}
              onChange={(e) =>
                setContentDraft({ ...contentDraft, heroHeading: e.target.value })
              }
            />
          </label>
          <label>
            Hero Subheading
            <input
              type="text"
              value={contentDraft.heroSubheading}
              onChange={(e) =>
                setContentDraft({ ...contentDraft, heroSubheading: e.target.value })
              }
            />
          </label>
          <label>
            Bridal Studio Headline
            <input
              type="text"
              value={contentDraft.bridalHeadline}
              onChange={(e) =>
                setContentDraft({ ...contentDraft, bridalHeadline: e.target.value })
              }
            />
          </label>
          <div className="form-row-2">
            <label>
              WhatsApp Number (with country code, e.g. 9198...)
              <input
                type="text"
                value={contentDraft.whatsappNumber}
                onChange={(e) =>
                  setContentDraft({ ...contentDraft, whatsappNumber: e.target.value })
                }
              />
            </label>
            <label>
              Studio Location
              <input
                type="text"
                value={contentDraft.studioLocation}
                onChange={(e) =>
                  setContentDraft({ ...contentDraft, studioLocation: e.target.value })
                }
              />
            </label>
          </div>
          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={contentDraft.codEnabled}
              onChange={(e) =>
                setContentDraft({ ...contentDraft, codEnabled: e.target.checked })
              }
            />
            Enable Cash on Delivery at Checkout
          </label>
          <button type="submit" className="btn-couture-primary">
            Save Website Content
          </button>
        </form>
      )}
    </div>
  );
};

