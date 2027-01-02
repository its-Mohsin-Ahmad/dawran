import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Lenis from 'lenis';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import { AdminProvider, useAdmin } from './admin/context/AdminContext';
import AdminLayout from './admin/components/AdminLayout';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import AdminProducts from './admin/pages/AdminProducts';
import AdminCategories from './admin/pages/AdminCategories';
import AdminPricing from './admin/pages/AdminPricing';
import AdminOrders from './admin/pages/AdminOrders';
import AdminCustomers from './admin/pages/AdminCustomers';
import AdminMessages from './admin/pages/AdminMessages';
import AdminInventory from './admin/pages/AdminInventory';
import AdminCoupons from './admin/pages/AdminCoupons';
import AdminReviews from './admin/pages/AdminReviews';
import AdminAnalytics from './admin/pages/AdminAnalytics';
import AdminCMS from './admin/pages/AdminCMS';
import AdminNotifications from './admin/pages/AdminNotifications';
import AdminSettings from './admin/pages/AdminSettings';
import AdminRoles from './admin/pages/AdminRoles';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ToastContainer from './components/Toast';

import Home from './pages/Home';
import Wallets from './pages/Wallets';
import LadiesBags from './pages/LadiesBags';
import Shop from './pages/Shop';
import MenCollection from './pages/MenCollection';
import WomenCollection from './pages/WomenCollection';
import Collections from './pages/Collections';
import CollectionDetails from './pages/CollectionDetails';
import ProductDetails from './pages/ProductDetails';
import Search from './pages/Search';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import TrackOrder from './pages/TrackOrder';
import Account from './pages/Account';
import { PrivacyPolicy, Terms, ShippingReturns } from './pages/LegalPages';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ProtectedAdminRoute({ children }) {
  const { adminUser } = useAdmin();
  if (!adminUser) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

function AppShell() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');
  const isAccountRoute = pathname.startsWith('/account');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/*"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="pricing" element={<AdminPricing />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="inventory" element={<AdminInventory />} />
          <Route path="coupons" element={<AdminCoupons />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="cms" element={<AdminCMS />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="roles" element={<AdminRoles />} />
        </Route>
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#080808]">
      {!isAccountRoute && <Navbar />}
      <main className="flex-1">
        <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/wallets" element={<Wallets />} />
                  <Route path="/ladies-bags" element={<LadiesBags />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/collections" element={<Collections />} />
                  <Route path="/collections/men" element={<MenCollection />} />
                  <Route path="/collections/women" element={<WomenCollection />} />
                  <Route path="/collections/:slug" element={<CollectionDetails />} />
                  <Route path="/product/:slug" element={<ProductDetails />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/track-order" element={<TrackOrder />} />
                  <Route path="/account" element={<Account initialMode="login" />} />
                  <Route path="/account/login" element={<Account initialMode="login" />} />
                  <Route path="/account/register" element={<Account initialMode="register" />} />
                  <Route path="/account/profile" element={<Account initialMode="login" />} />
                  <Route path="/account/orders" element={<Account initialMode="login" />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/shipping-returns" element={<ShippingReturns />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              {!isAccountRoute && <Footer />}
              <CartDrawer />
              <ToastContainer />
            </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AdminProvider>
          <CartProvider>
            <WishlistProvider>
              <ScrollToTop />
              <AppShell />
            </WishlistProvider>
          </CartProvider>
        </AdminProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
