import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  Truck,
  Heart,
  ShoppingBag,
  MessageSquare,
  Bell,
  Star,
  MapPin,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
  Send,
  Plus,
  Trash2,
  Check,
  Printer,
  CheckCheck,
} from 'lucide-react';
import { useAdmin } from '../admin/context/AdminContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'track', label: 'Track Orders', icon: Truck },
  { id: 'wishlist', label: 'My Wishlist', icon: Heart },
  { id: 'cart', label: 'Shopping Cart', icon: ShoppingBag },
  { id: 'messages', label: 'My Messages', icon: MessageSquare },
  { id: 'notifications', label: 'My Notifications', icon: Bell },
  { id: 'reviews', label: 'My Reviews', icon: Star },
  { id: 'addresses', label: 'My Addresses', icon: MapPin },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const PAGE_GRADIENTS = {
  overview: { bg: 'from-[#DCEAE2] via-[#EDF4F0] to-[#FAFCFB]', pill: '#DCEAE2' },
  orders: { bg: 'from-[#DDE3F0] via-[#EEF1F8] to-[#FAFBFD]', pill: '#DDE3F0' },
  track: { bg: 'from-[#D9EBE7] via-[#EBF5F3] to-[#FAFCFB]', pill: '#D9EBE7' },
  wishlist: { bg: 'from-[#F0DFDF] via-[#F7EEEE] to-[#FCF9F9]', pill: '#F0DFDF' },
  cart: { bg: 'from-[#EDE6D3] via-[#F6F1E5] to-[#FCFBF8]', pill: '#EDE6D3' },
  messages: { bg: 'from-[#D9E8E3] via-[#EAF3F0] to-[#FAFCFB]', pill: '#D9E8E3' },
  notifications: { bg: 'from-[#E2E0F0] via-[#F0EFF8] to-[#FBFAFD]', pill: '#E2E0F0' },
  reviews: { bg: 'from-[#EFE8D0] via-[#F7F3E5] to-[#FCFAF5]', pill: '#EFE8D0' },
  addresses: { bg: 'from-[#DCE8DF] via-[#ECF3EE] to-[#FAFCFA]', pill: '#DCE8DF' },
  profile: { bg: 'from-[#DCE4EA] via-[#EDF2F5] to-[#FAFBFC]', pill: '#DCE4EA' },
  settings: { bg: 'from-[#DFE3E6] via-[#EFF1F3] to-[#FAFBFC]', pill: '#DFE3E6' },
};

const TIMELINE_STEPS = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered'];

export default function CustomerDashboard({ user, onUpdateUser, onLogout }) {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const {
    products,
    orders,
    conversations,
    sendMessage,
    reviews,
    setReviews,
    notifications,
    setNotifications,
    coupons,
    storeSettings,
  } = useAdmin();
  const { items: cartItems, addToCart, removeFromCart, updateQuantity, subtotal } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  const [activeTab, setActiveTab] = useState('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const navRef = useRef(null);
  const [pillPos, setPillPos] = useState({ top: 16, height: 36 });

  useEffect(() => {
    if (!navRef.current) return;
    const activeBtn = navRef.current.querySelector('[data-active="true"]');
    if (activeBtn) {
      setPillPos({ top: activeBtn.offsetTop, height: activeBtn.offsetHeight });
    }
  }, [activeTab, collapsed]);

  // Orders state
  const [orderFilter, setOrderFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [trackQuery, setTrackQuery] = useState('');

  // Cart coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Messages state
  const [msgText, setMsgText] = useState('');

  // Addresses state
  const [addresses, setAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem('dawran_customer_addresses');
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: 'addr-1',
              fullName: user.name,
              phone: user.phone || '+92 300 1234567',
              province: 'Punjab',
              city: 'Lahore',
              area: 'Gulberg III',
              street: 'Main Boulevard, Block D',
              postalCode: '54660',
              type: 'Home',
              isDefault: true,
            },
          ];
    } catch {
      return [];
    }
  });
  const [addrModal, setAddrModal] = useState(false);
  const [addrForm, setAddrForm] = useState({
    fullName: user.name,
    phone: user.phone || '',
    province: 'Punjab',
    city: 'Lahore',
    area: '',
    street: '',
    postalCode: '',
    type: 'Home',
  });

  // Profile state
  const [profileName, setProfileName] = useState(user.name);
  const [profilePhone, setProfilePhone] = useState(user.phone || '');

  // Review state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewProduct, setReviewProduct] = useState(products[0]?.name || 'DAWRAN French Muller');

  // Customer's orders (match by email, or show sample if demo)
  const customerOrders = useMemo(() => {
    const mine = orders.filter(
      (o) => o.customerEmail?.toLowerCase() === user.email?.toLowerCase()
    );
    return mine.length > 0 ? mine : orders.slice(0, 3);
  }, [orders, user.email]);

  const activeOrdersCount = customerOrders.filter(
    (o) => !['Delivered', 'Cancelled', 'Refunded'].includes(o.status)
  ).length;
  const deliveredOrdersCount = customerOrders.filter((o) => o.status === 'Delivered').length;

  const customerConv = useMemo(() => {
    return (
      conversations.find(
        (c) => c.customerEmail?.toLowerCase() === user.email?.toLowerCase()
      ) || conversations[0]
    );
  }, [conversations, user.email]);

  const saveAddresses = (next) => {
    setAddresses(next);
    localStorage.setItem('dawran_customer_addresses', JSON.stringify(next));
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    const next = [
      ...addresses,
      { id: `addr-${Date.now()}`, ...addrForm, isDefault: addresses.length === 0 },
    ];
    saveAddresses(next);
    setAddrModal(false);
    addToast('Delivery address saved.');
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const found = coupons.find(
      (c) => c.active && c.code.toUpperCase() === couponCode.trim().toUpperCase()
    );
    if (!found) {
      addToast('Invalid or expired coupon code.', 'error');
      return;
    }
    setAppliedCoupon(found);
    addToast(`Coupon ${found.code} applied!`);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!msgText.trim() || !customerConv) return;
    sendMessage(customerConv.id, msgText.trim());
    setMsgText('');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateUser({ ...user, name: profileName, phone: profilePhone });
    addToast('Profile updated successfully.');
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        customer: user.name,
        product: reviewProduct,
        rating: reviewRating,
        text: reviewText.trim(),
        date: new Date().toISOString().slice(0, 10),
        verified: true,
        status: 'Approved',
      },
      ...prev,
    ]);
    setReviewText('');
    addToast('Thank you! Your review has been submitted.');
  };

  const discountAmount = appliedCoupon
    ? appliedCoupon.type === 'Percentage'
      ? Math.round((subtotal * appliedCoupon.value) / 100)
      : appliedCoupon.value
    : 0;
  const deliveryFee =
    subtotal >= (storeSettings.freeShippingThreshold || 25000)
      ? 0
      : storeSettings.deliveryCharge || 350;
  const finalTotal = Math.max(0, subtotal - discountAmount + (cartItems.length ? deliveryFee : 0));

  const trackedOrder = trackQuery.trim()
    ? orders.find((o) => o.id.toLowerCase() === trackQuery.trim().toLowerCase())
    : customerOrders[0];

  const activeTheme = PAGE_GRADIENTS[activeTab] || PAGE_GRADIENTS.overview;

  return (
    <div
      style={{ '--pill-bg': activeTheme.pill }}
      className="h-screen overflow-hidden bg-[#F4F7F5] flex"
    >
      {/* Mobile Sidebar Backdrop */}
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#2F4540] text-white flex flex-col justify-between transition-all duration-300 shrink-0 ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileMenu ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          {/* Top Profile / Brand Header */}
          <div className="px-4 pt-6 pb-5 flex flex-col items-center text-center border-b border-white/10 relative">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex p-1.5 rounded-lg hover:bg-white/10 text-white/70 absolute top-3 right-3"
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenu(false)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 absolute top-3 right-3"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 rounded-full bg-[#103F35] ring-2 ring-[#D6A642] flex items-center justify-center text-lg font-bold text-[#D6A642] shadow-md">
              {user.name?.charAt(0)?.toUpperCase() || 'D'}
            </div>
            {!collapsed && (
              <div className="mt-3">
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-white truncate max-w-[180px]">
                  {user.name}
                </p>
                <p className="text-[11px] text-white/60 truncate max-w-[180px] mt-0.5">
                  {user.email}
                </p>
              </div>
            )}
          </div>

          {/* Curved-Pill Navigation */}
          <nav ref={navRef} className="relative py-4 pl-3 space-y-1 overflow-y-auto flex-1 no-scrollbar">
            <div
              style={{
                top: pillPos.top,
                height: pillPos.height,
                transition: 'top 0.38s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.38s ease',
              }}
              className="sidebar-active-pill absolute left-3 right-0 pointer-events-none"
            />
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  data-active={active}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenu(false);
                  }}
                  title={collapsed ? item.label : undefined}
                  className={`relative z-10 w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold transition-colors outline-none focus:outline-none ${
                    active
                      ? 'text-[#172522]'
                      : 'text-white/80 hover:bg-white/10 hover:text-white rounded-l-full'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#D6A642]' : 'text-[#D6A642]/80'}`} />
                  {!collapsed && <span className="truncate tracking-wide">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Logout */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-white/10 hover:bg-red-500/20 text-xs font-semibold text-white transition"
          >
            <LogOut className="w-4 h-4 text-[#D6A642]" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div
        style={{
          background: `linear-gradient(to bottom, ${activeTheme.pill} 0%, ${activeTheme.pill} 42%, #FAFCFB 100%)`,
        }}
        className="flex-1 min-w-0 h-screen overflow-y-auto flex flex-col relative"
      >
        {/* Topbar */}
        <header className="h-16 bg-transparent border-b border-black/5 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E8EEEA] text-[#172522]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-sm font-bold text-[#172522] capitalize">
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-semibold text-[#103F35] hover:text-[#D6A642] transition"
          >
            Continue Shopping →
          </Link>
        </header>

        <AnimatePresence mode="wait">
          <motion.main
            key={activeTab}
            initial={{ clipPath: 'circle(0% at 100% 0%)', opacity: 0.7 }}
            animate={{ clipPath: 'circle(150% at 100% 0%)', opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6"
          >
          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172522]">
                  Welcome Back, {user.name}
                </h1>
                <p className="text-sm text-[#718078] mt-1">
                  Discover your personal DAWRAN experience.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Orders', value: customerOrders.length, icon: Package },
                  { label: 'Active Orders', value: activeOrdersCount, icon: Truck },
                  { label: 'Delivered Orders', value: deliveredOrdersCount, icon: Check },
                  { label: 'Wishlist Products', value: wishlist.length, icon: Heart },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#F4F7F5] text-[#103F35] flex items-center justify-center mb-3">
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="text-xs text-[#718078]">{card.label}</p>
                      <p className="text-2xl font-extrabold text-[#172522] mt-0.5">
                        {card.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-[#172522]">Recent Orders</h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-semibold text-[#103F35]"
                  >
                    View All →
                  </button>
                </div>
                <div className="divide-y divide-[#E8EEEA]">
                  {customerOrders.map((o) => (
                    <div
                      key={o.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                    >
                      <div>
                        <p className="font-bold text-[#103F35]">{o.id}</p>
                        <p className="text-xs text-[#718078]">
                          {o.items?.[0]?.name || 'DAWRAN Timepiece'} • {o.date}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-[#172522]">
                          PKR {(o.total || 0).toLocaleString()}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F6E8C8] text-[#103F35]">
                          {o.status}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedOrder(o);
                            setActiveTab('orders');
                          }}
                          className="text-xs font-semibold underline text-[#103F35]"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Products */}
              <div>
                <h3 className="text-base font-bold text-[#172522] mb-3">
                  Recommended For You
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {products.slice(0, 4).map((p) => (
                    <div
                      key={p.id}
                      className="bg-white rounded-2xl border border-[#E8EEEA] p-4 shadow-sm flex flex-col justify-between"
                    >
                      <img
                        src={p.image || p.images?.[0] || p.colors?.[0]?.image || '/assets/logo.png'}
                        alt={p.name}
                        className="h-32 w-full object-contain mb-3"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#172522] truncate">{p.name}</p>
                        <p className="text-xs font-semibold text-[#103F35] mt-1">
                          PKR {(p.price || 0).toLocaleString()}
                        </p>
                        <button
                          onClick={() => addToCart(p, 1)}
                          className="mt-3 w-full py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold hover:bg-[#0B302A]"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. MY ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {['All', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(
                  (st) => (
                    <button
                      key={st}
                      onClick={() => setOrderFilter(st)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
                        orderFilter === st
                          ? 'bg-[#103F35] text-white'
                          : 'bg-white border border-[#E8EEEA] text-[#718078]'
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>

              <div className="space-y-3">
                {customerOrders
                  .filter((o) => orderFilter === 'All' || o.status === orderFilter)
                  .map((o) => (
                    <div
                      key={o.id}
                      className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-bold text-[#103F35]">{o.id}</span>
                          <span className="text-xs text-[#718078] ml-3">{o.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F6E8C8] text-[#103F35]">
                            {o.status}
                          </span>
                          <button
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E8EEEA] text-xs font-semibold"
                          >
                            <Printer className="w-3.5 h-3.5" /> Invoice
                          </button>
                        </div>
                      </div>
                      <div className="text-sm text-[#172522] flex justify-between">
                        <span>{o.items?.map((i) => `${i.name} (x${i.qty})`).join(', ')}</span>
                        <span className="font-bold">PKR {(o.total || 0).toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* 3. TRACK ORDERS */}
          {activeTab === 'track' && (
            <div className="bg-white rounded-2xl border border-[#E8EEEA] p-6 shadow-sm space-y-6">
              <div className="flex gap-2 max-w-md">
                <input
                  value={trackQuery}
                  onChange={(e) => setTrackQuery(e.target.value)}
                  placeholder="Enter Order ID (e.g. #DWR1287)"
                  className="flex-1 px-4 py-2 rounded-xl border border-[#E8EEEA] bg-[#F4F7F5] text-sm"
                />
                <button className="px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold">
                  <Search className="w-4 h-4" />
                </button>
              </div>

              {trackedOrder ? (
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold text-[#103F35]">Order {trackedOrder.id}</span>
                    <span className="text-[#718078]">Status: {trackedOrder.status}</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2 pt-2">
                    {TIMELINE_STEPS.map((step, idx) => {
                      const currentIdx = Math.max(0, TIMELINE_STEPS.indexOf(trackedOrder.status));
                      const done = idx <= currentIdx;
                      return (
                        <div key={step} className="text-center">
                          <div
                            className={`h-2 rounded-full mb-2 ${
                              done ? 'bg-[#103F35]' : 'bg-[#E8EEEA]'
                            }`}
                          />
                          <p
                            className={`text-[11px] font-semibold ${
                              done ? 'text-[#103F35]' : 'text-[#718078]'
                            }`}
                          >
                            {step}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#718078]">No matching order found.</p>
              )}
            </div>
          )}

          {/* 4. MY WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {wishlist.length === 0 ? (
                <div className="col-span-full bg-white rounded-2xl border border-[#E8EEEA] p-10 text-center text-sm text-[#718078]">
                  Your wishlist is empty. Explore our luxury watches to save favorites.
                </div>
              ) : (
                wishlist.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl border border-[#E8EEEA] p-4 shadow-sm flex flex-col justify-between"
                  >
                    <img
                      src={p.image || p.images?.[0] || p.colors?.[0]?.image || '/assets/logo.png'}
                      alt={p.name}
                      className="h-36 w-full object-contain mb-3"
                    />
                    <div>
                      <p className="font-bold text-sm text-[#172522]">{p.name}</p>
                      <p className="text-xs font-semibold text-[#103F35] mt-1">
                        PKR {(p.price || 0).toLocaleString()}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => addToCart(p, 1)}
                          className="flex-1 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => toggleWishlist(p)}
                          className="p-2 rounded-xl border border-[#E8EEEA] text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* 5. SHOPPING CART */}
          {activeTab === 'cart' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm space-y-3">
                {cartItems.length === 0 ? (
                  <p className="text-sm text-[#718078] py-8 text-center">
                    Your shopping cart is empty.
                  </p>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedColor || ''}`}
                      className="flex items-center justify-between gap-3 py-3 border-b border-[#E8EEEA] last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image || item.images?.[0] || '/assets/logo.png'}
                          alt={item.name}
                          className="w-12 h-12 rounded-xl object-contain bg-[#F4F7F5] p-1"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#172522]">{item.name}</p>
                          <p className="text-xs text-[#718078]">
                            PKR {(item.price || 0).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedColor, item.quantity - 1)}
                          className="w-7 h-7 rounded-lg border border-[#E8EEEA] text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="text-xs font-semibold w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedColor, item.quantity + 1)}
                          className="w-7 h-7 rounded-lg border border-[#E8EEEA] text-xs font-bold"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id, item.selectedColor)}
                          className="p-1.5 text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm space-y-4 h-fit">
                <h3 className="text-sm font-bold text-[#172522]">Order Summary</h3>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon code"
                    className="flex-1 px-3 py-1.5 rounded-xl border border-[#E8EEEA] text-xs uppercase"
                  />
                  <button className="px-3 py-1.5 rounded-xl bg-[#103F35] text-white text-xs font-semibold">
                    Apply
                  </button>
                </form>
                <div className="space-y-1.5 text-xs text-[#718078]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>PKR {subtotal.toLocaleString()}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount</span>
                      <span>-PKR {discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span>{deliveryFee === 0 ? 'Free' : `PKR ${deliveryFee}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-[#172522] pt-2 border-t border-[#E8EEEA]">
                    <span>Total</span>
                    <span>PKR {finalTotal.toLocaleString()}</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/checkout')}
                  disabled={cartItems.length === 0}
                  className="w-full py-2.5 rounded-xl bg-[#103F35] text-white text-xs font-semibold disabled:opacity-40"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}

          {/* 6. MY MESSAGES */}
          {activeTab === 'messages' && customerConv && (
            <div className="bg-white rounded-2xl border border-[#E8EEEA] shadow-sm overflow-hidden flex flex-col h-[520px]">
              <div className="px-5 py-3.5 bg-[#103F35] text-white flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">DAWRAN Concierge Support</p>
                  <p className="text-[11px] text-[#D6A642]">Connected to Admin Desk</p>
                </div>
              </div>
              <div className="flex-1 p-5 space-y-3 overflow-y-auto bg-[#F4F7F5]/50">
                {customerConv.messages.map((m) => {
                  const isAdmin = m.sender === 'admin';
                  return (
                    <div
                      key={m.id}
                      className={`flex ${isAdmin ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                          isAdmin
                            ? 'bg-white text-[#172522] border border-[#E8EEEA]'
                            : 'bg-[#103F35] text-white'
                        }`}
                      >
                        <p>{m.text}</p>
                        <div className="flex items-center justify-end gap-1 mt-1 text-[10px] opacity-70">
                          <span>{m.time}</span>
                          {!isAdmin && <CheckCheck className="w-3 h-3 text-[#D6A642]" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <form
                onSubmit={handleSendMessage}
                className="p-3 bg-white border-t border-[#E8EEEA] flex gap-2"
              >
                <input
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  placeholder="Write a message to DAWRAN support..."
                  className="flex-1 px-4 py-2 rounded-xl bg-[#F4F7F5] text-sm focus:outline-none"
                />
                <button className="px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold inline-flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5 text-[#D6A642]" /> Send
                </button>
              </form>
            </div>
          )}

          {/* 7. MY NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-2xl border border-[#E8EEEA] divide-y divide-[#E8EEEA] shadow-sm">
              <div className="p-4 flex justify-between items-center">
                <span className="text-sm font-bold text-[#172522]">Notifications</span>
                <button
                  onClick={() =>
                    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
                  }
                  className="text-xs font-semibold text-[#103F35]"
                >
                  Mark all read
                </button>
              </div>
              {notifications.map((n) => (
                <div key={n.id} className="p-4 flex justify-between items-start gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#172522]">{n.title}</p>
                    <p className="text-xs text-[#718078]">{n.message}</p>
                  </div>
                  <span className="text-[11px] text-[#718078]">{n.time}</span>
                </div>
              ))}
            </div>
          )}

          {/* 8. MY REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-5">
              <form
                onSubmit={handleSubmitReview}
                className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm space-y-3"
              >
                <h3 className="text-sm font-bold text-[#172522]">Write a Product Review</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={reviewProduct}
                    onChange={(e) => setReviewProduct(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                  >
                    {products.slice(0, 12).map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience with this DAWRAN piece..."
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                />
                <button className="px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold">
                  Submit Review
                </button>
              </form>

              <div className="space-y-3">
                {reviews.map((r) => (
                  <div key={r.id} className="bg-white rounded-2xl border border-[#E8EEEA] p-4 shadow-sm">
                    <div className="flex justify-between text-xs font-bold text-[#172522]">
                      <span>{r.product}</span>
                      <span className="text-[#D6A642]">{'★'.repeat(r.rating)}</span>
                    </div>
                    <p className="text-sm text-[#718078] mt-1">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 9. MY ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  onClick={() => setAddrModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold"
                >
                  <Plus className="w-4 h-4 text-[#D6A642]" /> Add New Address
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((a) => (
                  <div
                    key={a.id}
                    className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F6E8C8] text-[#103F35] text-[11px] font-bold">
                          {a.type}
                        </span>
                        {a.isDefault && (
                          <span className="text-[11px] font-semibold text-emerald-700">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="font-bold text-sm text-[#172522]">{a.fullName}</p>
                      <p className="text-xs text-[#718078] mt-1">
                        {a.street}, {a.area}, {a.city}, {a.province} {a.postalCode}
                      </p>
                      <p className="text-xs text-[#718078] mt-1">{a.phone}</p>
                    </div>
                    <div className="flex gap-3 pt-3 mt-3 border-t border-[#E8EEEA] text-xs">
                      {!a.isDefault && (
                        <button
                          onClick={() =>
                            saveAddresses(
                              addresses.map((x) => ({ ...x, isDefault: x.id === a.id }))
                            )
                          }
                          className="font-semibold text-[#103F35]"
                        >
                          Set Default
                        </button>
                      )}
                      <button
                        onClick={() => saveAddresses(addresses.filter((x) => x.id !== a.id))}
                        className="text-red-600 font-semibold ml-auto"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {addrModal && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                  <form
                    onSubmit={handleAddAddress}
                    className="bg-white rounded-2xl max-w-md w-full p-6 space-y-3"
                  >
                    <h3 className="text-base font-bold text-[#172522]">New Delivery Address</h3>
                    <input
                      required
                      placeholder="Full Name"
                      value={addrForm.fullName}
                      onChange={(e) => setAddrForm({ ...addrForm, fullName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                    />
                    <input
                      required
                      placeholder="Phone"
                      value={addrForm.phone}
                      onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        required
                        placeholder="City"
                        value={addrForm.city}
                        onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                      />
                      <input
                        required
                        placeholder="Area"
                        value={addrForm.area}
                        onChange={(e) => setAddrForm({ ...addrForm, area: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                      />
                    </div>
                    <input
                      required
                      placeholder="Street Address"
                      value={addrForm.street}
                      onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                    />
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setAddrModal(false)}
                        className="px-4 py-2 rounded-xl border text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold"
                      >
                        Save Address
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* 10. MY PROFILE */}
          {activeTab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="bg-white rounded-2xl border border-[#E8EEEA] p-6 shadow-sm max-w-xl space-y-4"
            >
              <h3 className="text-base font-bold text-[#172522]">Profile Information</h3>
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name</label>
                <input
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email</label>
                <input
                  disabled
                  value={user.email}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] bg-[#F4F7F5] text-sm text-[#718078]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Phone Number</label>
                <input
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                />
              </div>
              <button className="px-5 py-2.5 rounded-xl bg-[#103F35] text-white text-xs font-semibold">
                Save Changes
              </button>
            </form>
          )}

          {/* 11. SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-2xl border border-[#E8EEEA] p-6 shadow-sm max-w-xl space-y-4">
              <h3 className="text-base font-bold text-[#172522]">Account Settings</h3>
              <label className="flex items-center justify-between text-sm">
                <span>Order & Delivery Email Updates</span>
                <input type="checkbox" defaultChecked className="accent-[#103F35]" />
              </label>
              <label className="flex items-center justify-between text-sm">
                <span>Promotional & New Arrival Alerts</span>
                <input type="checkbox" defaultChecked className="accent-[#103F35]" />
              </label>
              <div className="pt-4 border-t border-[#E8EEEA] flex items-center justify-between">
                <button
                  onClick={onLogout}
                  className="px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold"
                >
                  Sign Out
                </button>
                <button
                  onClick={() => addToast('Account deletion request submitted.')}
                  className="text-xs font-semibold text-red-600"
                >
                  Request Account Deletion
                </button>
              </div>
            </div>
          )}
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
