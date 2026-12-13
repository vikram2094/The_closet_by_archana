export type CollectionSlug =
  | 'sarees'
  | 'lehengas'
  | 'anarkalis'
  | 'blouses'
  | 'kidswear'
  | 'bridal';

export interface CollectionInfo {
  slug: CollectionSlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  collection: CollectionSlug;
  price: number;
  discountPrice?: number;
  sizes: string[];
  colors: string[];
  fabric: string;
  embroidery: string;
  description: string;
  images: string[];
  inStock: boolean;
  stockCount: number;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  customTailoring?: boolean;
  isSample?: boolean;
}

export interface LookHotspot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  productId: string;
}

export interface RunwayLook {
  number: string;
  shortLabel: string;
  collectionName: string;
  subtitle: string;
  angles: { src: string; caption: string }[];
  hotspots: LookHotspot[];
  productIds: string[];
  bundleDiscountPercent: number;
}

export interface CartItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
  customNotes?: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  addresses: Address[];
}

export type OrderStatus =
  | 'Placed'
  | 'Confirmed'
  | 'In Tailoring'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'UPI' | 'Card' | 'NetBanking' | 'COD';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  image: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerId?: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Pending' | 'Test Mode Authorized' | 'Paid';
  status: OrderStatus;
  trackingNote?: string;
  createdAt: string;
}

export interface BridalEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  preferredDate: string;
  outfitType: string;
  notes: string;
  createdAt: string;
}

export interface SiteContent {
  heroHeading: string;
  heroSubheading: string;
  bridalHeadline: string;
  announcementText: string;
  codEnabled: boolean;
  whatsappNumber: string;
  instagramHandle: string;
  studioLocation: string;
  studioHours: string;
}

