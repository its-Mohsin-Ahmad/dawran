import React, { useState } from 'react';
import { Boxes, AlertTriangle, CheckCircle2, Plus, Minus } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminInventory() {
  const { products, updateProduct, logActivity } = useAdmin();
  const [filter, setFilter] = useState('All');

  const totalUnits = products.reduce((s, p) => s + (p.stock ?? 0), 0);
  const lowStockCount = products.filter(
    (p) => (p.stock ?? 0) > 0 && (p.stock ?? 0) <= (p.lowStockThreshold ?? 5)
  ).length;
  const outOfStockCount = products.filter((p) => (p.stock ?? 0) === 0).length;

  const filtered = products.filter((p) => {
    const st = p.stock ?? 0;
    const th = p.lowStockThreshold ?? 5;
    if (filter === 'Low Stock') return st > 0 && st <= th;
    if (filter === 'Out of Stock') return st === 0;
    if (filter === 'In Stock') return st > th;
    return true;
  });

  const adjustStock = (p, delta) => {
    const next = Math.max(0, (p.stock ?? 0) + delta);
    updateProduct(p.id, { stock: next });
    logActivity(`Adjusted stock for ${p.name} to ${next}`, 'inventory');
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#172522]">Inventory Management</h1>
        <p className="text-sm text-[#718078]">
          Monitor stock levels, low-stock alerts, and real-time unit adjustments
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#103F35] flex items-center justify-center">
            <Boxes className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#718078]">Total Available Units</p>
            <p className="text-xl font-bold text-[#172522]">{totalUnits}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#718078]">Low Stock Alerts</p>
            <p className="text-xl font-bold text-[#172522]">{lowStockCount}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#718078]">Out of Stock</p>
            <p className="text-xl font-bold text-[#172522]">{outOfStockCount}</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              filter === tab
                ? 'bg-[#103F35] text-white'
                : 'bg-white border border-[#E8EEEA] text-[#718078] hover:text-[#172522]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl border border-[#E8EEEA] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4F7F5] border-b border-[#E8EEEA] text-[11px] font-semibold uppercase tracking-wider text-[#718078]">
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-3">SKU</th>
                <th className="py-3 px-3">Current Stock</th>
                <th className="py-3 px-3">Threshold</th>
                <th className="py-3 px-4 text-right">Quick Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EEEA] text-sm">
              {filtered.map((p) => {
                const stock = p.stock ?? 0;
                const threshold = p.lowStockThreshold ?? 5;
                return (
                  <tr key={p.id} className="hover:bg-[#F4F7F5]/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image || p.images?.[0] || p.colors?.[0]?.image || '/assets/logo.png'}
                          alt={p.name}
                          className="w-9 h-9 rounded-lg object-contain bg-[#F4F7F5] p-1"
                        />
                        <span className="font-semibold text-[#172522]">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono text-xs text-[#718078]">
                      {p.sku || `DWR-${p.id}`}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          stock === 0
                            ? 'bg-red-50 text-red-700'
                            : stock <= threshold
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {stock} units
                      </span>
                    </td>
                    <td className="py-3 px-3 text-xs text-[#718078]">{threshold} units</td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => adjustStock(p, -1)}
                          className="w-7 h-7 rounded-lg border border-[#E8EEEA] flex items-center justify-center hover:bg-[#F4F7F5]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => adjustStock(p, 1)}
                          className="w-7 h-7 rounded-lg border border-[#E8EEEA] flex items-center justify-center hover:bg-[#F4F7F5]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => adjustStock(p, 10)}
                          className="px-2.5 py-1 rounded-lg bg-[#103F35] text-white text-xs font-semibold"
                        >
                          +10
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
