import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatPKR } from '../utils/format';

export default function SearchDrawer({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div
      className="fixed inset-0 z-[95] bg-[#080808]/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-5 py-4 border-b border-[#EEEEEC]"
        >
          <Search className="w-5 h-5 text-[#666666] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search watches, collections, or model SKU..."
            className="flex-1 text-sm sm:text-base outline-none text-[#080808] placeholder:text-[#999999]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[#666666] hover:text-[#080808]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#EEEEEC]"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <div className="p-5 max-h-[65vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs uppercase tracking-[0.14em] text-[#666666] font-semibold">
              {query.trim() ? 'Matching Timepieces' : 'Popular Timepieces'}
            </span>
            <Link
              to={`/search${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`}
              onClick={onClose}
              className="text-xs font-semibold text-[#080808] hover:text-[#C6A66B] inline-flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {results.length === 0 ? (
            <p className="text-sm text-[#666666] py-8 text-center">
              No watches found matching "{query}".
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-[#F7F7F5] transition-colors"
                >
                  <div className="w-14 h-14 bg-[#F7F7F5] rounded p-1.5 shrink-0 flex items-center justify-center">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-semibold text-[#080808] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#666666] capitalize">
                      {product.collection} · {formatPKR(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
