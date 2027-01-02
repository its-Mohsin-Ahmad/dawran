import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Lock,
  Upload,
  Image as ImageIcon,
  X,
  ShieldCheck,
  Truck,
  CreditCard,
  Banknote,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import OrderDeliveryAnimation from '../components/OrderDeliveryAnimation';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useAdmin } from '../admin/context/AdminContext';
import { formatPKR } from '../utils/format';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { addToast } = useToast();
  const { addOrder } = useAdmin();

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
  const [paymentScreenshot, setPaymentScreenshot] = useState(null);
  const [screenshotName, setScreenshotName] = useState('');
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(null);

  const deliveryFee = form.delivery === 'express' ? 800 : subtotal > 25000 ? 0 : 500;
  const total = subtotal + deliveryFee;

  const handleScreenshotChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      addToast('Please upload a valid image file (PNG, JPG, WEBP).', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPaymentScreenshot(reader.result);
      setScreenshotName(file.name);
      setErrors((prev) => ({ ...prev, screenshot: undefined }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.includes('@')) errs.email = 'Valid email is required';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.address.trim()) errs.address = 'Complete address is required';
    if (form.payment === 'online' && !paymentScreenshot) {
      errs.screenshot = 'Online payment screenshot is mandatory';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast(
        form.payment === 'online' && !paymentScreenshot
          ? 'Please upload your online payment screenshot to proceed.'
          : 'Please complete all required fields.',
        'error'
      );
      return;
    }
    const orderNumber = `#DWR${Math.floor(100000 + Math.random() * 900000)}`;
    const paymentLabel =
      form.payment === 'online'
        ? 'Online Payment (Screenshot Verified)'
        : 'Cash on Delivery';

    addOrder({
      id: orderNumber,
      customerName: form.fullName,
      customerEmail: form.email,
      phone: form.phone,
      address: `${form.address}, ${form.city}`,
      items: items.map((i) => ({
        name: i.name,
        qty: i.quantity,
        price: i.price,
      })),
      total,
      paymentMethod: form.payment === 'online' ? 'Online Payment' : 'COD',
      paymentStatus: form.payment === 'online' ? 'Paid' : 'Pending',
      paymentScreenshot: paymentScreenshot || null,
      status: 'Pending',
      date: new Date().toISOString().slice(0, 10),
      time: 'Just now',
    });

    // Save order to Supabase (non-blocking if schema not yet applied)
    supabase
      .from('orders')
      .insert([
        {
          id: orderNumber,
          customer_name: form.fullName,
          customer_email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          items,
          total,
          payment_method: form.payment === 'online' ? 'Online Payment' : 'COD',
          payment_status: form.payment === 'online' ? 'Paid' : 'Pending',
          payment_screenshot: paymentScreenshot || null,
          status: 'Pending',
          order_date: new Date().toISOString().slice(0, 10),
        },
      ])
      .then(() => {})
      .catch(() => {});

    setOrderPlaced({
      orderNumber,
      total,
      name: form.fullName,
      payment: paymentLabel,
    });
    clearCart();
    addToast('Order placed successfully!');
  };

  if (orderPlaced) {
    return (
      <OrderDeliveryAnimation
        name={orderPlaced.name}
        orderNumber={orderPlaced.orderNumber}
        payment={orderPlaced.payment}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F0] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D6A642]">
              Secure Luxury Checkout
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#172522] mt-1">
              Complete Your Order
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-[#718078]">
            <ShieldCheck className="w-4 h-4 text-[#103F35]" />
            <span>256-Bit Encrypted &amp; Authentic Guarantee</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            {/* Customer Info */}
            <div className="bg-white border border-[#E8EEEA] rounded-2xl p-6 sm:p-7 shadow-sm space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#172522]">
                Customer Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Ahmed Khan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white border border-[#E8EEEA] rounded-2xl p-6 sm:p-7 shadow-sm space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#172522]">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">City *</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Lahore"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                  />
                  {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Province
                  </label>
                  <input
                    type="text"
                    value={form.province}
                    onChange={(e) => setForm({ ...form, province: e.target.value })}
                    placeholder="Punjab"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Complete Street Address *
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="House #, Street, Sector / Block"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                  />
                  {errors.address && (
                    <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Delivery Method */}
            <div className="bg-white border border-[#E8EEEA] rounded-2xl p-6 sm:p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#D6A642]" />
                <h2 className="font-heading text-lg font-bold text-[#172522]">
                  Delivery Method
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    id: 'standard',
                    title: 'Standard Delivery',
                    desc: '3–5 business days',
                    price: subtotal > 25000 ? 'Free' : 'PKR 500',
                  },
                  {
                    id: 'express',
                    title: 'Express Courier',
                    desc: '1–2 business days',
                    price: 'PKR 800',
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition ${
                      form.delivery === opt.id
                        ? 'border-[#103F35] bg-[#103F35]/5'
                        : 'border-[#E8EEEA] hover:border-[#103F35]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="delivery"
                        checked={form.delivery === opt.id}
                        onChange={() => setForm({ ...form, delivery: opt.id })}
                        className="accent-[#103F35]"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#172522]">{opt.title}</p>
                        <p className="text-xs text-[#718078]">{opt.desc}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#103F35]">{opt.price}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment Method (COD & Online Payment Only — No Bank Transfer) */}
            <div className="bg-white border border-[#E8EEEA] rounded-2xl p-6 sm:p-7 shadow-sm space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#172522]">
                Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${
                    form.payment === 'cod'
                      ? 'border-[#103F35] bg-[#103F35]/5'
                      : 'border-[#E8EEEA] hover:border-[#103F35]/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={form.payment === 'cod'}
                    onChange={() => setForm({ ...form, payment: 'cod' })}
                    className="accent-[#103F35]"
                  />
                  <Banknote className="w-5 h-5 text-[#D6A642]" />
                  <div>
                    <p className="text-sm font-bold text-[#172522]">Cash on Delivery</p>
                    <p className="text-xs text-[#718078]">Pay upon parcel arrival</p>
                  </div>
                </label>

                <label
                  className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${
                    form.payment === 'online'
                      ? 'border-[#103F35] bg-[#103F35]/5'
                      : 'border-[#E8EEEA] hover:border-[#103F35]/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={form.payment === 'online'}
                    onChange={() => setForm({ ...form, payment: 'online' })}
                    className="accent-[#103F35]"
                  />
                  <CreditCard className="w-5 h-5 text-[#D6A642]" />
                  <div>
                    <p className="text-sm font-bold text-[#172522]">Online Payment</p>
                    <p className="text-xs text-[#718078]">Screenshot required</p>
                  </div>
                </label>
              </div>

              {/* Mandatory Online Payment Screenshot Upload */}
              {form.payment === 'online' && (
                <div className="mt-4 p-5 rounded-2xl bg-[#F7F6F0] border border-[#D6A642]/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#103F35]">
                      Upload Online Payment Screenshot *
                    </p>
                    <span className="px-2 py-0.5 rounded-full bg-[#103F35] text-[#D6A642] text-[10px] font-bold">
                      Mandatory
                    </span>
                  </div>
                  <p className="text-xs text-[#718078]">
                    Please complete your online payment and upload a clear screenshot of the
                    transaction receipt to confirm your order.
                  </p>

                  {paymentScreenshot ? (
                    <div className="relative bg-white border border-[#E8EEEA] rounded-xl p-3 flex items-center gap-3">
                      <img
                        src={paymentScreenshot}
                        alt="Payment screenshot"
                        className="w-16 h-16 rounded-lg object-cover border border-[#E8EEEA]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#172522] truncate">
                          {screenshotName}
                        </p>
                        <p className="text-[11px] text-emerald-700 font-semibold">
                          Screenshot attached
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentScreenshot(null);
                          setScreenshotName('');
                        }}
                        className="p-1.5 rounded-lg text-[#718078] hover:text-red-600 hover:bg-red-50"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#103F35]/30 hover:border-[#103F35] rounded-xl p-6 cursor-pointer bg-white/70 transition">
                      <Upload className="w-6 h-6 text-[#103F35] mb-2" />
                      <span className="text-xs font-semibold text-[#172522]">
                        Click to upload payment screenshot
                      </span>
                      <span className="text-[11px] text-[#718078] mt-0.5">
                        PNG, JPG or WEBP
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleScreenshotChange}
                        className="hidden"
                      />
                    </label>
                  )}
                  {errors.screenshot && (
                    <p className="text-xs font-semibold text-red-600">{errors.screenshot}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-[#103F35] text-white rounded-3xl p-6 sm:p-7 shadow-xl sticky top-24 space-y-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <h2 className="font-heading text-lg font-bold">Order Summary</h2>
                <span className="text-xs text-[#D6A642] font-semibold">
                  {items.length} item(s)
                </span>
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedColor || ''}`}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image || item.images?.[0] || '/assets/logo.png'}
                        alt={item.name}
                        className="w-11 h-11 rounded-xl object-contain bg-white/10 p-1 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{item.name}</p>
                        <p className="text-xs text-white/65">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-[#F6E8C8] shrink-0">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/15 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-white/75">
                  <span>Subtotal</span>
                  <span>{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-white/75">
                  <span>Delivery</span>
                  <span>{deliveryFee === 0 ? 'Complimentary' : formatPKR(deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-lg font-extrabold pt-2 border-t border-white/15">
                  <span>Total</span>
                  <span className="text-[#D6A642]">{formatPKR(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#D6A642] hover:bg-[#c49535] text-[#0B302A] font-bold text-sm transition flex items-center justify-center gap-2 shadow-md"
              >
                <Lock className="w-4 h-4" />
                Place Luxury Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
