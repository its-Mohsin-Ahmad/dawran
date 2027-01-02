import React, { useState, useMemo } from 'react';
import {
  Search,
  Eye,
  Printer,
  X,
  CheckCircle2,
  Clock,
  Truck,
  PackageCheck,
  XCircle,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
  'Refunded',
];

const statusBadge = {
  Pending: 'bg-amber-50 text-amber-700',
  Confirmed: 'bg-gray-100 text-gray-700',
  Processing: 'bg-purple-50 text-purple-700',
  Shipped: 'bg-sky-50 text-sky-700',
  Delivered: 'bg-emerald-50 text-emerald-700',
  Cancelled: 'bg-red-50 text-red-700',
  Refunded: 'bg-rose-50 text-rose-700',
};

export default function AdminOrders() {
  const {
    orders,
    updateOrderStatus,
    updateOrderPaymentStatus,
    updateOrderNotes,
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [noteInput, setNoteInput] = useState('');

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customerName?.toLowerCase().includes(q) ||
        o.customerEmail?.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [orders, search, statusFilter]);

  const openOrder = (order) => {
    setSelectedOrder(order);
    setNoteInput(order.notes || '');
  };

  const handleSaveNotes = () => {
    if (!selectedOrder) return;
    updateOrderNotes(selectedOrder.id, noteInput);
    setSelectedOrder((prev) => ({ ...prev, notes: noteInput }));
  };

  const activeOrder = selectedOrder
    ? orders.find((o) => o.id === selectedOrder.id) || selectedOrder
    : null;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#172522]">Orders</h1>
        <p className="text-sm text-[#718078]">
          Track, confirm, ship, and manage all DAWRAN customer orders
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-[#E8EEEA] p-4 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID, customer name, or email..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E8EEEA] bg-[#F4F7F5] text-sm focus:outline-none focus:border-[#103F35]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm bg-white"
        >
          <option value="All">All Statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-[#E8EEEA] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4F7F5] border-b border-[#E8EEEA] text-[11px] font-semibold uppercase tracking-wider text-[#718078]">
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-3">Customer</th>
                <th className="py-3.5 px-3">Items</th>
                <th className="py-3.5 px-3">Total</th>
                <th className="py-3.5 px-3">Payment</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EEEA] text-sm">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-[#F4F7F5]/60">
                  <td className="py-3 px-4 font-bold text-[#103F35]">{o.id}</td>
                  <td className="py-3 px-3">
                    <div className="font-semibold text-[#172522]">{o.customerName}</div>
                    <div className="text-xs text-[#718078]">{o.customerEmail}</div>
                  </td>
                  <td className="py-3 px-3 text-xs text-[#718078]">
                    {o.items?.length || 1} item(s)
                  </td>
                  <td className="py-3 px-3 font-semibold text-[#172522]">
                    PKR {(o.total || 0).toLocaleString()}
                  </td>
                  <td className="py-3 px-3">
                    <div className="text-xs font-medium text-[#172522]">
                      {o.paymentMethod || 'COD'}
                    </div>
                    <span
                      className={`text-[11px] font-semibold ${
                        o.paymentStatus === 'Paid' ? 'text-emerald-600' : 'text-amber-600'
                      }`}
                    >
                      {o.paymentStatus || 'Pending'}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <select
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer ${
                        statusBadge[o.status] || 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-3 text-xs text-[#718078]">{o.date}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => openOrder(o)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F4F7F5] hover:bg-[#103F35] hover:text-white text-xs font-semibold text-[#172522] transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {activeOrder && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-[#E8EEEA] max-w-2xl w-full shadow-xl my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8EEEA]">
              <div>
                <h2 className="text-lg font-bold text-[#172522]">
                  Order {activeOrder.id}
                </h2>
                <p className="text-xs text-[#718078]">Placed on {activeOrder.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8EEEA] text-xs font-semibold hover:bg-[#F4F7F5]"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Invoice
                </button>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-1.5 rounded-lg text-[#718078] hover:bg-[#F4F7F5]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              {/* Customer & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#F4F7F5] rounded-xl p-4">
                  <p className="text-xs font-semibold text-[#718078] uppercase mb-1">
                    Customer Details
                  </p>
                  <p className="text-sm font-bold text-[#172522]">
                    {activeOrder.customerName}
                  </p>
                  <p className="text-xs text-[#718078]">{activeOrder.customerEmail}</p>
                  <p className="text-xs text-[#718078] mt-1">
                    {activeOrder.phone || '+92 300 0000000'}
                  </p>
                  <p className="text-xs text-[#172522] mt-1">
                    {activeOrder.address || 'Lahore, Pakistan'}
                  </p>
                </div>

                <div className="bg-[#F4F7F5] rounded-xl p-4 space-y-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#718078] uppercase mb-1">
                      Order Status
                    </label>
                    <select
                      value={activeOrder.status}
                      onChange={(e) => updateOrderStatus(activeOrder.id, e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-[#E8EEEA] bg-white text-xs font-semibold"
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#718078] uppercase mb-1">
                      Payment Status
                    </label>
                    <select
                      value={activeOrder.paymentStatus || 'Pending'}
                      onChange={(e) =>
                        updateOrderPaymentStatus(activeOrder.id, e.target.value)
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-[#E8EEEA] bg-white text-xs font-semibold"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Paid">Paid</option>
                      <option value="Refunded">Refunded</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div>
                <h3 className="text-xs font-semibold uppercase text-[#718078] mb-2">
                  Order Items
                </h3>
                <div className="border border-[#E8EEEA] rounded-xl divide-y divide-[#E8EEEA]">
                  {(activeOrder.items || []).map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 text-sm">
                      <div>
                        <p className="font-semibold text-[#172522]">{item.name}</p>
                        <p className="text-xs text-[#718078]">Qty: {item.qty}</p>
                      </div>
                      <p className="font-semibold text-[#172522]">
                        PKR {((item.price || 0) * (item.qty || 1)).toLocaleString()}
                      </p>
                    </div>
                  ))}
                  <div className="flex items-center justify-between p-3 bg-[#F4F7F5] font-bold text-sm">
                    <span>Total Amount</span>
                    <span className="text-[#103F35]">
                      PKR {(activeOrder.total || 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Screenshot (if Online Payment) */}
              {activeOrder.paymentScreenshot && (
                <div>
                  <h3 className="text-xs font-semibold uppercase text-[#718078] mb-2">
                    Online Payment Screenshot
                  </h3>
                  <a
                    href={activeOrder.paymentScreenshot}
                    target="_blank"
                    rel="noreferrer"
                    className="block border border-[#E8EEEA] rounded-xl p-2 bg-[#F4F7F5]"
                  >
                    <img
                      src={activeOrder.paymentScreenshot}
                      alt="Payment proof"
                      className="max-h-56 rounded-lg object-contain mx-auto"
                    />
                  </a>
                </div>
              )}

              {/* Private Notes */}
              <div>
                <label className="block text-xs font-semibold text-[#718078] uppercase mb-1">
                  Private Admin Notes
                </label>
                <div className="flex gap-2">
                  <input
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Add internal note about this order..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
                  />
                  <button
                    onClick={handleSaveNotes}
                    className="px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
