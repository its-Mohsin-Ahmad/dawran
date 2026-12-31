import React from 'react';
import { Download, Printer } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useAdmin } from '../context/AdminContext';

const monthlyData = [
  { month: 'Jul', revenue: 420000, orders: 62 },
  { month: 'Aug', revenue: 510000, orders: 74 },
  { month: 'Sep', revenue: 480000, orders: 68 },
  { month: 'Oct', revenue: 640000, orders: 91 },
  { month: 'Nov', revenue: 790000, orders: 112 },
  { month: 'Dec', revenue: 875420, orders: 128 },
];

export default function AdminAnalytics() {
  const { orders, products } = useAdmin();

  const exportCSV = () => {
    const rows = [
      ['Order ID', 'Customer', 'Email', 'Total (PKR)', 'Status', 'Date'],
      ...orders.map((o) => [
        o.id,
        o.customerName,
        o.customerEmail,
        o.total,
        o.status,
        o.date,
      ]),
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dawran-orders-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#172522]">Analytics & Reports</h1>
          <p className="text-sm text-[#718078]">
            Revenue performance, category breakdown, and exportable store reports
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold"
          >
            <Download className="w-4 h-4 text-[#D6A642]" />
            Export CSV
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E8EEEA] text-[#172522] text-xs font-semibold"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#172522] mb-4">
          Monthly Revenue (PKR)
        </h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8EEEA" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#718078' }} />
              <YAxis tick={{ fontSize: 12, fill: '#718078' }} />
              <Tooltip
                formatter={(val) => [`PKR ${Number(val).toLocaleString()}`, 'Revenue']}
              />
              <Bar dataKey="revenue" fill="#103F35" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm">
          <h3 className="text-sm font-bold text-[#172522] mb-3">
            Catalog Summary
          </h3>
          <p className="text-xs text-[#718078]">
            Active products: <strong className="text-[#172522]">{products.length}</strong>
          </p>
          <p className="text-xs text-[#718078] mt-1">
            Total orders recorded: <strong className="text-[#172522]">{orders.length}</strong>
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm">
          <h3 className="text-sm font-bold text-[#172522] mb-3">
            Top Performing Category
          </h3>
          <p className="text-lg font-bold text-[#103F35]">Luxury Watches</p>
          <p className="text-xs text-[#718078] mt-1">
            Accounts for 68% of total store revenue
          </p>
        </div>
      </div>
    </div>
  );
}
