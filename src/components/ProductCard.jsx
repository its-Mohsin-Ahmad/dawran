import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatPKR } from '../utils/format';
import ColorSelector from './ColorSelector';

export default function ProductCard({ product, onQuickView }) {
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || 'Default'
  );
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();

  const wishlisted = isInWishlist(product.id);
  const activeColorObj = product.colors?.find((c) => c.name === selectedColor);
  const displayImage = activeColorObj?.image || product.images[0];

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) {
      addToast('This timepiece is currently out of stock.', 'error');
      return;
    }
    addToCart(product, selectedColor, 1, true);
    addToast(`${product.name} (${selectedColor}) added to bag.`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product, selectedColor);
    addToast(
      added
        ? `${product.name} saved to wishlist.`
        : `${product.name} removed from wishlist.`,
      added ? 'success' : 'info'
    );
  };

  return (
    <div className="group relative bg-white border border-[#EEEEEC] rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_18px_40px_rgba(8,8,8,0.08)] hover:border-[#C9C9C9] flex flex-col">
      {/* Top badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.newArrival && (
          <span className="bg-[#080808] text-[#F7F7F5] text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-sm">
            New
          </span>
        )}
        {product.discount > 0 && (
          <span className="bg-[#C6A66B] text-[#080808] text-[10px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-sm">
            -{product.discount}%
          </span>
        )}
        {!product.inStock && (
          <span className="bg-[#EEEEEC] text-[#666666] text-[10px] font-semibold uppercase tracking-[0.1em] px-2.5 py-1 rounded-sm">
            Sold Out
          </span>
        )}
      </div>

      {/* Wishlist & Quick View */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 border ${
            wishlisted
              ? 'bg-[#080808] text-[#C6A66B] border-[#080808]'
              : 'bg-white/90 text-[#080808] border-[#EEEEEC] hover:border-[#080808]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>
        {onQuickView && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product, selectedColor);
            }}
            aria-label="Quick view"
            className="w-8 h-8 rounded-full bg-white/90 text-[#080808] border border-[#EEEEEC] hover:border-[#080808] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
          >
            <Eye className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Product Image */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block bg-[#F7F7F5] aspect-[4/4] p-6 overflow-hidden"
      >
        <img
          src={displayImage}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </Link>

      {/* Product Info */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-[0.15em] text-[#666666] font-medium">
              {product.collection}
            </span>
            <div className="flex items-center gap-1 text-xs font-medium text-[#080808]">
              <Star className="w-3.5 h-3.5 fill-[#C6A66B] text-[#C6A66B]" />
              <span>{product.rating}</span>
            </div>
          </div>

          <Link to={`/product/${product.slug}`}>
            <h3 className="font-heading text-sm sm:text-base font-semibold text-[#080808] group-hover:text-[#C6A66B] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-[#666666] mt-0.5 line-clamp-1">
            {selectedColor} · {product.strapMaterial}
          </p>
        </div>

        {/* Color Swatches */}
        <div className="flex items-center justify-between pt-1">
          <ColorSelector
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={(color) => {
              setSelectedColor(color);
              addToast(`Selected ${color} variant`, 'info');
            }}
          />
        </div>

        {/* Price & Add to Cart */}
        <div className="pt-2 border-t border-[#EEEEEC] flex items-center justify-between gap-2">
          <div>
            <div className="font-heading text-sm sm:text-base font-bold text-[#080808]">
              {formatPKR(product.price)}
            </div>
            {product.originalPrice > product.price && (
              <div className="text-[11px] text-[#888888] line-through">
                {formatPKR(product.originalPrice)}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#080808] text-[#F7F7F5] text-xs font-medium hover:bg-[#171717] disabled:bg-[#C9C9C9] disabled:text-[#666666] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{product.inStock ? 'Add' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
