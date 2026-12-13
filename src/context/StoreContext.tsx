import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  BridalEnquiry,
  CartItem,
  CustomerUser,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  RunwayLook,
  SiteContent,
} from '../types/store';
import {
  INITIAL_RUNWAY_LOOKS,
  INITIAL_SAMPLE_PRODUCTS,
  INITIAL_SITE_CONTENT,
} from '../data/catalog';

const STORAGE_KEYS = {
  products: 'tcba_products_v1',
  cart: 'tcba_cart_v1',
  wishlist: 'tcba_wishlist_v1',
  user: 'tcba_user_v1',
  usersDb: 'tcba_users_db_v1',
  orders: 'tcba_orders_v1',
  enquiries: 'tcba_enquiries_v1',
  content: 'tcba_site_content_v1',
  runway: 'tcba_runway_v1',
  newsletter: 'tcba_newsletter_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

interface StoredAccount extends CustomerUser {
  passwordHash: string;
}

interface StoreContextValue {
  products: Product[];
  siteContent: SiteContent;
  runwayLooks: RunwayLook[];
  newsletterSubscribers: string[];
  registeredCustomers: CustomerUser[];
  cart: CartItem[];
  wishlist: string[];
  user: CustomerUser | null;
  orders: Order[];
  enquiries: BridalEnquiry[];
  quickViewProduct: Product | null;
  cartDrawerOpen: boolean;
  toastMessage: string | null;
  setQuickViewProduct: (p: Product | null) => void;
  setCartDrawerOpen: (open: boolean) => void;
  showToast: (msg: string) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateCartQuantity: (productId: string, size: string, color: string, qty: number) => void;
  clearCart: () => void;
  cartTotals: { subtotal: number; discount: number; total: number; itemCount: number };
  toggleWishlist: (productId: string) => void;
  registerCustomer: (name: string, email: string, phone: string, password: string) => { ok: boolean; error?: string };
  loginCustomer: (email: string, password: string) => { ok: boolean; error?: string };
  loginAdmin: (passcode: string) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (updates: Partial<CustomerUser>) => void;
  placeOrder: (input: {
    customerName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    paymentMethod: PaymentMethod;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus, trackingNote?: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateSiteContent: (content: SiteContent) => void;
  updateRunwayLook: (look: RunwayLook) => void;
  subscribeNewsletter: (email: string) => void;
  submitEnquiry: (enquiry: Omit<BridalEnquiry, 'id' | 'createdAt'>) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage(STORAGE_KEYS.products, INITIAL_SAMPLE_PRODUCTS)
  );
  const [siteContent, setSiteContent] = useState<SiteContent>(() =>
    readStorage(STORAGE_KEYS.content, INITIAL_SITE_CONTENT)
  );
  const [runwayLooks, setRunwayLooks] = useState<RunwayLook[]>(() =>
    readStorage(STORAGE_KEYS.runway, INITIAL_RUNWAY_LOOKS)
  );
  const [newsletterSubscribers, setNewsletterSubscribers] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.newsletter, [])
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, [])
  );
  const [user, setUser] = useState<CustomerUser | null>(() =>
    readStorage(STORAGE_KEYS.user, null)
  );
  const [orders, setOrders] = useState<Order[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [enquiries, setEnquiries] = useState<BridalEnquiry[]>(() =>
    readStorage(STORAGE_KEYS.enquiries, [])
  );

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => writeStorage(STORAGE_KEYS.products, products), [products]);
  useEffect(() => writeStorage(STORAGE_KEYS.content, siteContent), [siteContent]);
  useEffect(() => writeStorage(STORAGE_KEYS.runway, runwayLooks), [runwayLooks]);
  useEffect(() => writeStorage(STORAGE_KEYS.newsletter, newsletterSubscribers), [newsletterSubscribers]);
  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeStorage(STORAGE_KEYS.user, user), [user]);
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.enquiries, enquiries), [enquiries]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (item: CartItem) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (i) =>
            i.productId === item.productId && i.size === item.size && i.color === item.color
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + item.quantity,
            customNotes: item.customNotes || updated[idx].customNotes,
          };
          return updated;
        }
        return [...prev, item];
      });
      showToast('Added to your couture bag');
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.size === size && i.color === color)
      )
    );
  }, []);

  const updateCartQuantity = useCallback(
    (productId: string, size: string, color: string, qty: number) => {
      if (qty <= 0) {
        removeFromCart(productId, size, color);
        return;
      }
      setCart((prev) =>
        prev.map((i) =>
          i.productId === productId && i.size === size && i.color === color
            ? { ...i, quantity: qty }
            : i
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotals = useMemo(() => {
    let subtotal = 0;
    let total = 0;
    let itemCount = 0;
    for (const item of cart) {
      const prod = products.find((p) => p.id === item.productId);
      if (!prod) continue;
      const unitOriginal = prod.price;
      const unitSale = prod.discountPrice ?? prod.price;
      subtotal += unitOriginal * item.quantity;
      total += unitSale * item.quantity;
      itemCount += item.quantity;
    }
    return {
      subtotal,
      discount: Math.max(0, subtotal - total),
      total,
      itemCount,
    };
  }, [cart, products]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Removed from wishlist' : 'Saved to your wishlist');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const registerCustomer = useCallback(
    (name: string, email: string, phone: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      if (!name.trim() || !normalized || password.length < 6) {
        return { ok: false, error: 'Please provide a valid name, email, and 6+ character password.' };
      }
      const db = readStorage<StoredAccount[]>(STORAGE_KEYS.usersDb, []);
      if (db.some((u) => u.email === normalized)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const newAcc: StoredAccount = {
        id: `cust-${Date.now()}`,
        name: name.trim(),
        email: normalized,
        phone: phone.trim(),
        role: 'customer',
        addresses: [],
        passwordHash: btoa(password),
      };
      writeStorage(STORAGE_KEYS.usersDb, [...db, newAcc]);
      const { passwordHash: _, ...publicUser } = newAcc;
      setUser(publicUser);
      showToast(`Welcome, ${publicUser.name}`);
      return { ok: true };
    },
    [showToast]
  );

  const loginCustomer = useCallback(
    (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      const db = readStorage<StoredAccount[]>(STORAGE_KEYS.usersDb, []);
      const found = db.find(
        (u) => u.email === normalized && u.passwordHash === btoa(password)
      );
      if (!found) {
        return { ok: false, error: 'Invalid email or password.' };
      }
      const { passwordHash: _, ...publicUser } = found;
      setUser(publicUser);
      showToast(`Welcome back, ${publicUser.name}`);
      return { ok: true };
    },
    [showToast]
  );

  const loginAdmin = useCallback(
    (passcode: string) => {
      const expected = import.meta.env.VITE_ADMIN_PASSCODE || 'ARCHANA-ATELIER';
      if (passcode.trim() !== expected) {
        return { ok: false, error: 'Invalid studio admin passcode.' };
      }
      const adminUser: CustomerUser = {
        id: 'admin-atelier',
        name: 'Archana Studio Admin',
        email: 'atelier@theclosetbyarchana.local',
        phone: '',
        role: 'admin',
        addresses: [],
      };
      setUser(adminUser);
      showToast('Admin studio session unlocked');
      return { ok: true };
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out');
  }, [showToast]);

  const updateProfile = useCallback((updates: Partial<CustomerUser>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  }, []);

  const placeOrder = useCallback(
    (input: {
      customerName: string;
      phone: string;
      email: string;
      address: string;
      city: string;
      state: string;
      pincode: string;
      paymentMethod: PaymentMethod;
    }) => {
      const items = cart
        .map((c) => {
          const p = products.find((prod) => prod.id === c.productId);
          if (!p) return null;
          return {
            productId: p.id,
            name: p.name,
            image: p.images[0] || '/images/collection-bridal.png',
            size: c.size,
            color: c.color,
            quantity: c.quantity,
            unitPrice: p.discountPrice ?? p.price,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const newOrder: Order = {
        id: `TCBA-${Math.floor(100000 + Math.random() * 900000)}`,
        customerId: user?.id,
        ...input,
        items,
        subtotal: cartTotals.subtotal,
        discount: cartTotals.discount,
        total: cartTotals.total,
        paymentStatus:
          input.paymentMethod === 'COD' ? 'Pending' : 'Test Mode Authorized',
        status: 'Placed',
        trackingNote: 'Order received by Hyderabad Couture Atelier.',
        createdAt: new Date().toISOString(),
      };

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return newOrder;
    },
    [cart, cartTotals, clearCart, products, user?.id]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus, trackingNote?: string) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? { ...o, status, trackingNote: trackingNote ?? o.trackingNote }
            : o
        )
      );
      showToast(`Order ${orderId} updated to ${status}`);
    },
    [showToast]
  );

  const addProduct = useCallback(
    (product: Omit<Product, 'id'>) => {
      const created: Product = {
        ...product,
        id: `prod-${Date.now()}`,
      };
      setProducts((prev) => [created, ...prev]);
      showToast('Product added to catalog');
      return created;
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
      showToast('Product updated');
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      showToast('Product removed');
    },
    [showToast]
  );

  const updateSiteContent = useCallback(
    (content: SiteContent) => {
      setSiteContent(content);
      showToast('Website content updated');
    },
    [showToast]
  );

  const updateRunwayLook = useCallback(
    (look: RunwayLook) => {
      setRunwayLooks((prev) =>
        prev.map((l) => (l.number === look.number ? look : l))
      );
      showToast(`Runway Look ${look.number} updated`);
    },
    [showToast]
  );

  const subscribeNewsletter = useCallback(
    (email: string) => {
      const normalized = email.trim().toLowerCase();
      if (!normalized) return;
      setNewsletterSubscribers((prev) =>
        prev.includes(normalized) ? prev : [normalized, ...prev]
      );
      showToast('Subscribed to The Closet by Archana Atelier updates');
    },
    [showToast]
  );

  const registeredCustomers = useMemo<CustomerUser[]>(() => {
    const db = readStorage<StoredAccount[]>(STORAGE_KEYS.usersDb, []);
    return db.map(({ passwordHash: _, ...rest }) => rest);
  }, [user]);

  const submitEnquiry = useCallback(
    (enquiry: Omit<BridalEnquiry, 'id' | 'createdAt'>) => {
      const entry: BridalEnquiry = {
        ...enquiry,
        id: `enq-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setEnquiries((prev) => [entry, ...prev]);
      showToast('Consultation request received. Our atelier will reach out shortly.');
    },
    [showToast]
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        siteContent,
        runwayLooks,
        newsletterSubscribers,
        registeredCustomers,
        cart,
        wishlist,
        user,
        orders,
        enquiries,
        quickViewProduct,
        cartDrawerOpen,
        toastMessage,
        setQuickViewProduct,
        setCartDrawerOpen,
        showToast,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotals,
        toggleWishlist,
        registerCustomer,
        loginCustomer,
        loginAdmin,
        logout,
        updateProfile,
        placeOrder,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        updateSiteContent,
        updateRunwayLook,
        subscribeNewsletter,
        submitEnquiry,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

