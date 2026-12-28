import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

export default function About() {
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('dawran-hero-color', { detail: '#0E5A2F' })
    );
  }, []);

  return (
    <div>
      <div
        className="px-3 sm:px-6 pt-3 pb-4 transition-all duration-700"
        style={{
          background:
            'linear-gradient(180deg, #0E5A2F 0%, #0E5A2FBB 45%, #F7F7F5 100%)',
        }}
      >
        <section className="relative w-full min-h-[74vh] lg:h-[74vh] rounded-2xl overflow-hidden flex items-center shadow-sm bg-[#F4F6F4]">
          <picture className="w-full h-full block">
            <source
              media="(max-width: 639px)"
              srcSet="/images/about-hero-mobile.jpg"
            />
            <img
              src="/images/about-hero-desktop.jpg"
              alt="About DAWRAN — Stand Out in the Crowd"
              className="w-full h-full object-cover sm:object-fill"
            />
          </picture>
        </section>
      </div>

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
