import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingBag,
  Layers,
  ClipboardList,
  Users,
  MessageSquare,
  Boxes,
  Tag,
  Star,
  BarChart3,
  Globe,
  Bell,
  Settings,
  Shield,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  X,
  DollarSign,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true, roles: ['Super Admin', 'Product Manager', 'Order Manager', 'Support Manager'] },
  { to: '/admin/products', label: 'Products', icon: ShoppingBag, roles: ['Super Admin', 'Product Manager'] },
  { to: '/admin/categories', label: 'Categories', icon: Layers, roles: ['Super Admin', 'Product Manager'] },
  { to: '/admin/pricing', label: 'Price Manager', icon: DollarSign, roles: ['Super Admin', 'Product Manager'] },
  { to: '/admin/orders', label: 'Orders', icon: ClipboardList, badgeKey: 'orders', roles: ['Super Admin', 'Order Manager'] },
  { to: '/admin/customers', label: 'Customers', icon: Users, roles: ['Super Admin', 'Order Manager', 'Support Manager'] },
  { to: '/admin/messages', label: 'Messages', icon: MessageSquare, badgeKey: 'messages', roles: ['Super Admin', 'Order Manager', 'Support Manager'] },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes, roles: ['Super Admin', 'Product Manager'] },
  { to: '/admin/coupons', label: 'Coupons', icon: Tag, roles: ['Super Admin', 'Product Manager'] },
  { to: '/admin/reviews', label: 'Reviews', icon: Star, roles: ['Super Admin', 'Support Manager'] },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3, roles: ['Super Admin'] },
  { to: '/admin/cms', label: 'Website Content', icon: Globe, roles: ['Super Admin'] },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell, badgeKey: 'notifications', roles: ['Super Admin', 'Product Manager', 'Order Manager', 'Support Manager'] },
  { to: '/admin/settings', label: 'Settings', icon: Settings, roles: ['Super Admin'] },
  { to: '/admin/roles', label: 'Admin Roles', icon: Shield, roles: ['Super Admin'] },
];

const ADMIN_PAGE_GRADIENTS = {
  '/admin': { bg: 'from-[#DCEAE2] via-[#EDF4F0] to-[#FAFCFB]', pill: '#DCEAE2' },
  '/admin/products': { bg: 'from-[#DDE3F0] via-[#EEF1F8] to-[#FAFBFD]', pill: '#DDE3F0' },
  '/admin/categories': { bg: 'from-[#D9EBE7] via-[#EBF5F3] to-[#FAFCFB]', pill: '#D9EBE7' },
  '/admin/pricing': { bg: 'from-[#EFE8D0] via-[#F7F3E5] to-[#FCFAF5]', pill: '#EFE8D0' },
  '/admin/orders': { bg: 'from-[#EDE6D3] via-[#F6F1E5] to-[#FCFBF8]', pill: '#EDE6D3' },
  '/admin/customers': { bg: 'from-[#DCE8DF] via-[#ECF3EE] to-[#FAFCFA]', pill: '#DCE8DF' },
  '/admin/messages': { bg: 'from-[#D9E8E3] via-[#EAF3F0] to-[#FAFCFB]', pill: '#D9E8E3' },
  '/admin/inventory': { bg: 'from-[#DCE4EA] via-[#EDF2F5] to-[#FAFBFC]', pill: '#DCE4EA' },
  '/admin/coupons': { bg: 'from-[#F0DFDF] via-[#F7EEEE] to-[#FCF9F9]', pill: '#F0DFDF' },
  '/admin/reviews': { bg: 'from-[#EFE8D0] via-[#F7F3E5] to-[#FCFAF5]', pill: '#EFE8D0' },
  '/admin/analytics': { bg: 'from-[#DBE2F0] via-[#ECEFF8] to-[#FAFBFD]', pill: '#DBE2F0' },
  '/admin/cms': { bg: 'from-[#DCEAE2] via-[#EDF4F0] to-[#FAFCFB]', pill: '#DCEAE2' },
  '/admin/notifications': { bg: 'from-[#E2E0F0] via-[#F0EFF8] to-[#FBFAFD]', pill: '#E2E0F0' },
  '/admin/settings': { bg: 'from-[#DFE3E6] via-[#EFF1F3] to-[#FAFBFC]', pill: '#DFE3E6' },
  '/admin/roles': { bg: 'from-[#DDE2EA] via-[#EDF0F5] to-[#FAFBFD]', pill: '#DDE2EA' },
};

export default function AdminLayout() {
  const { pathname } = useLocation();
  const activeTheme = ADMIN_PAGE_GRADIENTS[pathname] || ADMIN_PAGE_GRADIENTS['/admin'];
  const navRef = useRef(null);
  const [pillPos, setPillPos] = useState({ top: 16, height: 36 });

  useEffect(() => {
    if (!navRef.current) return;
    const activeLink = navRef.current.querySelector('[data-active="true"]');
    if (activeLink) {
      setPillPos({ top: activeLink.offsetTop, height: activeLink.offsetHeight });
    }
  }, [pathname]);
  const {
    adminUser,
    logoutAdmin,
    orders,
    unreadMessagesCount,
    unreadNotificationsCount,
  } = useAdmin();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  if (!adminUser) {
    return null;
  }

  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending').length;

  const getBadge = (key) => {
    if (key === 'orders' && pendingOrdersCount > 0) return pendingOrdersCount;
    if (key === 'messages' && unreadMessagesCount > 0) return unreadMessagesCount;
    if (key === 'notifications' && unreadNotificationsCount > 0) return unreadNotificationsCount;
    return null;
  };

  const allowedNav = NAV_ITEMS.filter((item) => item.roles.includes(adminUser.role));

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#2F4540] text-white select-none">
      {/* Admin Profile & Brand Header */}
      <div className="px-4 pt-6 pb-5 flex flex-col items-center text-center border-b border-white/10 relative">
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          className="hidden lg:flex w-7 h-7 rounded-lg bg-white/10 text-white/75 hover:text-white items-center justify-center cursor-pointer absolute top-3 right-3"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        <div className="w-14 h-14 rounded-full bg-[#103F35] ring-2 ring-[#D6A642] flex items-center justify-center text-lg font-bold text-[#D6A642] shadow-md">
          {adminUser.name?.charAt(0)?.toUpperCase() || 'A'}
        </div>
        {!collapsed && (
          <div className="mt-3">
            <div className="font-heading text-xs font-bold tracking-[0.16em] uppercase text-white">
              {adminUser.name || 'DAWRAN ADMIN'}
            </div>
            <div className="text-[11px] text-white/60 mt-0.5">{adminUser.role}</div>
          </div>
        )}
      </div>

      {/* Curved-Pill Navigation */}
      <nav ref={navRef} className="relative flex-1 overflow-y-auto pl-3 py-4 space-y-1 no-scrollbar">
        <div
          style={{
            top: pillPos.top,
            height: pillPos.height,
            transition: 'top 0.38s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.38s ease',
          }}
          className="sidebar-active-pill absolute left-3 right-0 pointer-events-none"
        />
        {allowedNav.map((item) => {
          const Icon = item.icon;
          const badge = getBadge(item.badgeKey);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `relative z-10 flex items-center justify-between pl-4 pr-3 py-2.5 text-xs font-semibold transition-colors duration-200 outline-none focus:outline-none ${
                  isActive
                    ? 'text-[#172522]'
                    : 'text-white/80 hover:bg-white/10 hover:text-white rounded-l-full'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span data-active={isActive ? 'true' : 'false'} className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#D6A642]' : 'text-[#D6A642]/80'
                      }`}
                    />
                    {!collapsed && <span className="truncate tracking-wide">{item.label}</span>}
                  </span>
                  {!collapsed && badge && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D6A642] text-[#172522]">
                      {badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Branding Card */}
      {!collapsed && (
        <div className="p-3">
          <div className="bg-[#0B302A] border border-white/10 rounded-2xl p-4 text-center space-y-2">
            <img
              src="/images/watches/maturi-1.png"
              alt="DAWRAN Watch"
              className="w-16 h-16 object-contain mx-auto drop-shadow-lg"
            />
            <div className="font-heading text-xs font-bold tracking-[0.16em] text-[#D6A642]">
              DAWRAN
            </div>
            <div className="text-[11px] text-white/70">Premium Admin Panel</div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div
      style={{ '--pill-bg': activeTheme.pill }}
      className="min-h-screen bg-[#F4F7F5] text-[#172522] flex"
    >
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-300 sticky top-0 h-screen ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-64 h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end bg-[#103F35] p-2">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div
        style={{
          background: `linear-gradient(to bottom, ${activeTheme.pill} 0%, ${activeTheme.pill} 42%, #FAFCFB 100%)`,
        }}
        className="flex-1 flex flex-col min-w-0"
      >
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 bg-transparent backdrop-blur-md border-b border-black/5 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-white border border-[#E8EEEA]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 text-[#172522]" />
            </button>

            <div className="relative max-w-md w-full hidden sm:block">
              <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && globalSearch.trim()) {
                    navigate(`/admin/products?q=${encodeURIComponent(globalSearch.trim())}`);
                  }
                }}
                placeholder="Search anything..."
                className="w-full bg-white border border-[#E8EEEA] rounded-full pl-10 pr-4 py-2 text-sm text-[#172522] placeholder:text-[#718078] outline-none focus:border-[#103F35]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 relative">
            <Link
              to="/"
              className="hidden md:inline-flex text-xs font-semibold text-[#103F35] bg-white border border-[#E8EEEA] px-3.5 py-2 rounded-full hover:bg-[#103F35] hover:text-white transition-colors"
            >
              View Storefront
            </Link>

            <Link
              to="/admin/notifications"
              className="relative w-10 h-10 rounded-full bg-white border border-[#E8EEEA] flex items-center justify-center hover:border-[#103F35] transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-[#172522]" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadNotificationsCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setProfileOpen((p) => !p)}
              className="flex items-center gap-2.5 bg-white border border-[#E8EEEA] rounded-full pl-1.5 pr-3 py-1 hover:border-[#103F35] transition-colors cursor-pointer"
            >
              <img
                src={adminUser.avatar}
                alt={adminUser.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-[#172522] leading-none">
                  {adminUser.name}
                </div>
                <div className="text-[10px] text-[#718078] mt-0.5">
                  {adminUser.role}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-[#718078]" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-[#E8EEEA] py-1.5 z-50">
                <Link
                  to="/admin/settings"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-xs font-medium text-[#172522] hover:bg-[#F4F7F5]"
                >
                  Profile &amp; Settings
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Page Body */}
        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={{ clipPath: 'circle(0% at 100% 0%)', opacity: 0.7 }}
            animate={{ clipPath: 'circle(150% at 100% 0%)', opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 p-4 sm:p-8"
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
