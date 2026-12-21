import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { COLLECTIONS } from '../data/collections';

export default function Collections() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: 'Collections' }]} />

      <div className="max-w-2xl mb-10">
        <span className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold">
          Curated Series
        </span>
        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#080808] mt-2">
          DAWRAN Collections
        </h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3 leading-relaxed">
          Six distinct horological identities, each crafted with its own architectural character and material language.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COLLECTIONS.map((col) => (
          <Link
            key={col.id}
            to={`/collections/${col.slug}`}
            className="group bg-white border border-[#EEEEEC] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="bg-[#F7F7F5] p-8 flex items-center justify-center h-64">
              <img
                src={col.image}
                alt={col.name}
                className="max-h-48 w-auto object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#080808] group-hover:text-[#C6A66B] transition-colors">
                  {col.name}
                </h2>
                <p className="text-sm text-[#666666] mt-2 leading-relaxed">
                  {col.tagline}
                </p>
              </div>
              <div className="pt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#080808]">
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
