import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `text-xs lg:text-[13px] font-medium tracking-[0.04em] transition-colors py-2 ${
      isActive ? 'text-[#C6A66B]' : 'text-[#F7F7F5] hover:text-[#C6A66B]'
    }`;

  return (
    <>
      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 rounded-b-2xl border-b border-white/15 backdrop-blur-xl ${
          scrolled
            ? 'bg-[#080808]/65 shadow-xl'
            : 'bg-[#080808]/55 shadow-lg'
        }`}
        onMouseLeave={() => setActiveMega(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[#F7F7F5]"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <Link to="/" className="shrink-0">
            <DawranLogo dark />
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
                    isActive ? 'text-[#C6A66B]' : 'text-[#F7F7F5] hover:text-[#C6A66B]'
                  }`
                }
              >
                <span>Shop</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </NavLink>
            </div>

            <NavLink to="/collections/men" className={navLinkClass}>
              Men&apos;s Watches
            </NavLink>

            <NavLink to="/collections/women" className={navLinkClass}>
              Women&apos;s Watches
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setActiveMega('collections')}
            >
              <NavLink
                to="/collections"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 text-xs lg:text-[13px] font-medium tracking-[0.04em] transition-colors py-2 ${
                    isActive ? 'text-[#C6A66B]' : 'text-[#F7F7F5] hover:text-[#C6A66B]'
                  }`
                }
              >
                <span>Collections</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </NavLink>
            </div>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-2 text-[#F7F7F5] hover:text-[#C6A66B] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 text-[#F7F7F5] hover:text-[#C6A66B] transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#C6A66B] text-[#080808] text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              aria-label="Account"
              className="hidden sm:inline-flex p-2 text-[#F7F7F5] hover:text-[#C6A66B] transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Shopping bag"
              className="relative p-2 text-[#F7F7F5] hover:text-[#C6A66B] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#C6A66B] text-[#080808] text-[10px] font-bold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>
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
                  Shop All Watches
                </Link>
                <Link to="/collections/men" onClick={() => setMobileOpen(false)}>
                  Men&apos;s Watches
                </Link>
                <Link to="/collections/women" onClick={() => setMobileOpen(false)}>
                  Women&apos;s Watches
                </Link>
                <Link to="/collections" onClick={() => setMobileOpen(false)}>
                  Collections
                </Link>
                <Link to="/about" onClick={() => setMobileOpen(false)}>
                  About DAWRAN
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
