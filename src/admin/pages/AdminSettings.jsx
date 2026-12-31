import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminSettings() {
  const { storeSettings, setStoreSettings, logActivity } = useAdmin();
  const [form, setForm] = useState(storeSettings);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setStoreSettings({
      ...form,
      deliveryCharge: Number(form.deliveryCharge),
      freeShippingThreshold: Number(form.freeShippingThreshold),
    });
    logActivity('Updated store & delivery settings', 'settings');
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#172522]">Store Settings</h1>
          <p className="text-sm text-[#718078]">
            Configure DAWRAN store identity, currency (PKR), and delivery rules
          </p>
        </div>
        {saved && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold">
            <Check className="w-4 h-4" /> Saved
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-[#E8EEEA] p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Store Name</label>
            <input
              value={form.storeName}
              onChange={(e) => setForm({ ...form, storeName: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Currency</label>
            <input
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Support Email</label>
            <input
              value={form.supportEmail}
              onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Support Phone</label>
            <input
              value={form.supportPhone}
              onChange={(e) => setForm({ ...form, supportPhone: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Standard Delivery (PKR)</label>
            <input
              type="number"
              value={form.deliveryCharge}
              onChange={(e) => setForm({ ...form, deliveryCharge: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Free Shipping Over (PKR)</label>
            <input
              type="number"
              value={form.freeShippingThreshold}
              onChange={(e) =>
                setForm({ ...form, freeShippingThreshold: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-[#E8EEEA]">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#103F35] text-white text-sm font-semibold hover:bg-[#0B302A]"
          >
            <Check className="w-4 h-4 text-[#D6A642]" />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
