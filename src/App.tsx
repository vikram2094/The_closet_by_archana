import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CoutureIntro } from './components/CoutureIntro';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { CoutureLanyardModal } from './components/CoutureLanyardModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BridalStudioPage } from './pages/BridalStudioPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function StorefrontShell({
  homeReady,
  onReplayIntro,
}: {
  homeReady: boolean;
  onReplayIntro: () => void;
}) {
  const { toastMessage } = useStore();
  const { pathname } = useLocation();

  return (
    <div className={`storefront-shell ${homeReady ? 'is-ready' : ''}`}>
      <ScrollToTop />
      <Navbar onReplayIntro={onReplayIntro} />
      <main className="storefront-main">
        <div key={pathname} className="page-transition-stage">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/collection/:slug" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/bridal-studio" element={<BridalStudioPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/policy/:type" element={<PolicyPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <CoutureLanyardModal active={homeReady} />
      {toastMessage && (
        <div className="couture-toast" role="status">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [homeReady, setHomeReady] = useState<boolean>(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setHomeReady(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setHomeReady(false);
    setShowIntro(true);
  }, []);

  return (
    <StoreProvider>
      <BrowserRouter>
        {showIntro && <CoutureIntro onComplete={handleIntroComplete} />}
        <StorefrontShell homeReady={homeReady} onReplayIntro={handleReplayIntro} />
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
