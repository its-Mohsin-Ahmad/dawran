import React from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminNotifications() {
  const { notifications, setNotifications } = useAdmin();

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markOneRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#172522]">Notifications</h1>
          <p className="text-sm text-[#718078]">
            Store alerts for new orders, messages, and low inventory
          </p>
        </div>
        <button
          onClick={markAllRead}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#103F35] text-white text-xs font-semibold"
        >
          <CheckCheck className="w-4 h-4 text-[#D6A642]" />
          Mark All Read
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8EEEA] divide-y divide-[#E8EEEA] shadow-sm">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => markOneRead(n.id)}
            className={`p-4 flex items-start justify-between gap-4 cursor-pointer transition ${
              n.read ? 'bg-white' : 'bg-[#F6E8C8]/25'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F4F7F5] flex items-center justify-center text-[#103F35] shrink-0">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#172522]">{n.title}</p>
                <p className="text-xs text-[#718078] mt-0.5">{n.message}</p>
              </div>
            </div>
            <span className="text-[11px] text-[#718078] shrink-0">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
