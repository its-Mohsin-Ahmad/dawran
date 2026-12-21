import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const FAQ_DATA = [
  {
    category: 'Orders',
    items: [
      {
        q: 'How can I place an order?',
        a: 'Select your preferred timepiece and color variant, add it to your shopping bag, and proceed to checkout.',
      },
      {
        q: 'How do I track my order?',
        a: 'Visit the Track Order page and enter your order number and email or phone number.',
      },
      {
        q: 'Can I cancel an order?',
        a: 'Orders can be cancelled prior to dispatch by contacting our support team.',
      },
    ],
  },
  {
    category: 'Products',
    items: [
      {
        q: 'How do I choose a watch?',
        a: 'Filter by collection, strap material, or case size in our Shop catalog, or explore our Men’s and Women’s collections.',
      },
      {
        q: 'What colors are available?',
        a: 'Depending on the model, finishes include Silver, Black, Gold, Rose Gold, Silver & Gold, and Midnight Blue.',
      },
    ],
  },
  {
    category: 'Shipping & Returns',
    items: [
      {
        q: 'Do you deliver across Pakistan?',
        a: 'Yes, nationwide express delivery is available. (Sample policy placeholder.)',
      },
      {
        q: 'Can I return or exchange a product?',
        a: 'Unused timepieces in original packaging may be eligible for exchange or return. See our Shipping & Returns page.',
      },
    ],
  },
];

export default function FAQ() {
  const [openKey, setOpenKey] = useState('Orders-0');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: 'FAQ' }]} />

      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#080808] mb-3">
        Frequently Asked Questions
      </h1>
      <p className="text-sm text-[#666666] mb-10">
        Sample policy answers for demonstration purposes.
      </p>

      <div className="space-y-8">
        {FAQ_DATA.map((group) => (
          <div key={group.category}>
            <h2 className="font-heading text-lg font-bold text-[#080808] mb-3">
              {group.category}
            </h2>
            <div className="space-y-2.5">
              {group.items.map((item, idx) => {
                const key = `${group.category}-${idx}`;
                const isOpen = openKey === key;
                return (
                  <div
                    key={key}
                    className="bg-white border border-[#EEEEEC] rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? null : key)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left font-heading text-sm font-semibold text-[#080808] cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-[#555555] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
