import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPKR } from '../utils/format';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: 'Pakistan',
    city: '',
    province: '',
    address: '',
    postalCode: '',
    delivery: 'standard',
    payment: 'cod',
  });
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(null);

  const deliveryFee = form.delivery === 'express' ? 800 : subtotal > 25000 ? 0 : 500;
  const total = subtotal + deliveryFee;

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.includes('@')) errs.email = 'Valid email is required';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.address.trim()) errs.address = 'Complete address is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast('Please complete all required fields.', 'error');
      return;
    }
    const orderNumber = `DWR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({ orderNumber, total, name: form.fullName });
    clearCart();
    addToast('Demo order placed successfully!');
  };

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-[#EEEEEC] rounded-2xl p-10 space-y-4">
          <CheckCircle2 className="w-14 h-14 text-[#C6A66B] mx-auto" />
          <h1 className="font-heading text-3xl font-extrabold text-[#080808]">
            Thank You, {orderPlaced.name}
          </h1>
          <p className="text-sm text-[#666666]">
            Your demonstration order <strong>{orderPlaced.orderNumber}</strong> has been recorded.
            <br />
            <span className="text-xs italic">
              (Frontend demonstration only — no real payment or shipment is processed.)
            </span>
          </p>
          <div className="pt-4">
            <Link
              to="/shop"
              className="inline-block bg-[#080808] text-white px-7 py-3 rounded text-sm font-medium"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} />

      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#080808] mb-8">
        Checkout
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          {/* Customer Info */}
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-4">
            <h2 className="font-heading text-lg font-bold">Customer Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full border border-[#C9C9C9] rounded px-3 py-2.5 text-sm outline-none focus:border-[#080808]"
                />
                {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-[#C9C9C9] rounded px-3 py-2.5 text-sm outline-none focus:border-[#080808]"
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1">Phone Number *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-[#C9C9C9] rounded px-3 py-2.5 text-sm outline-none focus:border-[#080808]"
                />
                {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Shipping Info */}
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-4">
            <h2 className="font-heading text-lg font-bold">Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">City *</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full border border-[#C9C9C9] rounded px-3 py-2.5 text-sm outline-none focus:border-[#080808]"
                />
                {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Province</label>
                <input
                  type="text"
                  value={form.province}
                  onChange={(e) => setForm({ ...form, province: e.target.value })}
                  className="w-full border border-[#C9C9C9] rounded px-3 py-2.5 text-sm outline-none focus:border-[#080808]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1">Complete Address *</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full border border-[#C9C9C9] rounded px-3 py-2.5 text-sm outline-none focus:border-[#080808]"
                />
                {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
              </div>
            </div>
          </div>

          {/* Delivery & Payment */}
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-4">
            <h2 className="font-heading text-lg font-bold">Delivery &amp; Payment (Demo)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <label className="border border-[#C9C9C9] rounded-lg p-3.5 flex items-center gap-2.5 cursor-pointer">
                <input
                  type="radio"
                  name="delivery"
                  checked={form.delivery === 'standard'}
                  onChange={() => setForm({ ...form, delivery: 'standard' })}
                  className="accent-[#080808]"
                />
                <span>Standard Delivery</span>
              </label>
              <label className="border border-[#C9C9C9] rounded-lg p-3.5 flex items-center gap-2.5 cursor-pointer">
                <input
                  type="radio"
                  name="delivery"
                  checked={form.delivery === 'express'}
                  onChange={() => setForm({ ...form, delivery: 'express' })}
                  className="accent-[#080808]"
                />
                <span>Express Delivery (+PKR 800)</span>
              </label>
            </div>

            <div className="space-y-2 text-sm pt-2">
              {[
                { id: 'cod', label: 'Cash on Delivery' },
                { id: 'bank', label: 'Bank Transfer' },
                { id: 'online', label: 'Online Payment (Visual Demo Only)' },
              ].map((pm) => (
                <label
                  key={pm.id}
                  className="border border-[#C9C9C9] rounded-lg p-3.5 flex items-center gap-2.5 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={form.payment === pm.id}
                    onChange={() => setForm({ ...form, payment: pm.id })}
                    className="accent-[#080808]"
                  />
                  <span>{pm.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-4 sticky top-24">
            <h2 className="font-heading text-lg font-bold">Order Summary</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto border-b border-[#EEEEEC] pb-4">
              {items.map((item) => (
                <div key={`${item.id}-${item.selectedColor}`} className="flex justify-between text-sm">
                  <span>
                    {item.name} ({item.selectedColor}) × {item.quantity}
                  </span>
                  <span className="font-semibold">{formatPKR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#666666]">Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Delivery</span>
                <span>{deliveryFee === 0 ? 'Complimentary' : formatPKR(deliveryFee)}</span>
              </div>
              <div className="flex justify-between font-heading text-lg font-bold pt-2 border-t border-[#EEEEEC]">
                <span>Total</span>
                <span>{formatPKR(total)}</span>
              </div>
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#080808] text-white py-3.5 rounded font-medium text-sm hover:bg-[#171717] cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Place Demo Order</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
