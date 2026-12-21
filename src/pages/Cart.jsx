import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPKR } from '../utils/format';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal, totalSavings } = useCart();
  const { addToast } = useToast();
  const [promo, setPromo] = useState('');
  const [discountApplied, setDiscountApplied] = useState(0);

  const shipping = subtotal > 25000 || subtotal === 0 ? 0 : 500;
  const finalTotal = Math.max(0, subtotal - discountApplied + shipping);

  const handlePromo = (e) => {
    e.preventDefault();
    if (promo.trim().toUpperCase() === 'DAWRAN10') {
      setDiscountApplied(Math.round(subtotal * 0.1));
      addToast('Promo code DAWRAN10 applied (10% off).');
    } else {
      addToast('Invalid promo code. Try DAWRAN10.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />

      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#080808] mb-8">
        Shopping Bag
      </h1>

      {items.length === 0 ? (
        <div className="bg-white border border-[#EEEEEC] rounded-2xl p-12 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#F7F7F5] flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-7 h-7 text-[#C9C9C9]" />
          </div>
          <h2 className="font-heading text-xl font-bold text-[#080808]">
            Your bag is currently empty
          </h2>
          <p className="text-sm text-[#666666] mt-2">
            Discover our luxury timepieces and add your favorite to the bag.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 bg-[#080808] text-white px-6 py-3 rounded text-sm font-medium"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.selectedColor}`}
                className="bg-white border border-[#EEEEEC] rounded-xl p-4 sm:p-6 flex items-center gap-4 sm:gap-6"
              >
                <Link
                  to={`/product/${item.slug}`}
                  className="w-24 h-24 bg-[#F7F7F5] rounded-lg p-2 shrink-0 flex items-center justify-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        to={`/product/${item.slug}`}
                        className="font-heading text-base font-bold text-[#080808] hover:text-[#C6A66B]"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-[#666666] mt-0.5">
                        Color: {item.selectedColor}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id, item.selectedColor)}
                      className="text-[#888888] hover:text-red-600"
                      aria-label="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                    <div className="inline-flex items-center border border-[#C9C9C9] rounded">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.selectedColor, item.quantity - 1)
                        }
                        className="p-2 hover:bg-[#EEEEEC]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.selectedColor, item.quantity + 1)
                        }
                        className="p-2 hover:bg-[#EEEEEC]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="font-heading text-base font-bold text-[#080808]">
                      {formatPKR(item.price * item.quantity)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-4 sticky top-24">
              <h2 className="font-heading text-lg font-bold text-[#080808]">
                Order Summary
              </h2>

              <div className="space-y-2.5 text-sm border-b border-[#EEEEEC] pb-4">
                <div className="flex justify-between">
                  <span className="text-[#666666]">Subtotal</span>
                  <span className="font-semibold">{formatPKR(subtotal)}</span>
                </div>
                {totalSavings > 0 && (
                  <div className="flex justify-between text-[#C6A66B]">
                    <span>Product Savings</span>
                    <span>-{formatPKR(totalSavings)}</span>
                  </div>
                )}
                {discountApplied > 0 && (
                  <div className="flex justify-between text-[#C6A66B]">
                    <span>Promo Discount</span>
                    <span>-{formatPKR(discountApplied)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#666666]">Shipping Estimate</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'Complimentary' : formatPKR(shipping)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between font-heading text-lg font-bold text-[#080808]">
                <span>Total</span>
                <span>{formatPKR(finalTotal)}</span>
              </div>

              <form onSubmit={handlePromo} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder="Promo code (e.g. DAWRAN10)"
                  className="flex-1 border border-[#C9C9C9] rounded px-3 py-2 text-xs outline-none focus:border-[#080808]"
                />
                <button
                  type="submit"
                  className="bg-[#EEEEEC] text-[#080808] px-4 py-2 rounded text-xs font-semibold hover:bg-[#C9C9C9]"
                >
                  Apply
                </button>
              </form>

              <Link
                to="/checkout"
                className="block w-full text-center bg-[#080808] text-white py-3.5 rounded font-medium text-sm hover:bg-[#171717] transition-colors"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
