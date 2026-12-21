import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

const SUGGESTIONS = ['Royal', 'Obsidian', 'Gold', 'Midnight Blue', 'Diver', 'Classic'];

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.watchType.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSearch = (val) => {
    setQuery(val);
    if (val.trim()) setSearchParams({ q: val.trim() });
    else setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: 'Search' }]} />

      <div className="max-w-2xl mx-auto text-center mb-10">
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#080808]">
          Search Timepieces
        </h1>
        <div className="relative mt-6">
          <SearchIcon className="w-5 h-5 text-[#666666] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search by watch name, collection, or SKU..."
            className="w-full bg-white border border-[#C9C9C9] rounded-full pl-12 pr-10 py-3.5 text-sm outline-none focus:border-[#080808]"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#080808]"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <span className="text-xs text-[#666666]">Popular:</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleSearch(s)}
              className="text-xs px-3 py-1 rounded-full bg-[#EEEEEC] hover:bg-[#080808] hover:text-white transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="bg-white border border-[#EEEEEC] rounded-2xl p-12 text-center max-w-lg mx-auto">
          <p className="font-heading text-lg font-bold text-[#080808]">
            No watches found for &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-[#666666] mt-2">
            Try searching for another collection, color, or browse our full catalog.
          </p>
          <Link
            to="/shop"
            className="inline-block mt-6 bg-[#080808] text-white px-6 py-3 rounded text-sm font-medium"
          >
            Browse All Watches
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
