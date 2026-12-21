import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart, Star, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatPKR } from '../utils/format';
import ColorSelector from './ColorSelector';

export default function QuickViewModal({ product, initialColor, onClose }) {
  const [selectedColor, setSelectedColor] = useState(
    initialColor || product?.colors?.[0]?.name || 'Default'
  );
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();

  if (!product) return null;

  const activeColorObj = product.colors?.find((c) => c.name === selectedColor);
  const displayImage = activeColorObj?.image || product.images[0];
  const wishlisted = isInWishlist(product.id);

  const handleAdd = () => {
    if (!product.inStock) return;
    addToCart(product, selectedColor, 1, true);
    addToast(`${product.name} (${selectedColor}) added to bag.`);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#080808]/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#F7F7F5] text-[#080808] flex items-center justify-center hover:bg-[#080808] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-[#F7F7F5] p-8 flex items-center justify-center min-h-[280px]">
          <img
            src={displayImage}
            alt={product.name}
            className="max-h-72 w-auto object-contain drop-shadow-xl"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#666666] mb-1">
              <span>{product.collection}</span>
              <span>·</span>
              <span>{product.sku}</span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#080808]">
              {product.name}
            </h2>

            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 text-sm font-medium">
                <Star className="w-4 h-4 fill-[#C6A66B] text-[#C6A66B]" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs text-[#666666]">
                ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="font-heading text-2xl font-bold text-[#080808]">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-[#888888] line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-sm text-[#555555] mt-3 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-5">
              <div className="text-xs uppercase tracking-[0.12em] text-[#666666] mb-2">
                Color: <span className="text-[#080808] font-semibold">{selectedColor}</span>
              </div>
              <ColorSelector
                colors={product.colors}
                selectedColor={selectedColor}
                onSelect={setSelectedColor}
                size="lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                disabled={!product.inStock}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#080808] text-[#F7F7F5] py-3 px-5 rounded font-medium text-sm hover:bg-[#171717] disabled:bg-[#C9C9C9] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {product.inStock ? 'Add to Bag' : 'Out of Stock'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const added = toggleWishlist(product, selectedColor);
                  addToast(
                    added ? 'Saved to wishlist.' : 'Removed from wishlist.',
                    added ? 'success' : 'info'
                  );
                }}
                aria-label="Toggle wishlist"
                className={`w-12 rounded border flex items-center justify-center transition-colors ${
                  wishlisted
                    ? 'bg-[#080808] text-[#C6A66B] border-[#080808]'
                    : 'border-[#C9C9C9] text-[#080808] hover:border-[#080808]'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#080808] hover:text-[#C6A66B] py-2 transition-colors"
            >
              <span>View Full Specifications</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
