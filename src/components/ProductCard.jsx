import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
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
  const [prevImage, setPrevImage] = useState(displayImage);
  const [hasSwitched, setHasSwitched] = useState(false);

  useEffect(() => {
    product.colors?.forEach((c) => {
      if (c.image) {
        const img = new Image();
        img.src = c.image;
      }
    });
  }, [product.colors]);

  const handleBuyNow = (e) => {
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
    <div className="group relative bg-white border border-[#EEEEEC] rounded-2xl p-3 sm:p-3.5 transition-all duration-300 hover:shadow-[0_18px_40px_rgba(8,8,8,0.08)] hover:border-[#C9C9C9] flex flex-col">
      {/* Image Box */}
      <div className="relative bg-[#F4F4F4] rounded-xl aspect-square p-4 sm:p-5 overflow-hidden">
        {/* Top-left gradient label */}
        <span className="absolute top-3 left-3 z-10 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.06em] bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
          {product.collection} SERIES
        </span>

        {/* Wishlist & Quick View */}
        <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={handleWishlist}
            aria-label="Toggle wishlist"
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 border ${
              wishlisted
                ? 'bg-[#080808] text-[#C6A66B] border-[#080808]'
                : 'bg-white/90 text-[#080808] border-[#EEEEEC] hover:border-[#080808]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} />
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
              className="w-7 h-7 rounded-full bg-white/90 text-[#080808] border border-[#EEEEEC] hover:border-[#080808] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <Link to={`/product/${product.slug}`} className="block w-full h-full relative">
          {prevImage && prevImage !== displayImage && (
            <img
              src={prevImage}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-contain"
            />
          )}
          <motion.img
            key={displayImage}
            src={displayImage}
            alt={product.name}
            loading="lazy"
            initial={
              hasSwitched
                ? { clipPath: 'circle(0% at 0% 0%)', scale: 0.96 }
                : false
            }
            animate={{
              clipPath: 'circle(150% at 0% 0%)',
              scale: 1,
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => setPrevImage(displayImage)}
            className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>
      </div>

      {/* Product Info */}
      <div className="pt-3.5 px-1 flex flex-col flex-1 justify-between gap-2.5">
        {/* Title + % OFF */}
        <div className="flex items-start justify-between gap-2">
          <Link to={`/product/${product.slug}`} className="min-w-0 flex-1">
            <h3 className="font-heading text-sm sm:text-[15px] font-bold text-[#080808] group-hover:text-[#C6A66B] transition-colors truncate">
              {product.name}
            </h3>
          </Link>
          {product.discount > 0 && (
            <span className="text-[11px] font-bold text-[#E11D48] shrink-0">
              {product.discount}% OFF
            </span>
          )}
        </div>

        {/* Color Swatches + Rating */}
        <div className="flex items-center justify-between gap-2">
          <ColorSelector
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={(color) => {
              setPrevImage(displayImage);
              setHasSwitched(true);
              setSelectedColor(color);
              addToast(`Selected ${color} variant`, 'info');
            }}
          />
          <div className="flex items-center gap-1 text-xs font-semibold text-[#080808]">
            <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
            <span>{product.rating}</span>
          </div>
        </div>

        {/* Price + Buy Now Pill */}
        <div className="pt-1 flex items-end justify-between gap-2">
          <div>
            {product.originalPrice > product.price && (
              <div className="text-[11px] text-[#888888] line-through leading-none mb-1">
                Rs.{Number(product.originalPrice).toLocaleString('en-PK')}
              </div>
            )}
            <div className="font-heading text-sm sm:text-base font-extrabold text-[#080808] leading-none">
              Rs.{Number(product.price).toLocaleString('en-PK')}
            </div>
          </div>

          <button
            type="button"
            onClick={handleBuyNow}
            disabled={!product.inStock}
            className="px-4 sm:px-5 py-2 rounded-full bg-[#080808] text-white text-xs font-semibold hover:bg-[#171717] disabled:bg-[#C9C9C9] disabled:text-[#666666] transition-colors cursor-pointer shrink-0"
          >
            {product.inStock ? 'Buy Now' : 'Sold Out'}
          </button>
        </div>
      </div>
    </div>
  );
}
