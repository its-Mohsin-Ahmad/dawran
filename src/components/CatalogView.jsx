import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';
import { PRODUCTS } from '../data/products';

const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under PKR 35,000', min: 0, max: 35000 },
  { label: 'PKR 35,000 – 45,000', min: 35000, max: 45000 },
  { label: 'Above PKR 45,000', min: 45000, max: Infinity },
];

export default function CatalogView({
  lockedCategory = null,
  lockedCollection = null,
}) {
  const [category, setCategory] = useState(lockedCategory || 'all');
  const [collection, setCollection] = useState(lockedCollection || 'all');
  const [priceRangeIdx, setPriceRangeIdx] = useState(0);
  const [strap, setStrap] = useState('all');
  const [watchType, setWatchType] = useState('all');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES[priceRangeIdx];
    let list = PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (collection !== 'all' && p.collection !== collection) return false;
      if (p.price < range.min || p.price > range.max) return false;
      if (strap !== 'all' && p.strapMaterial !== strap) return false;
      if (watchType !== 'all' && p.watchType !== watchType) return false;
      if (onlyInStock && !p.inStock) return false;
      return true;
    });

    switch (sortBy) {
      case 'best-selling':
        list = [...list].sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
        break;
      case 'newest':
        list = [...list].sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
        break;
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      default:
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [category, collection, priceRangeIdx, strap, watchType, onlyInStock, sortBy]);

  const resetFilters = () => {
    if (!lockedCategory) setCategory('all');
    if (!lockedCollection) setCollection('all');
    setPriceRangeIdx(0);
    setStrap('all');
    setWatchType('all');
    setOnlyInStock(false);
  };

  const filterSidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-sm uppercase tracking-[0.14em] font-bold">
          Filters
        </h3>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs text-[#666666] hover:text-[#080808] underline"
        >
          Reset
        </button>
      </div>

      {!lockedCategory && (
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666] mb-2.5">
            Category
          </h4>
          <div className="space-y-2 text-sm">
            {[
              { id: 'all', label: 'All Watches' },
              { id: 'men', label: "Men's Watches" },
              { id: 'women', label: "Women's Watches" },
            ].map((c) => (
              <label key={c.id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  checked={category === c.id}
                  onChange={() => setCategory(c.id)}
                  className="accent-[#080808]"
                />
                <span>{c.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {!lockedCollection && (
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666] mb-2.5">
            Collection
          </h4>
          <select
            value={collection}
            onChange={(e) => setCollection(e.target.value)}
            className="w-full border border-[#C9C9C9] rounded px-3 py-2 text-sm bg-white outline-none focus:border-[#080808]"
          >
            <option value="all">All Collections</option>
            <option value="classic">Classic Collection</option>
            <option value="royal">Royal Collection</option>
            <option value="chronograph">Chronograph Collection</option>
            <option value="heritage">Heritage Collection</option>
            <option value="signature">Signature Collection</option>
            <option value="elite">Elite Collection</option>
          </select>
        </div>
      )}

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666] mb-2.5">
          Price Range
        </h4>
        <div className="space-y-2 text-sm">
          {PRICE_RANGES.map((r, idx) => (
            <label key={r.label} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price"
                checked={priceRangeIdx === idx}
                onChange={() => setPriceRangeIdx(idx)}
                className="accent-[#080808]"
              />
              <span>{r.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666] mb-2.5">
          Strap Material
        </h4>
        <select
          value={strap}
          onChange={(e) => setStrap(e.target.value)}
          className="w-full border border-[#C9C9C9] rounded px-3 py-2 text-sm bg-white outline-none focus:border-[#080808]"
        >
          <option value="all">All Materials</option>
          <option value="Stainless Steel">Stainless Steel</option>
          <option value="Ceramic">Ceramic</option>
          <option value="Rubber">FKM Rubber</option>
        </select>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666] mb-2.5">
          Watch Type
        </h4>
        <select
          value={watchType}
          onChange={(e) => setWatchType(e.target.value)}
          className="w-full border border-[#C9C9C9] rounded px-3 py-2 text-sm bg-white outline-none focus:border-[#080808]"
        >
          <option value="all">All Types</option>
          <option value="Minimalist">Minimalist</option>
          <option value="Automatic">Automatic</option>
          <option value="Dress">Dress</option>
          <option value="Sport Luxury">Sport Luxury</option>
          <option value="Diver">Diver</option>
          <option value="Chronograph">Chronograph</option>
        </select>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="accent-[#080808]"
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div>
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#EEEEEC] mb-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 border border-[#080808] px-4 py-2 rounded text-xs font-semibold uppercase tracking-[0.1em]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
          <span className="text-sm text-[#666666]">
            Showing <strong className="text-[#080808]">{filteredProducts.length}</strong>{' '}
            timepieces
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="sort-select" className="text-xs uppercase tracking-[0.12em] text-[#666666]">
            Sort:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-[#C9C9C9] rounded px-3 py-2 text-sm bg-white outline-none focus:border-[#080808]"
          >
            <option value="featured">Featured</option>
            <option value="best-selling">Best Selling</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Main Grid + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 sticky top-24">
            {filterSidebarContent}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#EEEEEC] rounded-xl p-12 text-center">
              <p className="font-heading text-lg font-semibold text-[#080808]">
                No timepieces match your selected filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 bg-[#080808] text-white px-6 py-2.5 rounded text-sm font-medium hover:bg-[#171717]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p, c) => setQuickView({ product: p, color: c })}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-In Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-[95] bg-[#080808]/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] bg-white h-full p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#EEEEEC]">
              <span className="font-heading font-bold">Filter Watches</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterSidebarContent}
          </div>
        </div>
      )}

      {quickView && (
        <QuickViewModal
          product={quickView.product}
          initialColor={quickView.color}
          onClose={() => setQuickView(null)}
        />
      )}
    </div>
  );
}
