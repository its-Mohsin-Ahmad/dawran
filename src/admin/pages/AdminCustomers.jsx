import React, { useState } from 'react';
import { Search, Mail, Phone, ShoppingBag, UserCheck, Ban } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminCustomers() {
  const { customers, setCustomers, orders, logActivity } = useAdmin();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    return (
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone?.toLowerCase().includes(q)
    );
  });

  const toggleStatus = (id) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' }
          : c
      )
    );
    logActivity(`Toggled customer account status (${id})`, 'customer');
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#172522]">Customers</h1>
        <p className="text-sm text-[#718078]">
          View registered DAWRAN clients, order history, and lifetime spending
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8EEEA] p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers by name, email, or phone..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E8EEEA] bg-[#F4F7F5] text-sm focus:outline-none focus:border-[#103F35]"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8EEEA] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4F7F5] border-b border-[#E8EEEA] text-[11px] font-semibold uppercase tracking-wider text-[#718078]">
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-3">Contact</th>
                <th className="py-3.5 px-3">Joined</th>
                <th className="py-3.5 px-3">Orders</th>
                <th className="py-3.5 px-3">Total Spent</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EEEA] text-sm">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-[#F4F7F5]/60">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#103F35] text-[#D6A642] flex items-center justify-center text-xs font-bold">
                        {c.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .slice(0, 2)}
                      </div>
                      <span className="font-semibold text-[#172522]">{c.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-xs text-[#718078]">
                    <div className="flex items-center gap-1">
                      <Mail className="w-3 h-3" /> {c.email}
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3" /> {c.phone}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-xs text-[#718078]">{c.joined}</td>
                  <td className="py-3 px-3 font-semibold text-[#172522]">
                    {c.totalOrders}
                  </td>
                  <td className="py-3 px-3 font-semibold text-[#103F35]">
                    PKR {(c.totalSpent || 0).toLocaleString()}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        c.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-1">
                    <button
                      onClick={() => setSelected(c)}
                      className="px-2.5 py-1 rounded-lg bg-[#F4F7F5] text-xs font-semibold text-[#172522] hover:bg-[#103F35] hover:text-white"
                    >
                      Profile
                    </button>
                    <button
                      onClick={() => toggleStatus(c.id)}
                      title="Toggle Status"
                      className="p-1.5 rounded-lg text-[#718078] hover:bg-[#F4F7F5]"
                    >
                      {c.status === 'Active' ? (
                        <Ban className="w-4 h-4 text-red-500" />
                      ) : (
                        <UserCheck className="w-4 h-4 text-emerald-600" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E8EEEA] max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold text-[#172522]">{selected.name}</h3>
            <p className="text-xs text-[#718078]">{selected.email}</p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-[#E8EEEA]">
                <span className="text-[#718078]">Phone</span>
                <span className="font-medium">{selected.phone}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E8EEEA]">
                <span className="text-[#718078]">City</span>
                <span className="font-medium">{selected.city || 'Lahore'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E8EEEA]">
                <span className="text-[#718078]">Total Orders</span>
                <span className="font-semibold">{selected.totalOrders}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[#718078]">Lifetime Spending</span>
                <span className="font-bold text-[#103F35]">
                  PKR {(selected.totalSpent || 0).toLocaleString()}
                </span>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs font-semibold text-[#718078] uppercase mb-2 flex items-center gap-1">
                <ShoppingBag className="w-3.5 h-3.5" /> Recent Orders
              </p>
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {orders
                  .filter((o) => o.customerEmail === selected.email)
                  .map((o) => (
                    <div
                      key={o.id}
                      className="flex justify-between text-xs bg-[#F4F7F5] px-3 py-2 rounded-lg"
                    >
                      <span className="font-semibold">{o.id}</span>
                      <span>PKR {(o.total || 0).toLocaleString()}</span>
                      <span className="text-[#103F35] font-semibold">{o.status}</span>
                    </div>
                  ))}
              </div>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="w-full mt-5 py-2 rounded-xl bg-[#103F35] text-white text-sm font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
