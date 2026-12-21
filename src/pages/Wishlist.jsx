import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { PRODUCTS } from '../data/products';
import { formatPKR } from '../utils/format';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleMoveToCart = (item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    if (!product) return;
    addToCart(product, item.selectedColor, 1, true);
    removeFromWishlist(item.id);
    addToast(`${item.name} moved to shopping bag.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />

      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#080808] mb-8">
        Saved Timepieces ({wishlist.length})
      </h1>

      {wishlist.length === 0 ? (
        <div className="bg-white border border-[#EEEEEC] rounded-2xl p-12 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#F7F7F5] flex items-center justify-center mx-auto mb-4">
            <Heart className="w-7 h-7 text-[#C9C9C9]" />
          </div>
          <h2 className="font-heading text-xl font-bold text-[#080808]">
            Your wishlist is empty
          </h2>
          <p className="text-sm text-[#666666] mt-2">
            Save your favorite DAWRAN watches here to compare or purchase later.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 bg-[#080808] text-white px-6 py-3 rounded text-sm font-medium hover:bg-[#171717]"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#EEEEEC] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <Link
                to={`/product/${item.slug}`}
                className="bg-[#F7F7F5] p-6 aspect-square flex items-center justify-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain"
                />
              </Link>
              <div className="p-5 space-y-3">
                <div>
                  <Link
                    to={`/product/${item.slug}`}
                    className="font-heading font-bold text-base text-[#080808] hover:text-[#C6A66B]"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-[#666666] mt-0.5">
                    Color: {item.selectedColor}
                  </p>
                  <p className="font-heading font-bold text-base mt-2">
                    {formatPKR(item.price)}
                  </p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleMoveToCart(item)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#080808] text-white py-2.5 px-3 rounded text-xs font-medium hover:bg-[#171717] cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      removeFromWishlist(item.id);
                      addToast('Removed from wishlist.', 'info');
                    }}
                    aria-label="Remove"
                    className="p-2.5 rounded border border-[#C9C9C9] text-[#666666] hover:text-red-600 hover:border-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
