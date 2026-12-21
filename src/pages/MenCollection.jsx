import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import CatalogView from '../components/CatalogView';

export default function MenCollection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs
        items={[
          { label: 'Collections', to: '/collections' },
          { label: "Men's Watches" },
        ]}
      />

      <div className="bg-[#171717] text-[#F7F7F5] rounded-2xl p-8 sm:p-12 mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold">
            Masculine Precision
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold mt-2">
            Men&apos;s Watches
          </h1>
          <p className="text-sm sm:text-base text-[#C9C9C9] mt-3 leading-relaxed">
            Commanding silhouettes in brushed 316L steel, ceramic, and titanium. Crafted for boardrooms, evenings, and everything between.
          </p>
        </div>
        <img
          src="/images/watches/watch-emerald-diver.png"
          alt="Men's Watches"
          className="w-36 sm:w-44 h-auto object-contain"
        />
      </div>

      <CatalogView lockedCategory="men" />
    </div>
  );
}
