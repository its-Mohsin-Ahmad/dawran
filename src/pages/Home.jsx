import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Truck,
  RefreshCw,
  ShieldCheck,
  Headphones,
  Star,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';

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

const SHOWCASE_CARDS = [
  {
    title: 'DAWRAN Watches',
    subtitle: 'Precision horology & sculpted cases',
    to: '/shop',
    image: '/images/home/card-watch.png',
    gradient: 'linear-gradient(135deg, #2C3531 0%, #171D1A 60%, #0B0E0D 100%)',
  },
  {
    title: 'DAWRAN Wallets',
    subtitle: 'Handcrafted full-grain leather',
    to: '/wallets',
    image: '/images/home/card-wallet.png',
    gradient: 'linear-gradient(135deg, #4A3222 0%, #2A1B12 60%, #140C07 100%)',
  },
  {
    title: 'DAWRAN Bags',
    subtitle: 'Refined everyday luxury carry',
    to: '/ladies-bags',
    image: '/images/home/card-bag.png',
    gradient: 'linear-gradient(135deg, #D9C6B0 0%, #B89F84 60%, #8C7358 100%)',
    lightText: false,
  },
];

export default function Home() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [activePromise, setActivePromise] = useState(0);

  return (
    <div>
      <HeroSlider />

      {/* Below Hero: Category Circles + BEST OFFERS Ribbon Banner */}
      <section className="bg-white py-8 border-b border-[#EEEEEC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-5 sm:gap-8 mb-8">
            {[
              {
                label: 'Watches',
                to: '/shop',
                image: '/images/home/circle-watch.png',
                bg: 'linear-gradient(135deg, #F97316 0%, #9A3412 100%)',
              },
              {
                label: 'Wallets',
                to: '/wallets',
                image: '/images/home/card-wallet.png',
                bg: 'linear-gradient(135deg, #7C4D32 0%, #3E2416 100%)',
              },
              {
                label: 'Bags',
                to: '/ladies-bags',
                image: '/images/home/card-bag.png',
                bg: 'linear-gradient(135deg, #D9C6B0 0%, #8C7358 100%)',
              },
            ].map((cat, idx) => (
              <Link
                key={cat.label}
                to={cat.to}
                className="group flex flex-col items-center text-center gap-2"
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
                    className="absolute w-20 h-20 sm:w-24 sm:h-24 object-contain animate-watch-pulse drop-shadow-md"
                    style={{ animationDelay: `${idx * 0.25}s` }}
                  />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#080808] group-hover:text-[#C6A66B] transition-colors">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>

        </div>

        <Link
          to="/shop"
          className="block w-[98vw] mx-auto transition-transform duration-300 hover:scale-[1.01]"
        >
          <img
            src="/images/home/best-offers-banner.png"
            alt="DAWRAN Best Offers — Shop Now"
            className="w-full h-auto object-contain"
          />
        </Link>
      </section>

      {/* Below Hero: 3 Left Rectangular Cards + Right Signature Poster */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: 3 Stacked Rectangular Gradient Boxes */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {SHOWCASE_CARDS.map((card) => {
              const isLight = card.lightText === false;
              return (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group relative rounded-2xl px-6 sm:px-8 py-5 flex items-center justify-between gap-4 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex-1 min-h-[150px]"
                  style={{ background: card.gradient }}
                >
                  <div className="space-y-1.5 z-10">
                    <h2
                      className={`font-heading text-xl sm:text-2xl font-bold ${
                        isLight ? 'text-[#080808]' : 'text-[#F7F7F5]'
                      }`}
                    >
                      {card.title}
                    </h2>
                    <p
                      className={`text-xs sm:text-sm ${
                        isLight ? 'text-[#2B241D]' : 'text-[#C9C9C9]'
                      }`}
                    >
                      {card.subtitle}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold pt-2 ${
                        isLight ? 'text-[#080808]' : 'text-[#C6A66B]'
                      }`}
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>

                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-28 h-28 sm:w-36 sm:h-36 object-contain shrink-0 group-hover:scale-105 transition-transform duration-500 drop-shadow-xl"
                  />
                </Link>
              );
            })}
          </div>

          {/* Right: DAWRAN Signature Collection Poster */}
          <div className="lg:col-span-6">
            <Link
              to="/shop"
              className="block h-full rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src="/images/home/signature-poster.jpg"
                alt="DAWRAN Signature Collection — Watches, Bags & Wallets"
                className="w-full h-full object-cover"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Client Impressions */}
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

      {/* DAWRAN Promise */}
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
    </div>
  );
}
