import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Wallet,
  ShoppingBag,
  Users,
  Package,
  Calendar,
  ArrowUpRight,
  Plus,
  ClipboardList,
  MessageSquare,
  Tag,
  DollarSign,
  BarChart3,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useAdmin } from '../context/AdminContext';

const REVENUE_SERIES = {
  '7D': [
    { label: 'Mon', revenue: 112000 },
    { label: 'Tue', revenue: 145000 },
    { label: 'Wed', revenue: 128000 },
    { label: 'Thu', revenue: 179000 },
    { label: 'Fri', revenue: 210000 },
    { label: 'Sat', revenue: 245000 },
    { label: 'Sun', revenue: 268000 },
  ],
  '30D': [
    { label: 'Nov 30', revenue: 240000 },
    { label: 'Dec 05', revenue: 365000 },
    { label: 'Dec 10', revenue: 380000 },
    { label: 'Dec 15', revenue: 495000 },
    { label: 'Dec 20', revenue: 642750 },
    { label: 'Dec 25', revenue: 615000 },
    { label: 'Dec 30', revenue: 690000 },
  ],
  '3M': [
    { label: 'Oct', revenue: 1850000 },
    { label: 'Nov', revenue: 2340000 },
    { label: 'Dec', revenue: 2980000 },
  ],
  '1Y': [
    { label: 'Q1', revenue: 4200000 },
    { label: 'Q2', revenue: 5600000 },
    { label: 'Q3', revenue: 6900000 },
    { label: 'Q4', revenue: 8750000 },
  ],
};

const SPARK_1 = [{ v: 20 }, { v: 32 }, { v: 28 }, { v: 45 }, { v: 40 }, { v: 58 }];
const SPARK_2 = [{ v: 15 }, { v: 22 }, { v: 30 }, { v: 28 }, { v: 42 }, { v: 48 }];
const SPARK_3 = [{ v: 25 }, { v: 20 }, { v: 35 }, { v: 44 }, { v: 39 }, { v: 52 }];
const SPARK_4 = [{ v: 30 }, { v: 34 }, { v: 32 }, { v: 38 }, { v: 41 }, { v: 46 }];

const STATUS_BADGE = {
  Pending: 'bg-[#F6E8C8] text-[#9A6B16]',
  Delivered: 'bg-emerald-100 text-emerald-700',
  Shipped: 'bg-sky-100 text-sky-700',
  Processing: 'bg-purple-100 text-purple-700',
  Confirmed: 'bg-slate-100 text-slate-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function AdminDashboard() {
  const { products, orders, customers, activityLogs } = useAdmin();
  const [dateFilter, setDateFilter] = useState('Last 30 Days');
  const [chartRange, setChartRange] = useState('30D');

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + o.total, 0) + 680920,
    [orders]
  );

  const orderStatusData = useMemo(() => {
    const counts = { Delivered: 0, Processing: 0, Shipped: 0, Pending: 0 };
    orders.forEach((o) => {
      if (counts[o.status] !== undefined) counts[o.status] += 1;
    });
    return [
      { name: 'Delivered', value: counts.Delivered || 1, color: '#10B981' },
      { name: 'Processing', value: counts.Processing || 1, color: '#3B82F6' },
      { name: 'Shipped', value: counts.Shipped || 1, color: '#F59E0B' },
      { name: 'Pending', value: counts.Pending || 1, color: '#9CA3AF' },
    ];
  }, [orders]);

  const topProducts = useMemo(
    () => [...products].sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0)).slice(0, 3),
    [products]
  );

  const summaryCards = [
    {
      label: 'Total Revenue',
      value: `PKR ${totalRevenue.toLocaleString('en-PK')}`,
      change: '+12.5%',
      icon: Wallet,
      color: '#103F35',
      spark: SPARK_1,
    },
    {
      label: 'Total Orders',
      value: (1243 + orders.length).toLocaleString(),
      change: '+8.2%',
      icon: ShoppingBag,
      color: '#3B82F6',
      spark: SPARK_2,
    },
    {
      label: 'Total Customers',
      value: (8727 + customers.length).toLocaleString(),
      change: '+14.7%',
      icon: Users,
      color: '#D6A642',
      spark: SPARK_3,
    },
    {
      label: 'Total Products',
      value: products.length.toString(),
      change: '+2.1%',
      icon: Package,
      color: '#10B981',
      spark: SPARK_4,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header + Date Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#103F35] flex items-center justify-center shrink-0 shadow-sm">
            <span className="font-heading text-2xl font-extrabold text-[#D6A642]">D</span>
          </div>
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#172522]">
              Welcome Back, Admin!
            </h1>
            <p className="text-sm text-[#718078]">
              Here&apos;s what&apos;s happening with your DAWRAN store today.
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 bg-white border border-[#E8EEEA] rounded-xl px-3.5 py-2 shadow-2xs self-start sm:self-auto">
          <Calendar className="w-4 h-4 text-[#718078]" />
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="text-xs font-semibold text-[#172522] bg-transparent outline-none cursor-pointer"
          >
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white border border-[#E8EEEA] rounded-2xl p-5 shadow-2xs hover:shadow-md transition-shadow flex items-center justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#F4F7F5] flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#103F35]" />
                  </div>
                  <span className="text-xs font-medium text-[#718078]">{card.label}</span>
                </div>
                <div className="font-heading text-xl font-extrabold text-[#172522] pt-1">
                  {card.value}
                </div>
                <div className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <span>↑ {card.change}</span>
                  <span className="text-[#718078] font-normal">vs prev.</span>
                </div>
              </div>

              <div className="w-20 h-12 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={card.spark}>
                    <Area
                      type="monotone"
                      dataKey="v"
                      stroke={card.color}
                      strokeWidth={2}
                      fill={card.color}
                      fillOpacity={0.12}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Row: Revenue Analytics + Order Status + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Revenue Analytics */}
        <div className="lg:col-span-6 bg-white border border-[#E8EEEA] rounded-2xl p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-heading text-base font-bold text-[#172522]">
                Revenue Analytics
              </h2>
              <p className="text-xs text-[#718078]">Store performance ({dateFilter})</p>
            </div>
            <div className="flex items-center gap-1 bg-[#F4F7F5] p-1 rounded-xl">
              {['7D', '30D', '3M', '1Y'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setChartRange(r)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    chartRange === r
                      ? 'bg-[#103F35] text-white'
                      : 'text-[#718078] hover:text-[#172522]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_SERIES[chartRange]}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#103F35" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#103F35" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8EEEA" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#718078' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#718078' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${Math.round(v / 1000)}K`} />
                <Tooltip
                  formatter={(val) => [`PKR ${Number(val).toLocaleString('en-PK')}`, 'Revenue']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E8EEEA', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#103F35" strokeWidth={2.5} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status Donut */}
        <div className="lg:col-span-3 bg-white border border-[#E8EEEA] rounded-2xl p-6 shadow-2xs flex flex-col justify-between">
          <h2 className="font-heading text-base font-bold text-[#172522]">Order Status</h2>
          <div className="h-44 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  innerRadius={48}
                  outerRadius={68}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {orderStatusData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-heading text-xl font-extrabold text-[#172522]">
                {orders.length}
              </span>
              <span className="text-[10px] text-[#718078]">Recent</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            {orderStatusData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#172522]">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-bold text-[#172522]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-3 bg-white border border-[#E8EEEA] rounded-2xl p-6 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-bold text-[#172522]">Recent Activity</h2>
            <Link to="/admin/notifications" className="text-xs font-semibold text-[#D6A642] hover:underline">
              View All →
            </Link>
          </div>

          <div className="space-y-3.5 flex-1">
            {activityLogs.slice(0, 5).map((act) => (
              <div key={act.id} className="flex items-start gap-2.5 text-xs">
                <span className="w-2 h-2 rounded-full bg-[#103F35] mt-1.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-[#172522] leading-snug">{act.action}</p>
                  <p className="text-[10px] text-[#718078] mt-0.5">
                    {act.user} · {act.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Top Selling Products + Recent Orders + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Top Selling Products */}
        <div className="lg:col-span-4 bg-white border border-[#E8EEEA] rounded-2xl p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-bold text-[#172522]">
              Top Selling Products
            </h2>
            <Link to="/admin/products" className="text-xs font-semibold text-[#D6A642] hover:underline">
              View All →
            </Link>
          </div>

          <div className="space-y-4">
            {topProducts.map((p, idx) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#718078] w-4">{idx + 1}</span>
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="w-10 h-10 rounded-lg bg-[#F4F7F5] object-contain p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-[#172522] truncate">{p.name}</p>
                  <p className="text-[11px] text-[#718078]">{p.salesCount} sold</p>
                </div>
                <span className="text-xs font-bold text-[#103F35]">
                  PKR {p.price.toLocaleString('en-PK')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="lg:col-span-5 bg-white border border-[#E8EEEA] rounded-2xl p-6 shadow-2xs overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-base font-bold text-[#172522]">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-[#D6A642] hover:underline">
              View All →
            </Link>
          </div>

          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-[#718078] border-b border-[#E8EEEA]">
                <th className="pb-2.5 font-semibold">#Order</th>
                <th className="pb-2.5 font-semibold">Customer</th>
                <th className="pb-2.5 font-semibold">Amount</th>
                <th className="pb-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EEEA]">
              {orders.slice(0, 5).map((o) => (
                <tr key={o.id} className="hover:bg-[#F4F7F5]/60">
                  <td className="py-2.5 font-bold text-[#172522]">#{o.id}</td>
                  <td className="py-2.5 text-[#172522]">{o.customerName}</td>
                  <td className="py-2.5 font-semibold">PKR {o.total.toLocaleString('en-PK')}</td>
                  <td className="py-2.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${STATUS_BADGE[o.status] || 'bg-gray-100'}`}>
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-3 bg-white border border-[#E8EEEA] rounded-2xl p-6 shadow-2xs">
          <h2 className="font-heading text-base font-bold text-[#172522] mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Add Product', icon: Plus, to: '/admin/products' },
              { label: 'Manage Orders', icon: ClipboardList, to: '/admin/orders' },
              { label: 'View Messages', icon: MessageSquare, to: '/admin/messages' },
              { label: 'Manage Coupons', icon: Tag, to: '/admin/coupons' },
              { label: 'Update Prices', icon: DollarSign, to: '/admin/pricing' },
              { label: 'View Reports', icon: BarChart3, to: '/admin/analytics' },
            ].map((qa) => {
              const Icon = qa.icon;
              return (
                <Link
                  key={qa.label}
                  to={qa.to}
                  className="bg-[#F4F7F5] hover:bg-[#103F35] hover:text-white rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-colors group"
                >
                  <Icon className="w-4 h-4 text-[#103F35] group-hover:text-[#D6A642]" />
                  <span className="text-[11px] font-semibold">{qa.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
