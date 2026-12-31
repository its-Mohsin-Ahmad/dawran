import React from 'react';
import { ShieldCheck, Check } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const ROLES = [
  {
    name: 'Super Admin',
    description: 'Full access to all modules, settings, and admin roles.',
    permissions: ['Dashboard', 'Products', 'Orders', 'Pricing', 'CMS', 'Settings', 'Roles'],
  },
  {
    name: 'Product Manager',
    description: 'Manage products, categories, pricing, and inventory.',
    permissions: ['Dashboard', 'Products', 'Categories', 'Pricing', 'Inventory'],
  },
  {
    name: 'Order Manager',
    description: 'Process orders, deliveries, and order-related support.',
    permissions: ['Dashboard', 'Orders', 'Customers', 'Notifications'],
  },
  {
    name: 'Support Manager',
    description: 'Handle customer messages, inquiries, and reviews.',
    permissions: ['Dashboard', 'Messages', 'Reviews', 'Customers'],
  },
];

export default function AdminRoles() {
  const { adminUser, switchRole } = useAdmin();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#172522]">Admin Roles & Permissions</h1>
        <p className="text-sm text-[#718078]">
          Current active role: <strong className="text-[#103F35]">{adminUser?.role}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ROLES.map((r) => {
          const isCurrent = adminUser?.role === r.name;
          return (
            <div
              key={r.name}
              className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between ${
                isCurrent ? 'border-[#D6A642] ring-1 ring-[#D6A642]' : 'border-[#E8EEEA]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#103F35]" />
                    <h3 className="text-base font-bold text-[#172522]">{r.name}</h3>
                  </div>
                  {isCurrent && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F6E8C8] text-[#103F35] text-[11px] font-semibold">
                      Active
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#718078] mt-1">{r.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {r.permissions.map((p) => (
                    <span
                      key={p}
                      className="px-2 py-0.5 rounded-md bg-[#F4F7F5] text-[11px] font-medium text-[#172522]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => switchRole(r.name)}
                disabled={isCurrent}
                className="mt-4 w-full py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold disabled:opacity-40 inline-flex items-center justify-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5 text-[#D6A642]" />
                {isCurrent ? 'Current Role' : `Switch to ${r.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
