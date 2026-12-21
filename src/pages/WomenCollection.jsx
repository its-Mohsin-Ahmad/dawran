import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import CatalogView from '../components/CatalogView';

export default function WomenCollection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs
        items={[
          { label: 'Collections', to: '/collections' },
          { label: "Women's Watches" },
        ]}
      />

      <div className="bg-[#EEEEEC] text-[#080808] rounded-2xl p-8 sm:p-12 mb-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C9C9C9]/40">
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold">
            Refined Elegance
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold mt-2">
            Women&apos;s Watches
          </h1>
          <p className="text-sm sm:text-base text-[#555555] mt-3 leading-relaxed">
            Slender proportions, champagne gold finishes, and minimalist dials designed for effortless grace.
          </p>
        </div>
        <img
          src="/images/watches/watch-champagne-gold.png"
          alt="Women's Watches"
          className="w-36 sm:w-44 h-auto object-contain"
        />
      </div>

      <CatalogView lockedCategory="women" />
    </div>
  );
}
