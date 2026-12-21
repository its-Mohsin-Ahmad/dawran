import React, { useState } from 'react';
import { CheckCircle2, Package } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useToast } from '../context/ToastContext';

const STEPS = [
  'Order Placed',
  'Processing',
  'Dispatched',
  'Out for Delivery',
  'Delivered',
];

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('');
  const [contact, setContact] = useState('');
  const [tracked, setTracked] = useState(false);
  const { addToast } = useToast();

  const handleTrack = (e) => {
    e.preventDefault();
    if (!orderId.trim() || !contact.trim()) {
      addToast('Please enter both order number and email/phone.', 'error');
      return;
    }
    setTracked(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: 'Track Order' }]} />

      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#080808] mb-3">
        Track Your Order
      </h1>
      <p className="text-sm text-[#666666] mb-8">
        Enter your order number to view demonstration tracking status.
      </p>

      <form
        onSubmit={handleTrack}
        className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-4 mb-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Order Number (e.g. DWR-104920)"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
          />
          <input
            type="text"
            placeholder="Email or Phone"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
          />
        </div>
        <button
          type="submit"
          className="bg-[#080808] text-white px-6 py-3 rounded text-sm font-medium hover:bg-[#171717] cursor-pointer"
        >
          Track Order
        </button>
      </form>

      {tracked && (
        <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-[#EEEEEC] pb-4">
            <div className="flex items-center gap-2.5">
              <Package className="w-5 h-5 text-[#C6A66B]" />
              <span className="font-heading font-bold">Order {orderId}</span>
            </div>
            <span className="text-xs uppercase tracking-[0.12em] bg-[#EEEEEC] px-3 py-1 rounded-full font-semibold">
              Demo Status: Dispatched
            </span>
          </div>

          <div className="space-y-4">
            {STEPS.map((step, idx) => {
              const completed = idx <= 2;
              return (
                <div key={step} className="flex items-center gap-3">
                  <CheckCircle2
                    className={`w-5 h-5 ${
                      completed ? 'text-[#C6A66B]' : 'text-[#C9C9C9]'
                    }`}
                  />
                  <span
                    className={`text-sm ${
                      completed ? 'font-semibold text-[#080808]' : 'text-[#888888]'
                    }`}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
