import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import DawranLogo from './DawranLogo';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { COLLECTIONS } from '../data/collections';
import SearchDrawer from './SearchDrawer';

export default function Navbar() {
  const { totalCount, setIsDrawerOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [heroBg, setHeroBg] = useState('#132A22');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onHeroColor = (e) => setHeroBg(e.detail || '#132A22');
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('dawran-hero-color', onHeroColor);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('dawran-hero-color', onHeroColor);
    };
  }, []);

  const isLightNav = !scrolled && heroBg === '#EAE5DC';

  const navLinkClass = ({ isActive }) =>
    `text-xs lg:text-[13px] font-medium tracking-[0.04em] transition-colors py-2 ${
      isActive
        ? 'text-[#C6A66B]'
        : isLightNav
        ? 'text-[#080808] hover:text-[#C6A66B]'
        : 'text-[#F7F7F5] hover:text-[#C6A66B]'
    }`;

  return (
    <>
      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-[#080808]/85 backdrop-blur-xl shadow-lg border-b border-white/10'
            : ''
        }`}
        style={!scrolled ? { backgroundColor: heroBg } : undefined}
        onMouseLeave={() => setActiveMega(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          {/* Mobile menu button (Left) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden p-2 -ml-2 ${isLightNav ? 'text-[#080808]' : 'text-[#F7F7F5]'}`}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <Link to="/" className="shrink-0">
            <DawranLogo dark={!isLightNav} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setActiveMega('shop')}
            >
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 text-xs lg:text-[13px] font-medium tracking-[0.04em] transition-colors py-2 ${
                    isActive
                      ? 'text-[#C6A66B]'
                      : isLightNav
                      ? 'text-[#080808] hover:text-[#C6A66B]'
                      : 'text-[#F7F7F5] hover:text-[#C6A66B]'
                  }`
                }
              >
                <span>Watches</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </NavLink>
            </div>

            <NavLink to="/wallets" className={navLinkClass}>
              Wallets
            </NavLink>

            <NavLink to="/shop" className={navLinkClass}>
              All Products
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4 sm:gap-5 relative lg:ml-8">
            {/* Pill Search Bar */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="hidden md:flex items-center justify-between bg-white text-[#080808] rounded-full px-4 py-1 w-44 lg:w-52 shadow-sm hover:shadow transition-shadow cursor-pointer"
            >
              <span className="text-xs text-[#888888]">Search...</span>
              <Search className="w-3.5 h-3.5 text-[#080808]" />
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className={`md:hidden p-1.5 hover:text-[#C6A66B] transition-colors ${
                isLightNav ? 'text-[#080808]' : 'text-[#F7F7F5]'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Cart Icon */}
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Shopping bag"
              className={`relative p-1.5 hover:text-[#C6A66B] transition-colors cursor-pointer ${
                isLightNav ? 'text-[#080808]' : 'text-[#F7F7F5]'
              }`}
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#C6A66B] text-[#080808] text-[10px] font-bold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Animated 3-Line Hamburger (Desktop only) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menu"
              className="hidden lg:flex p-1.5 flex-col justify-center items-center gap-[4px] w-8 h-8 cursor-pointer group"
            >
              <span
                className={`block w-5 h-[1.8px] group-hover:bg-[#C6A66B] transition-all duration-300 ${
                  isLightNav ? 'bg-[#080808]' : 'bg-[#F7F7F5]'
                } ${mobileOpen ? 'rotate-45 translate-y-[5.8px]' : ''}`}
              />
              <span
                className={`block w-5 h-[1.8px] group-hover:bg-[#C6A66B] transition-all duration-300 ${
                  isLightNav ? 'bg-[#080808]' : 'bg-[#F7F7F5]'
                } ${mobileOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`block w-5 h-[1.8px] group-hover:bg-[#C6A66B] transition-all duration-300 ${
                  isLightNav ? 'bg-[#080808]' : 'bg-[#F7F7F5]'
                } ${mobileOpen ? '-rotate-45 -translate-y-[5.8px]' : ''}`}
              />
            </button>

            {/* Desktop Quick Menu (Profile & Favorites) */}
            {mobileOpen && (
              <div className="hidden lg:block absolute right-0 top-full mt-2 w-56 bg-white text-[#080808] rounded-xl shadow-2xl border border-[#EEEEEC] py-2 z-50">
                <Link
                  to="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-[#F7F7F5] transition-colors"
                >
                  <User className="w-4 h-4 text-[#080808]" />
                  <span>Profile</span>
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-4 py-2.5 text-sm font-medium hover:bg-[#F7F7F5] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Heart className="w-4 h-4 text-[#080808]" />
                    <span>Favorites</span>
                  </span>
                  {wishlistCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#C6A66B] text-[#080808] text-[10px] font-bold">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        {activeMega && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#EEEEEC] shadow-xl z-40">
            <div className="max-w-7xl mx-auto px-8 py-8">
              {activeMega === 'shop' ? (
                <div className="grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.16em] text-[#666666] font-semibold mb-3">
                      Categories
                    </h4>
                    <ul className="space-y-2.5 text-sm">
                      <li>
                        <Link
                          to="/shop"
                          onClick={() => setActiveMega(null)}
                          className="hover:text-[#C6A66B] font-medium"
                        >
                          All Watches
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/collections/men"
                          onClick={() => setActiveMega(null)}
                          className="hover:text-[#C6A66B] font-medium"
                        >
                          Men&apos;s Watches
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/collections/women"
                          onClick={() => setActiveMega(null)}
                          className="hover:text-[#C6A66B] font-medium"
                        >
                          Women&apos;s Watches
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-[0.16em] text-[#666666] font-semibold mb-3">
                      By Style
                    </h4>
                    <ul className="space-y-2.5 text-sm">
                      <li>
                        <Link
                          to="/collections/classic"
                          onClick={() => setActiveMega(null)}
                          className="hover:text-[#C6A66B]"
                        >
                          Classic Dress
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/collections/chronograph"
                          onClick={() => setActiveMega(null)}
                          className="hover:text-[#C6A66B]"
                        >
                          Chronograph &amp; Diver
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/collections/elite"
                          onClick={() => setActiveMega(null)}
                          className="hover:text-[#C6A66B]"
                        >
                          Sport Luxury
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-2 bg-[#F7F7F5] rounded-lg p-5 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#C6A66B] font-bold">
                        Featured Timepiece
                      </span>
                      <h5 className="font-heading text-lg font-bold text-[#080808] mt-1">
                        DAWRAN Royal Integrated
                      </h5>
                      <p className="text-xs text-[#666666] mt-1 max-w-xs">
                        Architectural octagonal bezel with brushed 316L steel bracelet.
                      </p>
                      <Link
                        to="/product/dawran-royal-integrated"
                        onClick={() => setActiveMega(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] mt-3 text-[#080808] hover:text-[#C6A66B]"
                      >
                        <span>Explore Watch</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <img
                      src="/images/watches/watch-royal-chrono.png"
                      alt="DAWRAN Royal Integrated"
                      className="w-28 h-28 object-contain"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-5">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.id}
                      to={`/collections/${col.slug}`}
                      onClick={() => setActiveMega(null)}
                      className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#F7F7F5] transition-colors group"
                    >
                      <div className="w-16 h-16 bg-[#F7F7F5] rounded p-2 shrink-0 flex items-center justify-center">
                        <img
                          src={col.image}
                          alt={col.name}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div>
                        <h5 className="font-heading text-sm font-semibold text-[#080808] group-hover:text-[#C6A66B]">
                          {col.name}
                        </h5>
                        <p className="text-xs text-[#666666] line-clamp-1 mt-0.5">
                          {col.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Slide-In Navigation */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[95] bg-[#080808]/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] bg-white h-full p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#EEEEEC]">
                <DawranLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1.5 rounded-full hover:bg-[#EEEEEC]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col space-y-4 text-base font-heading font-semibold">
                <Link to="/" onClick={() => setMobileOpen(false)}>
                  Home
                </Link>
                <Link to="/shop" onClick={() => setMobileOpen(false)}>
                  Watches
                </Link>
                <Link to="/wallets" onClick={() => setMobileOpen(false)}>
                  Wallets
                </Link>
                <Link to="/shop" onClick={() => setMobileOpen(false)}>
                  All Products
                </Link>
                <Link to="/about" onClick={() => setMobileOpen(false)}>
                  About
                </Link>
                <Link to="/contact" onClick={() => setMobileOpen(false)}>
                  Contact
                </Link>
                <Link to="/track-order" onClick={() => setMobileOpen(false)}>
                  Track Order
                </Link>
                <Link to="/account" onClick={() => setMobileOpen(false)}>
                  Account
                </Link>
              </nav>
            </div>

            <div className="pt-6 border-t border-[#EEEEEC] text-xs text-[#666666] space-y-2">
              <p>Need assistance? Visit our FAQ or Contact page.</p>
              <Link
                to="/faq"
                onClick={() => setMobileOpen(false)}
                className="inline-block font-semibold text-[#080808] underline"
              >
                Help &amp; FAQ
              </Link>
            </div>
          </div>
        </div>
      )}

      <SearchDrawer isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
