import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';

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
    to: '/collections',
    image: '/images/home/card-bag.png',
    gradient: 'linear-gradient(135deg, #D9C6B0 0%, #B89F84 60%, #8C7358 100%)',
    lightText: false,
  },
];

export default function Home() {
  return (
    <div>
      <HeroSlider />

      {/* Below Hero: Category Circles + BEST OFFERS Ribbon Banner */}
      <section className="bg-white py-8 border-b border-[#EEEEEC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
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
                to: '/collections',
                image: '/images/home/card-bag.png',
                bg: 'linear-gradient(135deg, #D9C6B0 0%, #8C7358 100%)',
              },
              {
                label: 'Best Offers',
                to: '/shop',
                isBadge: true,
              },
            ].map((cat, idx) => (
              <Link
                key={cat.label}
                to={cat.to}
                className="group flex flex-col items-center text-center gap-2.5"
              >
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                  {cat.isBadge ? (
                    <div
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#0E4A34] via-[#0B3B24] to-[#062114] border-2 border-[#C6A66B] flex flex-col items-center justify-center text-center shadow-md animate-watch-pulse"
                      style={{ animationDelay: `${idx * 0.25}s` }}
                    >
                      <span className="font-heading text-xs sm:text-sm font-extrabold text-[#FACC15] leading-tight tracking-wide">
                        BEST
                        <br />
                        OFFERS
                      </span>
                    </div>
                  ) : (
                    <>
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
                    </>
                  )}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#080808] group-hover:text-[#C6A66B] transition-colors">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>

          <Link
            to="/shop"
            className="block transition-transform duration-300 hover:scale-[1.01]"
          >
            <img
              src="/images/home/best-offers-banner.png"
              alt="DAWRAN Best Offers — Shop Now"
              className="w-full h-auto object-contain"
            />
          </Link>
        </div>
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
    </div>
  );
}
