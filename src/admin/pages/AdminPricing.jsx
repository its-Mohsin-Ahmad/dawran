import React, { useState } from 'react';
import { Percent, TrendingUp, TrendingDown, Check, History } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminPricing() {
  const { products, updateProduct, priceHistory, logActivity } = useAdmin();
  const [selectedIds, setSelectedIds] = useState([]);
  const [percentChange, setPercentChange] = useState(10);
  const [direction, setDirection] = useState('increase');
  const [editingPrice, setEditingPrice] = useState({});
  const [savedMsg, setSavedMsg] = useState('');

  const toggleAll = () => {
    if (selectedIds.length === products.length) setSelectedIds([]);
    else setSelectedIds(products.map((p) => p.id));
  };

  const toggleOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const applyBulkPercent = () => {
    if (selectedIds.length === 0) return;
    const factor =
      direction === 'increase'
        ? 1 + Number(percentChange) / 100
        : Math.max(0.05, 1 - Number(percentChange) / 100);

    selectedIds.forEach((id) => {
      const p = products.find((x) => x.id === id);
      if (!p) return;
      const newPrice = Math.round((p.price || 0) * factor);
      updateProduct(id, { price: newPrice });
    });
    logActivity(
      `Bulk ${direction}d prices by ${percentChange}% for ${selectedIds.length} products`,
      'pricing'
    );
    setSavedMsg(`Updated ${selectedIds.length} product prices.`);
    setTimeout(() => setSavedMsg(''), 3000);
    setSelectedIds([]);
  };

  const saveRowPrice = (p) => {
    const draft = editingPrice[p.id];
    if (!draft) return;
    updateProduct(p.id, {
      price: Number(draft.price ?? p.price),
      salePrice: draft.salePrice === '' ? null : Number(draft.salePrice ?? p.salePrice),
    });
    setEditingPrice((prev) => {
      const copy = { ...prev };
      delete copy[p.id];
      return copy;
    });
    setSavedMsg(`Saved price for ${p.name}`);
    setTimeout(() => setSavedMsg(''), 2500);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#172522]">Price Management</h1>
          <p className="text-sm text-[#718078]">
            Adjust individual prices, schedule discounts, or apply bulk percentage updates
          </p>
        </div>
        {savedMsg && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <Check className="w-4 h-4" />
            {savedMsg}
          </div>
        )}
      </div>

      {/* Bulk Price Adjuster */}
      <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F6E8C8] flex items-center justify-center text-[#103F35]">
              <Percent className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#172522]">Bulk Price Adjustment</h2>
              <p className="text-xs text-[#718078]">
                {selectedIds.length} product(s) selected below
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm bg-white"
            >
              <option value="increase">Increase by %</option>
              <option value="decrease">Decrease by %</option>
            </select>
            <input
              type="number"
              min={1}
              max={90}
              value={percentChange}
              onChange={(e) => setPercentChange(e.target.value)}
              className="w-20 px-3 py-2 rounded-xl border border-[#E8EEEA] text-sm"
            />
            <button
              onClick={applyBulkPercent}
              disabled={selectedIds.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#103F35] text-white text-sm font-semibold disabled:opacity-40 hover:bg-[#0B302A]"
            >
              {direction === 'increase' ? (
                <TrendingUp className="w-4 h-4 text-[#D6A642]" />
              ) : (
                <TrendingDown className="w-4 h-4 text-[#D6A642]" />
              )}
              Apply to Selected
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Table */}
      <div className="bg-white rounded-2xl border border-[#E8EEEA] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4F7F5] border-b border-[#E8EEEA] text-[11px] font-semibold uppercase tracking-wider text-[#718078]">
                <th className="py-3 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={products.length > 0 && selectedIds.length === products.length}
                    onChange={toggleAll}
                  />
                </th>
                <th className="py-3 px-3">Product</th>
                <th className="py-3 px-3">Regular Price (PKR)</th>
                <th className="py-3 px-3">Sale Price (PKR)</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EEEA] text-sm">
              {products.map((p) => {
                const draft = editingPrice[p.id] || {};
                const isDirty = !!editingPrice[p.id];
                return (
                  <tr key={p.id} className="hover:bg-[#F4F7F5]/50">
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(p.id)}
                        onChange={() => toggleOne(p.id)}
                      />
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image || p.images?.[0] || p.colors?.[0]?.image || '/assets/logo.png'}
                          alt={p.name}
                          className="w-9 h-9 rounded-lg object-contain bg-[#F4F7F5] p-1"
                        />
                        <span className="font-semibold text-[#172522]">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        value={draft.price ?? p.price ?? 0}
                        onChange={(e) =>
                          setEditingPrice((prev) => ({
                            ...prev,
                            [p.id]: { ...prev[p.id], price: e.target.value },
                          }))
                        }
                        className="w-32 px-3 py-1.5 rounded-lg border border-[#E8EEEA] text-sm"
                      />
                    </td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        placeholder="None"
                        value={draft.salePrice ?? p.salePrice ?? ''}
                        onChange={(e) =>
                          setEditingPrice((prev) => ({
                            ...prev,
                            [p.id]: { ...prev[p.id], salePrice: e.target.value },
                          }))
                        }
                        className="w-32 px-3 py-1.5 rounded-lg border border-[#E8EEEA] text-sm"
                      />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => saveRowPrice(p)}
                        disabled={!isDirty}
                        className="px-3 py-1.5 rounded-lg bg-[#103F35] text-white text-xs font-semibold disabled:opacity-30"
                      >
                        Save
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Price History */}
      {priceHistory && priceHistory.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <History className="w-4 h-4 text-[#103F35]" />
            <h3 className="text-sm font-bold text-[#172522]">Recent Price Changes</h3>
          </div>
          <div className="space-y-2 text-xs">
            {priceHistory.slice(0, 8).map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between py-2 border-b border-[#E8EEEA] last:border-0"
              >
                <span className="font-medium text-[#172522]">{h.productName}</span>
                <span className="text-[#718078]">
                  PKR {Number(h.oldPrice).toLocaleString()} →{' '}
                  <strong className="text-[#103F35]">
                    PKR {Number(h.newPrice).toLocaleString()}
                  </strong>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
