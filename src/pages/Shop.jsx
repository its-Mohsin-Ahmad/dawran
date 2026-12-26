import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import CatalogView from '../components/CatalogView';

export default function Shop() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: 'Shop All Watches' }]} />

      <div
        className="text-[#F7F7F5] rounded-2xl p-8 sm:p-12 mb-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md"
        style={{
          background: 'linear-gradient(135deg, #233342 0%, #16202A 55%, #0B0F14 100%)',
        }}
      >
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold">
            DAWRAN Horology
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold mt-2">
            Discover DAWRAN
          </h1>
          <p className="text-sm sm:text-base text-[#C9C9C9] mt-3 leading-relaxed">
            Explore our complete collection of luxury timepieces—engineered with sapphire crystal, 316L stainless steel, and architectural precision.
          </p>
        </div>
        <img
          src="/images/watches/watch-royal-chrono.png"
          alt="Discover DAWRAN"
          className="w-36 sm:w-44 h-auto object-contain"
        />
      </div>

      <CatalogView />
    </div>
  );
}
