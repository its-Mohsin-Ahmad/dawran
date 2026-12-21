import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

export default function About() {
  return (
    <div>
      <section className="bg-[#080808] text-[#F7F7F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="space-y-5">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C6A66B] font-semibold">
              Our Heritage
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold leading-tight">
              TIMELESS DESIGN. A LASTING IMPRESSION.
            </h1>
            <p className="text-sm sm:text-base text-[#C9C9C9] leading-relaxed">
              DAWRAN was founded on a singular conviction: modern luxury horology should unite architectural clarity, enduring materials, and effortless wearability.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src="/images/watches/watch-royal-chrono.png"
              alt="DAWRAN Craftsmanship"
              className="w-72 sm:w-88 h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <Breadcrumbs items={[{ label: 'About DAWRAN' }]} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-[#EEEEEC] rounded-2xl p-8 space-y-3">
            <h2 className="font-heading text-xl font-bold">Our Vision</h2>
            <p className="text-sm text-[#555555] leading-relaxed">
              To establish a contemporary watch house recognized for minimalist restraint, precision engineering, and timeless proportions.
            </p>
          </div>
          <div className="bg-white border border-[#EEEEEC] rounded-2xl p-8 space-y-3">
            <h2 className="font-heading text-xl font-bold">Design Philosophy</h2>
            <p className="text-sm text-[#555555] leading-relaxed">
              Every bevel, dial index, and bracelet link is stripped of excess—leaving only balanced geometry and tactile refinement.
            </p>
          </div>
          <div className="bg-white border border-[#EEEEEC] rounded-2xl p-8 space-y-3">
            <h2 className="font-heading text-xl font-bold">Craftsmanship</h2>
            <p className="text-sm text-[#555555] leading-relaxed">
              We pair 316L stainless steel, high-tech ceramic, and scratch-resistant sapphire crystal with reliable Swiss and Japanese calibres.
            </p>
          </div>
        </div>

        <div className="bg-[#EEEEEC] rounded-2xl p-10 text-center space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold">
            Explore the Collection
          </h2>
          <p className="text-sm text-[#555555] max-w-xl mx-auto">
            Discover the timepiece that speaks to your personal signature.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#080808] text-white px-7 py-3 rounded text-sm font-medium"
          >
            <span>Shop All Watches</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
