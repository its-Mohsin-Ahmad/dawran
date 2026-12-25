import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Truck,
  RefreshCw,
  ShieldCheck,
  Headphones,
  Star,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { PRODUCTS } from '../data/products';
import { COLLECTIONS } from '../data/collections';

const CATEGORY_CIRCLES = [
  { label: 'French Muller', to: '/product/dawran-french-muller', image: '/images/watches/fm-red.png', bg: 'linear-gradient(135deg, #D63838 0%, #6E1414 100%)' },
  { label: 'Casio', to: '/product/dawran-casio-original', image: '/images/watches/casio-1.png', bg: 'linear-gradient(135deg, #4B5563 0%, #111827 100%)' },
  { label: 'Hublot', to: '/product/dawran-hublot-edition', image: '/images/watches/hublot-1.png', bg: 'linear-gradient(135deg, #475569 0%, #1E293B 100%)' },
  { label: 'Lado', to: '/product/dawran-lado', image: '/images/watches/lado-1.png', bg: 'linear-gradient(135deg, #1D4ED8 0%, #0A1E4A 100%)' },
  { label: 'Naviforce', to: '/product/dawran-naviforce', image: '/images/watches/naviforce-1.png', bg: 'linear-gradient(135deg, #334E68 0%, #102A43 100%)' },
  { label: 'Rolex Couple', to: '/product/dawran-rolex-couple-set', image: '/images/watches/rolex-couple-1.png', bg: 'linear-gradient(135deg, #C6A66B 0%, #6E5322 100%)' },
];

const SAMPLE_REVIEWS = [
  {
    id: 1,
    name: 'Hamza Tariq',
    city: 'Lahore',
    watch: 'DAWRAN Royal Integrated',
    text: 'The brushed steel finish and weight on the wrist feel truly international. Easily my favorite daily timepiece.',
  },
  {
    id: 2,
    name: 'Ayesha Siddiqui',
    city: 'Karachi',
    watch: 'DAWRAN Heritage Sovereign',
    text: 'Minimalist champagne gold that pairs effortlessly with both formal and casual outfits. Packaging was immaculate.',
  },
  {
    id: 3,
    name: 'Bilal Mahmood',
    city: 'Islamabad',
    watch: 'DAWRAN Elite Midnight',
    text: 'The midnight blue dial catches light beautifully, and the FKM rubber strap is remarkably comfortable.',
  },
];

export default function Home() {
  const [quickView, setQuickView] = useState(null);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [activePromise, setActivePromise] = useState(0);
  const [activeBrand, setActiveBrand] = useState(2);
  const carouselRef = useRef(null);

  const bestSellers = PRODUCTS.filter((p) => p.bestSeller);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival);

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir * 320,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      {/* B. Cinematic Liquid Hero Slider */}
      <HeroSlider />

      {/* C. Brand Circles Strip (Directly Below Hero with Up-Down Float Animation) */}
      <section className="bg-white py-8 border-b border-[#EEEEEC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-6">
            {CATEGORY_CIRCLES.map((cat, idx) => (
              <Link
                key={cat.label}
                to={cat.to}
                className="group flex flex-col items-center text-center gap-2.5"
              >
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full animate-circle-shrink transition-transform duration-300 shadow-inner"
                    style={{
                      background: cat.bg,
                      animationDelay: `${idx * 0.25}s`,
                    }}
                  />
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="absolute w-20 h-20 sm:w-23 sm:h-23 object-contain animate-watch-pulse drop-shadow-md"
                    style={{ animationDelay: `${idx * 0.25}s` }}
                  />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#080808] group-hover:text-[#C6A66B] transition-colors">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* D. Top 2-Column Promotional Banners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-[#F7F7F5] via-[#EFECE6] to-[#E3DFD6] rounded-xl p-8 flex items-center justify-between gap-4 overflow-hidden group">
            <div className="space-y-2.5 max-w-xs">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] font-bold">
                Best Deal
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#080808]">
                TIME IS YOUR SIGNATURE
              </h2>
              <p className="text-sm text-[#555555]">
                Up to 17% off on our F.R.M Yachting Emerald Diamond edition.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#080808] text-[#F7F7F5] text-xs uppercase tracking-[0.14em] font-semibold px-5 py-2.5 rounded mt-2 hover:bg-[#171717] transition-colors"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <img
              src="/images/watches/promo-frm-green.jpg"
              alt="F.R.M Yachting Emerald"
              className="w-32 sm:w-44 h-auto object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="bg-gradient-to-br from-[#F7F7F5] via-[#E9EEF5] to-[#DCE4F0] rounded-xl p-8 flex items-center justify-between gap-4 overflow-hidden group">
            <div className="space-y-2.5 max-w-xs">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] font-bold">
                New Arrival
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#080808]">
                DISCOVER TIMELESS ELEGANCE
              </h2>
              <p className="text-sm text-[#555555]">
                Explore the new Bugatti Rose Gold &amp; Cobalt Skeleton.
              </p>
              <Link
                to="/product/dawran-bugatti"
                className="inline-flex items-center gap-2 bg-[#080808] text-[#F7F7F5] text-xs uppercase tracking-[0.14em] font-semibold px-5 py-2.5 rounded mt-2 hover:bg-[#171717] transition-colors"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <img
              src="/images/watches/promo-bugatti-blue.jpg"
              alt="DAWRAN Bugatti Rose Gold"
              className="w-32 sm:w-44 h-auto object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* E. Best Sellers (4-column grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] text-[#C6A66B] font-semibold">
              Curated Favorites
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#080808] mt-1">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs uppercase tracking-[0.14em] font-semibold text-[#080808] hover:text-[#C6A66B] inline-flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p, c) => setQuickView({ product: p, color: c })}
            />
          ))}
        </div>
      </section>

      {/* Ben 10 x DAWRAN Official Partnership Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Link
          to="/shop"
          className="block transition-transform duration-300 hover:scale-[1.01]"
        >
          <img
            src="/images/ben10-dawran-banner.png"
            alt="Ben 10 x DAWRAN Official Partnership - Live Now"
            className="w-full h-auto sm:h-[38vh] object-contain"
          />
        </Link>
      </section>

      {/* F. Mid-Page Promotional Banners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/collections/royal"
            className="bg-[#171717] text-[#F7F7F5] rounded-xl p-8 flex items-center justify-between gap-4 group overflow-hidden"
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] font-semibold">
                A New Standard of Luxury
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold mt-1">
                ROYAL INTEGRATED
              </h3>
              <p className="text-xs sm:text-sm text-[#C9C9C9] mt-1">
                Brushed 316L steel &amp; octagonal bezel.
              </p>
            </div>
            <img
              src="/images/watches/watch-royal-chrono.png"
              alt="Royal Integrated"
              className="w-28 sm:w-36 h-auto object-contain group-hover:scale-105 transition-transform duration-500"
            />
          </Link>

          <Link
            to="/collections/heritage"
            className="bg-[#080808] text-[#F7F7F5] rounded-xl p-8 flex items-center justify-between gap-4 group overflow-hidden"
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] font-semibold">
                Limited Edition
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold mt-1">
                HERITAGE SOVEREIGN
              </h3>
              <p className="text-xs sm:text-sm text-[#C9C9C9] mt-1">
                Champagne gold &amp; deep onyx dial.
              </p>
            </div>
            <img
              src="/images/watches/watch-champagne-gold.png"
              alt="Heritage Sovereign"
              className="w-28 sm:w-36 h-auto object-contain group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
        </div>
      </section>

      {/* G. New Arrivals (Horizontal Product Carousel) */}
      <section className="bg-white py-16 border-y border-[#EEEEEC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] text-[#C6A66B] font-semibold">
                Just Landed
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#080808] mt-1">
                New Arrivals
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll left"
                className="w-9 h-9 rounded-full border border-[#C9C9C9] flex items-center justify-center hover:bg-[#080808] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll right"
                className="w-9 h-9 rounded-full border border-[#C9C9C9] flex items-center justify-center hover:bg-[#080808] hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto no-scrollbar pb-2 snap-x"
          >
            {newArrivals.map((product) => (
              <div
                key={product.id}
                className="min-w-[260px] sm:min-w-[285px] snap-start"
              >
                <ProductCard
                  product={product}
                  onQuickView={(p, c) => setQuickView({ product: p, color: c })}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G2. Iconic Watchmakers 3D Fanned Brand Cards */}
      <section className="bg-white py-16 border-b border-[#EEEEEC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C6A66B] font-semibold">
              Horological Heritage
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#080808] mt-1">
              Brands We Deal
            </h2>
          </div>

          {/* Mobile: Clean 2-column grid */}
          <div className="grid grid-cols-2 gap-3 sm:hidden">
            {[
              {
                name: 'Rolex',
                sub: 'GENEVE',
                logo: (
                  <svg viewBox="0 0 64 48" className="w-11 h-8" fill="none">
                    <path d="M12 36L8 16L20 25L32 10L44 25L56 16L52 36H12Z" fill="#C6A66B" stroke="#8C6D32" strokeWidth="1.5" />
                    <circle cx="8" cy="14" r="2.5" fill="#C6A66B" />
                    <circle cx="20" cy="22" r="2" fill="#C6A66B" />
                    <circle cx="32" cy="8" r="2.8" fill="#C6A66B" />
                    <circle cx="44" cy="22" r="2" fill="#C6A66B" />
                    <circle cx="56" cy="14" r="2.5" fill="#C6A66B" />
                    <ellipse cx="32" cy="39" rx="20" ry="3" fill="#C6A66B" />
                  </svg>
                ),
              },
              {
                name: 'Tissot',
                sub: '1853',
                logo: (
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-0.5 text-[10px] font-black">
                      <span className="bg-[#080808] text-white px-1.5 py-0.5 leading-none">T</span>
                      <span className="bg-[#D52B1E] text-white px-1.5 py-0.5 leading-none">+</span>
                    </div>
                    <span className="font-heading text-sm font-extrabold tracking-[0.14em] text-[#080808] mt-1">TISSOT</span>
                  </div>
                ),
              },
              {
                name: 'Hublot',
                sub: 'HB · GENEVE',
                logo: (
                  <div className="flex flex-col items-center">
                    <span className="font-heading text-xl font-black italic tracking-tighter text-[#080808] leading-none">H</span>
                    <span className="font-heading text-[11px] font-extrabold tracking-[0.2em] text-[#080808] mt-1">HUBLOT</span>
                  </div>
                ),
              },
              {
                name: 'RADO',
                sub: 'SWITZERLAND',
                logo: (
                  <div className="flex flex-col items-center">
                    <span className="font-heading text-lg font-black tracking-[0.18em] text-[#080808]">RADO</span>
                    <span className="text-[7px] tracking-[0.24em] text-[#666666] mt-0.5">SWITZERLAND</span>
                  </div>
                ),
              },
              {
                name: 'Audemars Piguet',
                sub: 'LE BRASSUS',
                logo: <span className="font-serif text-3xl font-bold italic tracking-tighter text-[#080808]">AP</span>,
              },
              {
                name: 'Patek Philippe',
                sub: 'GENEVE',
                logo: (
                  <div className="flex flex-col items-center">
                    <svg viewBox="0 0 32 32" className="w-6 h-6 text-[#C6A66B]" fill="currentColor">
                      <path d="M16 2L19 11L28 8L22 16L28 24L19 21L16 30L13 21L4 24L10 16L4 8L13 11L16 2Z" />
                    </svg>
                    <span className="text-[8px] font-semibold tracking-[0.14em] text-[#080808] mt-1">PATEK PHILIPPE</span>
                  </div>
                ),
              },
            ].map((brand) => (
              <div
                key={brand.name}
                className="bg-white rounded-2xl border border-[#EEEEEC] shadow-sm p-4 h-36 flex flex-col items-center justify-center text-center"
              >
                <div className="h-12 flex items-center justify-center mb-1.5">{brand.logo}</div>
                <span className="font-heading text-xs font-bold text-[#080808]">{brand.name}</span>
                <span className="text-[8px] uppercase tracking-[0.14em] text-[#888888] mt-0.5">{brand.sub}</span>
              </div>
            ))}
          </div>

          {/* Desktop/Tablet: 3D Fanned Cards */}
          <div className="hidden sm:flex items-center justify-center py-4">
            <div className="flex items-center justify-center -space-x-8 md:-space-x-10">
              {[
                {
                  name: 'Rolex',
                  sub: 'GENEVE',
                  logo: (
                    <svg viewBox="0 0 64 48" className="w-12 h-9" fill="none">
                      <path
                        d="M12 36L8 16L20 25L32 10L44 25L56 16L52 36H12Z"
                        fill="#C6A66B"
                        stroke="#8C6D32"
                        strokeWidth="1.5"
                      />
                      <circle cx="8" cy="14" r="2.5" fill="#C6A66B" />
                      <circle cx="20" cy="22" r="2" fill="#C6A66B" />
                      <circle cx="32" cy="8" r="2.8" fill="#C6A66B" />
                      <circle cx="44" cy="22" r="2" fill="#C6A66B" />
                      <circle cx="56" cy="14" r="2.5" fill="#C6A66B" />
                      <ellipse cx="32" cy="39" rx="20" ry="3" fill="#C6A66B" />
                    </svg>
                  ),
                },
                {
                  name: 'Tissot',
                  sub: '1853',
                  logo: (
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-0.5 text-[11px] font-black">
                        <span className="bg-[#080808] text-white px-1.5 py-0.5 leading-none">T</span>
                        <span className="bg-[#D52B1E] text-white px-1.5 py-0.5 leading-none">+</span>
                      </div>
                      <span className="font-heading text-base font-extrabold tracking-[0.14em] text-[#080808] mt-1">
                        TISSOT
                      </span>
                    </div>
                  ),
                },
                {
                  name: 'Hublot',
                  sub: 'HB · GENEVE',
                  logo: (
                    <div className="flex flex-col items-center">
                      <span className="font-heading text-2xl font-black italic tracking-tighter text-[#080808] leading-none">
                        H
                      </span>
                      <span className="font-heading text-xs font-extrabold tracking-[0.2em] text-[#080808] mt-1">
                        HUBLOT
                      </span>
                    </div>
                  ),
                },
                {
                  name: 'RADO',
                  sub: 'SWITZERLAND',
                  logo: (
                    <div className="flex flex-col items-center">
                      <span className="font-heading text-xl font-black tracking-[0.18em] text-[#080808]">
                        RADO
                      </span>
                      <span className="text-[8px] tracking-[0.26em] text-[#666666] mt-0.5">
                        SWITZERLAND
                      </span>
                    </div>
                  ),
                },
                {
                  name: 'Audemars Piguet',
                  sub: 'LE BRASSUS',
                  logo: (
                    <span className="font-serif text-4xl font-bold italic tracking-tighter text-[#080808]">
                      AP
                    </span>
                  ),
                },
                {
                  name: 'Patek Philippe',
                  sub: 'GENEVE',
                  logo: (
                    <div className="flex flex-col items-center">
                      <svg viewBox="0 0 32 32" className="w-7 h-7 text-[#C6A66B]" fill="currentColor">
                        <path d="M16 2L19 11L28 8L22 16L28 24L19 21L16 30L13 21L4 24L10 16L4 8L13 11L16 2Z" />
                      </svg>
                      <span className="text-[9px] font-semibold tracking-[0.16em] text-[#080808] mt-1">
                        PATEK PHILIPPE
                      </span>
                    </div>
                  ),
                },
              ].map((brand, idx) => {
                const dist = Math.abs(activeBrand - idx);
                const scaleClass =
                  dist === 0
                    ? 'scale-110 z-30 shadow-[0_24px_48px_rgba(8,8,8,0.14)] border-[#C6A66B]'
                    : dist === 1
                    ? 'scale-95 z-20 opacity-95 shadow-lg border-[#EEEEEC]'
                    : 'scale-85 z-10 opacity-80 shadow-md border-[#EEEEEC]';

                return (
                  <button
                    key={brand.name}
                    type="button"
                    onMouseEnter={() => setActiveBrand(idx)}
                    onClick={() => setActiveBrand(idx)}
                    className={`w-36 sm:w-44 md:w-48 h-44 sm:h-52 bg-white rounded-2xl border p-5 flex flex-col items-center justify-center text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${scaleClass}`}
                  >
                    <div className="h-16 flex items-center justify-center mb-2">
                      {brand.logo}
                    </div>
                    <span className="font-heading text-xs sm:text-sm font-bold text-[#080808]">
                      {brand.name}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.16em] text-[#888888] mt-0.5">
                      {brand.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* H. Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.18em] text-[#C6A66B] font-semibold">
            Explore by Identity
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#080808] mt-1">
            Featured Collections
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COLLECTIONS.slice(0, 3).map((col) => (
            <Link
              key={col.id}
              to={`/collections/${col.slug}`}
              className="group relative bg-[#171717] text-[#F7F7F5] rounded-xl p-8 flex flex-col justify-between min-h-[320px] overflow-hidden"
            >
              <div className="relative z-10">
                <h3 className="font-heading text-2xl font-bold">{col.name}</h3>
                <p className="text-xs text-[#C9C9C9] mt-2 max-w-[220px]">
                  {col.tagline}
                </p>
              </div>
              <img
                src={col.image}
                alt={col.name}
                className="w-44 h-44 object-contain self-end my-4 group-hover:scale-110 transition-transform duration-500"
              />
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#C6A66B]">
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* H2. Split Editorial Bento Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Large Editorial Image */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden min-h-[420px] lg:min-h-[540px] group">
            <img
              src="/images/dawran-vision-editorial.jpg"
              alt="DAWRAN Vision — Rethinking Possibilities"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-[#080808]/20 to-transparent flex flex-col justify-end items-center text-center p-8 text-[#F7F7F5]">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold">
                Vision 2026
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold mt-1">
                Rethinking Possibilities
              </h3>
              <Link
                to="/about"
                className="mt-4 inline-flex items-center gap-2 border border-white/60 text-white px-6 py-2 rounded-full text-xs font-semibold hover:bg-white hover:text-[#080808] transition-colors"
              >
                Read more
              </Link>
            </div>
          </div>

          {/* Right 2x2 Watch Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              {
                label: 'French Muller',
                image: '/images/watches/fm-red.png',
                to: '/product/dawran-french-muller',
              },
              {
                label: 'Hublot',
                image: '/images/watches/hublot-2.png',
                to: '/product/dawran-hublot-edition',
              },
              {
                label: 'Casio',
                image: '/images/watches/casio-1.png',
                to: '/product/dawran-casio-original',
              },
              {
                label: 'Rolex Couple',
                image: '/images/watches/rolex-couple-1.png',
                to: '/product/dawran-rolex-couple-set',
              },
            ].map((card) => (
              <Link
                key={card.label}
                to={card.to}
                className="group bg-white border border-[#EEEEEC] rounded-2xl p-5 flex flex-col justify-between hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#666666]">
                    {card.label}
                  </span>
                  <span className="w-6 h-6 rounded-full bg-[#080808] text-white flex items-center justify-center group-hover:bg-[#C6A66B] group-hover:text-[#080808] transition-colors">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
                <div className="flex-1 flex items-center justify-center py-4">
                  <img
                    src={card.image}
                    alt={card.label}
                    className="w-44 sm:w-48 h-44 sm:h-48 object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* I. Brand Story */}
      <section className="bg-[#080808] text-[#F7F7F5] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.22em] text-[#C6A66B] font-semibold">
            The DAWRAN Philosophy
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            MORE THAN A WATCH. A STATEMENT OF TIME.
          </h2>
          <p className="text-sm sm:text-base text-[#C9C9C9] max-w-2xl mx-auto leading-relaxed">
            Every DAWRAN timepiece is conceived with architectural restraint—balancing sapphire clarity, brushed 316L steel, and enduring proportions that transcend passing trends.
          </p>
          <div className="pt-2">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border border-[#C6A66B] text-[#C6A66B] px-7 py-3 rounded text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#C6A66B] hover:text-[#080808] transition-colors"
            >
              <span>Read Our Story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* J. Customer Reviews (Sample Content) */}
      <section className="bg-white py-16 border-b border-[#EEEEEC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#888888] font-semibold">
            Client Impressions (Sample Reviews)
          </span>
          <div className="mt-6 bg-[#F7F7F5] rounded-xl p-8 sm:p-10">
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#C6A66B] text-[#C6A66B]" />
              ))}
            </div>
            <p className="font-heading text-lg sm:text-xl font-medium text-[#080808] leading-relaxed">
              &ldquo;{SAMPLE_REVIEWS[reviewIdx].text}&rdquo;
            </p>
            <div className="mt-5 text-xs uppercase tracking-[0.14em] text-[#666666]">
              <strong className="text-[#080808]">
                {SAMPLE_REVIEWS[reviewIdx].name}
              </strong>{' '}
              · {SAMPLE_REVIEWS[reviewIdx].city} · {SAMPLE_REVIEWS[reviewIdx].watch}
            </div>
            <div className="flex justify-center gap-2 mt-6">
              {SAMPLE_REVIEWS.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setReviewIdx(i)}
                  aria-label={`Review ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === reviewIdx ? 'w-6 bg-[#080808]' : 'w-2 bg-[#C9C9C9]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* K. DAWRAN Promise (Hover Collapsible Cards) */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#080808] mb-8">
            DAWRAN Promise
          </h2>
          <div className="flex flex-col lg:flex-row gap-4">
            {[
              {
                icon: ShieldCheck,
                title: 'No Questions Asked Returns',
                desc: "Not happy with your order? Send it back. We won't ask why.",
                to: '/shipping-returns',
              },
              {
                icon: RefreshCw,
                title: 'Easy 7 Days Replacement',
                desc: 'Quick and hassle-free replacement within 7 days of delivery.',
                to: '/shipping-returns',
              },
              {
                icon: Truck,
                title: 'FREE Shipping',
                desc: 'Complimentary express shipping across Pakistan on orders above PKR 25,000.',
                to: '/shipping-returns',
              },
              {
                icon: Headphones,
                title: 'Easy Warranty Claim',
                desc: '2-year international movement warranty with dedicated concierge support.',
                to: '/faq',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              const isActive = activePromise === idx;
              return (
                <div
                  key={item.title}
                  onMouseEnter={() => setActivePromise(idx)}
                  onClick={() => setActivePromise(idx)}
                  className={`group rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-[240px] lg:h-[260px] cursor-pointer transition-[flex-grow,background-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${
                    isActive
                      ? 'lg:flex-[2.2] bg-[#080808] text-[#F7F7F5]'
                      : 'lg:flex-1 bg-[#F7F7F5] text-[#080808] hover:bg-[#EEEEEC]'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ease-out ${
                      isActive
                        ? 'bg-[#171717] text-[#C6A66B] scale-110 rotate-6 shadow-md'
                        : 'bg-white text-[#080808] group-hover:scale-110 group-hover:-rotate-6'
                    }`}
                  >
                    <Icon className="w-5 h-5 transition-transform duration-500" />
                  </div>

                  <div className="mt-8">
                    <h3 className="font-heading text-lg font-bold leading-snug">
                      {item.title}
                    </h3>
                    <div
                      className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'grid-rows-[1fr] opacity-100 mt-2.5'
                          : 'grid-rows-[0fr] opacity-0 mt-0'
                      }`}
                    >
                      <div className="overflow-hidden space-y-4">
                        <p className="text-xs sm:text-sm text-[#C9C9C9] leading-relaxed max-w-sm">
                          {item.desc}
                        </p>
                        <Link
                          to={item.to}
                          className="inline-flex items-center gap-2 bg-white text-[#080808] px-4 py-2 rounded-full text-xs font-semibold hover:bg-[#C6A66B] transition-colors"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {quickView && (
        <QuickViewModal
          product={quickView.product}
          initialColor={quickView.color}
          onClose={() => setQuickView(null)}
        />
      )}
    </div>
  );
}
