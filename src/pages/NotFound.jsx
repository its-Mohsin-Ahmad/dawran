import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <img
        src="/images/watches/watch-obsidian-black.png"
        alt="DAWRAN Watch"
        className="w-36 h-36 object-contain mb-6 opacity-90"
      />
      <span className="text-xs uppercase tracking-[0.22em] text-[#C6A66B] font-semibold">
        404 Error
      </span>
      <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#080808] mt-2">
        TIME SEEMS TO HAVE LOST ITS WAY.
      </h1>
      <p className="text-sm text-[#666666] mt-3 max-w-md">
        The page you are looking for could not be found. Return home or explore our signature timepieces.
      </p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <Link
          to="/"
          className="bg-[#080808] text-white px-6 py-3 rounded text-sm font-medium hover:bg-[#171717]"
        >
          Back to Home
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 border border-[#080808] text-[#080808] px-6 py-3 rounded text-sm font-medium hover:bg-[#080808] hover:text-white transition-colors"
        >
          <span>Explore Watches</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
