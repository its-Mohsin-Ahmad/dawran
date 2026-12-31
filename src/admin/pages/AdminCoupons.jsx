import React, { useState } from 'react';
import { Plus, Tag, Trash2, Check, X } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminCoupons() {
  const { coupons, setCoupons, logActivity } = useAdmin();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    code: '',
    type: 'Percentage',
    value: 15,
    minOrder: 5000,
    expiry: '2026-12-31',
    usageLimit: 100,
    active: true,
  });

  const handleAdd = (e) => {
    e.preventDefault();
    const newCoupon = {
      id: `cpn-${Date.now()}`,
      ...form,
      code: form.code.toUpperCase().trim(),
      value: Number(form.value),
      minOrder: Number(form.minOrder),
      usageLimit: Number(form.usageLimit),
      usedCount: 0,
    };
    setCoupons((prev) => [newCoupon, ...prev]);
    logActivity(`Created coupon ${newCoupon.code}`, 'coupon');
    setModalOpen(false);
  };

  const toggleActive = (id) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  const deleteCoupon = (id) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#172522]">Coupons & Discounts</h1>
          <p className="text-sm text-[#718078]">
            Create and manage promotional codes for your DAWRAN store
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#103F35] text-white text-sm font-semibold hover:bg-[#0B302A]"
        >
          <Plus className="w-4 h-4 text-[#D6A642]" />
          Create Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F6E8C8] text-[#103F35] font-mono font-bold text-sm">
                  <Tag className="w-3.5 h-3.5" />
                  {c.code}
                </span>
                <button
                  onClick={() => toggleActive(c.id)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                    c.active ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {c.active ? 'Active' : 'Disabled'}
                </button>
              </div>
              <p className="text-xl font-bold text-[#172522] mt-3">
                {c.type === 'Percentage' ? `${c.value}% OFF` : `PKR ${c.value} OFF`}
              </p>
              <p className="text-xs text-[#718078] mt-1">
                Min. Order: PKR {(c.minOrder || 0).toLocaleString()} • Expires: {c.expiry}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#E8EEEA] text-xs">
              <span className="text-[#718078]">
                Used: <strong>{c.usedCount || 0}</strong> / {c.usageLimit}
              </span>
              <button
                onClick={() => deleteCoupon(c.id)}
                className="p-1.5 rounded-lg text-[#718078] hover:text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E8EEEA] max-w-md w-full shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8EEEA]">
              <h2 className="text-lg font-bold text-[#172522]">New Coupon</h2>
              <button onClick={() => setModalOpen(false)} className="p-1 text-[#718078]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Coupon Code *</label>
                <input
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="DAWRAN20"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm uppercase font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                  >
                    <option value="Percentage">Percentage (%)</option>
                    <option value="Fixed">Fixed (PKR)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Value</label>
                  <input
                    type="number"
                    required
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Min Order (PKR)</label>
                  <input
                    type="number"
                    value={form.minOrder}
                    onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={form.expiry}
                    onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8EEEA]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#103F35] text-white text-sm font-semibold"
                >
                  <Check className="w-4 h-4 text-[#D6A642]" />
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
