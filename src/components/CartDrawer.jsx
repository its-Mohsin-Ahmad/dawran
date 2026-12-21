import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPKR } from '../utils/format';

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalSavings,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex justify-end bg-[#080808]/50 backdrop-blur-xs"
      onClick={() => setIsDrawerOpen(false)}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#EEEEEC] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#080808]" />
            <h2 className="font-heading text-lg font-bold text-[#080808]">
              Shopping Bag ({items.reduce((a, b) => a + b.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close bag"
            className="w-8 h-8 rounded-full hover:bg-[#EEEEEC] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F7F7F5] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[#C9C9C9]" />
              </div>
              <p className="font-heading font-semibold text-base text-[#080808]">
                Your shopping bag is empty
              </p>
              <p className="text-sm text-[#666666] mt-1 max-w-xs">
                Explore our signature timepieces and add your favorite watch to the bag.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsDrawerOpen(false)}
                className="mt-6 inline-flex items-center gap-2 bg-[#080808] text-[#F7F7F5] px-6 py-3 rounded text-sm font-medium hover:bg-[#171717] transition-colors"
              >
                <span>Explore Watches</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.id}-${item.selectedColor}`}
                className="flex gap-4 pb-4 border-b border-[#EEEEEC]"
              >
                <Link
                  to={`/product/${item.slug}`}
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-20 h-20 bg-[#F7F7F5] rounded p-2 shrink-0 flex items-center justify-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setIsDrawerOpen(false)}
                      className="font-heading text-sm font-semibold text-[#080808] truncate hover:text-[#C6A66B]"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id, item.selectedColor)}
                      className="text-[#888888] hover:text-red-600 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[#666666] mt-0.5">
                    Color: {item.selectedColor}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#C9C9C9] rounded">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.selectedColor, item.quantity - 1)
                        }
                        className="p-1.5 hover:bg-[#EEEEEC]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.selectedColor, item.quantity + 1)
                        }
                        className="p-1.5 hover:bg-[#EEEEEC]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-heading text-sm font-bold text-[#080808]">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#EEEEEC] bg-[#F7F7F5] space-y-3">
            {totalSavings > 0 && (
              <div className="flex items-center justify-between text-xs text-[#C6A66B] font-semibold">
                <span>Total Savings</span>
                <span>-{formatPKR(totalSavings)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-base font-heading font-bold text-[#080808]">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            <p className="text-xs text-[#666666]">
              Shipping and promo codes calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <Link
                to="/cart"
                onClick={() => setIsDrawerOpen(false)}
                className="text-center py-3 px-4 rounded border border-[#080808] text-[#080808] text-sm font-medium hover:bg-[#080808] hover:text-white transition-colors"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={() => setIsDrawerOpen(false)}
                className="text-center py-3 px-4 rounded bg-[#080808] text-[#F7F7F5] text-sm font-medium hover:bg-[#171717] transition-colors"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
