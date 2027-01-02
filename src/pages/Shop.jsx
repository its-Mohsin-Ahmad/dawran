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
import WatchesHeroSlider from '../components/WatchesHeroSlider';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { useAdmin } from '../admin/context/AdminContext';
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

export default function Shop() {
  const { products: adminProducts } = useAdmin();
  const PRODUCTS = adminProducts.filter((p) => p.status !== 'Draft');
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
      {/* Watches Hero Slider */}
      <WatchesHeroSlider />

      {/* Brand Circles Strip */}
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

      {/* Top 4-Column Category Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              tag: 'For Him',
              title: "MEN'S WATCHES",
              desc: 'Bold silhouettes in steel, ceramic & titanium.',
              to: '/collections/men',
              image: '/images/watches/promo-bugatti-blue.jpg',
              bg: 'linear-gradient(135deg, #F7F7F5 0%, #E9EEF5 55%, #DCE4F0 100%)',
            },
            {
              tag: 'For Her',
              title: 'LADIES WATCHES',
              desc: 'Slender champagne gold & diamond-set dials.',
              to: '/collections/women',
              image: '/images/watches/rolex-diamond-3.png',
              bg: 'linear-gradient(135deg, #FAF8F5 0%, #F2EAE1 55%, #E8DDD0 100%)',
            },
            {
              tag: 'Matched Pairs',
              title: 'COUPLE WATCHES',
              desc: 'Timeless his-and-hers luxury pairings.',
              to: '/product/dawran-rolex-couple-set',
              image: '/images/watches/rolex-couple-1.png',
              bg: 'linear-gradient(135deg, #F7F7F5 0%, #EFECE6 55%, #E3DFD6 100%)',
            },
            {
              tag: 'Signature Grade',
              title: 'MASTER QUALITY',
              desc: 'Precision-engineered skeleton & diver calibres.',
              to: '/collections/royal',
              image: '/images/watches/promo-frm-green.jpg',
              bg: 'linear-gradient(135deg, #F5F7F5 0%, #E6EFE9 55%, #D5E4DA 100%)',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl p-6 flex items-center justify-between gap-3 overflow-hidden group shadow-xs hover:shadow-md transition-shadow"
              style={{ background: card.bg }}
            >
              <div className="space-y-2 min-w-0">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#C6A66B] font-bold block">
                  {card.tag}
                </span>
                <h2 className="font-heading text-lg font-extrabold text-[#080808] leading-tight">
                  {card.title}
                </h2>
                <p className="text-xs text-[#555555] line-clamp-2">
                  {card.desc}
                </p>
                <Link
                  to={card.to}
                  className="inline-flex items-center gap-1.5 bg-[#080808] text-[#F7F7F5] text-[10px] uppercase tracking-[0.14em] font-semibold px-4 py-2 rounded mt-1 hover:bg-[#171717] transition-colors"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <img
                src={card.image}
                alt={card.title}
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers (No Filter Sidebar) */}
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
      <section className="w-[98vw] mx-auto pb-12">
        <Link
          to="/shop"
          className="block transition-transform duration-300 hover:scale-[1.01]"
        >
          <img
            src="/images/ben10-dawran-banner.png"
            alt="Ben 10 x DAWRAN Official Partnership - Live Now"
            className="w-full h-auto object-contain"
          />
        </Link>
      </section>

      {/* Mid-Page Promotional Banners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/collections/royal"
            className="text-[#F7F7F5] rounded-xl p-8 flex items-center justify-between gap-4 group overflow-hidden shadow-md"
            style={{
              background: 'linear-gradient(135deg, #2C3E50 0%, #1B2631 55%, #0D1117 100%)',
            }}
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
            className="text-[#F7F7F5] rounded-xl p-8 flex items-center justify-between gap-4 group overflow-hidden shadow-md"
            style={{
              background: 'linear-gradient(135deg, #4A3B28 0%, #2B2216 55%, #120E09 100%)',
            }}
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

      {/* New Arrivals Horizontal Carousel */}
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

      {/* Brands We Deal */}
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

          <div className="grid grid-cols-2 gap-3 sm:hidden">
            {[
              { name: 'Rolex', sub: 'GENEVE', logo: <img src="/images/brands/rolex.jpg" alt="Rolex" className="h-10 w-auto object-contain mix-blend-multiply" /> },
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
              { name: 'Hublot', sub: 'HB · GENEVE', logo: <img src="/images/brands/hublot.jpg" alt="Hublot" className="h-10 w-auto object-contain mix-blend-multiply" /> },
              { name: 'RADO', sub: 'SWITZERLAND', logo: <img src="/images/brands/rado.jpg" alt="RADO" className="h-9 w-auto object-contain mix-blend-multiply" /> },
              { name: 'Audemars Piguet', sub: 'LE BRASSUS', logo: <img src="/images/brands/ap.jpg" alt="Audemars Piguet" className="h-10 w-auto object-contain mix-blend-multiply" /> },
              { name: 'Patek Philippe', sub: 'GENEVE', logo: <img src="/images/brands/patek.jpg" alt="Patek Philippe" className="h-11 w-auto object-contain mix-blend-multiply" /> },
            ].map((brand) => (
              <div
                key={brand.name}
                className="bg-gradient-to-br from-white via-[#FAF9F6] to-[#EFECE6] rounded-2xl border border-[#EEEEEC] shadow-sm p-4 h-36 flex flex-col items-center justify-center text-center"
              >
                <div className="h-12 flex items-center justify-center mb-1.5">{brand.logo}</div>
                <span className="font-heading text-xs font-bold text-[#080808]">{brand.name}</span>
                <span className="text-[8px] uppercase tracking-[0.14em] text-[#888888] mt-0.5">{brand.sub}</span>
              </div>
            ))}
          </div>

          <div className="hidden sm:flex items-center justify-center py-4">
            <div className="flex items-center justify-center -space-x-8 md:-space-x-10">
              {[
                { name: 'Rolex', sub: 'GENEVE', logo: <img src="/images/brands/rolex.jpg" alt="Rolex" className="h-12 w-auto object-contain mix-blend-multiply" /> },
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
                { name: 'Hublot', sub: 'HB · GENEVE', logo: <img src="/images/brands/hublot.jpg" alt="Hublot" className="h-12 w-auto object-contain mix-blend-multiply" /> },
                { name: 'RADO', sub: 'SWITZERLAND', logo: <img src="/images/brands/rado.jpg" alt="RADO" className="h-11 w-auto object-contain mix-blend-multiply" /> },
                { name: 'Audemars Piguet', sub: 'LE BRASSUS', logo: <img src="/images/brands/ap.jpg" alt="Audemars Piguet" className="h-12 w-auto object-contain mix-blend-multiply" /> },
                { name: 'Patek Philippe', sub: 'GENEVE', logo: <img src="/images/brands/patek.jpg" alt="Patek Philippe" className="h-14 w-auto object-contain mix-blend-multiply" /> },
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
                    className={`w-36 sm:w-44 md:w-48 h-44 sm:h-52 bg-gradient-to-br from-white via-[#FAF9F6] to-[#EFECE6] rounded-2xl border p-5 flex flex-col items-center justify-center text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${scaleClass}`}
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

      {/* Featured Collections */}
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
              className="group relative text-[#F7F7F5] rounded-xl p-8 flex flex-col justify-between min-h-[320px] overflow-hidden shadow-md"
              style={{
                background: 'linear-gradient(135deg, #2E3440 0%, #1C2026 55%, #0D0F12 100%)',
              }}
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

      {/* Split Editorial Bento Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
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

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              { label: 'French Muller', image: '/images/watches/fm-red.png', to: '/product/dawran-french-muller' },
              { label: 'Hublot', image: '/images/watches/hublot-2.png', to: '/product/dawran-hublot-edition' },
              { label: 'Casio', image: '/images/watches/casio-1.png', to: '/product/dawran-casio-original' },
              { label: 'Rolex Couple', image: '/images/watches/rolex-couple-1.png', to: '/product/dawran-rolex-couple-set' },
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

      {/* Brand Story */}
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
