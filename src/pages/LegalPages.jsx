import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';

function LegalLayout({ title, sections }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: title }]} />
      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#080808] mb-2">
        {title}
      </h1>
      <p className="text-xs uppercase tracking-[0.14em] text-[#C6A66B] font-semibold mb-8">
        Editable Template — Subject to Legal Review
      </p>
      <div className="bg-white border border-[#EEEEEC] rounded-2xl p-6 sm:p-10 space-y-6">
        {sections.map((s) => (
          <div key={s.heading} className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-[#080808]">
              {s.heading}
            </h2>
            <p className="text-sm text-[#555555] leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      sections={[
        {
          heading: '1. Information Collection',
          body: 'We collect information you provide directly when using our frontend demonstration store, such as form inputs stored locally in your browser.',
        },
        {
          heading: '2. Data Usage & Cookies',
          body: 'LocalStorage is used solely to persist your shopping bag and wishlist items across page reloads.',
        },
        {
          heading: '3. User Rights & Contact',
          body: 'For privacy inquiries, please contact support@dawran-placeholder.com.',
        },
      ]}
    />
  );
}

export function Terms() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      sections={[
        {
          heading: '1. Website Usage',
          body: 'This website is a frontend luxury e-commerce demonstration for DAWRAN STORE.',
        },
        {
          heading: '2. Product Information & Pricing',
          body: 'All product specifications, prices in PKR, and availability indicators are sample demonstration data.',
        },
        {
          heading: '3. Intellectual Property',
          body: 'All DAWRAN branding, layouts, and visual elements are presented for demonstration.',
        },
      ]}
    />
  );
}

export function ShippingReturns() {
  return (
    <LegalLayout
      title="Shipping & Returns"
      sections={[
        {
          heading: 'Shipping Process',
          body: 'Standard and Express delivery options are available across Pakistan. Delivery timelines are subject to courier schedules.',
        },
        {
          heading: 'Returns & Exchanges',
          body: 'Unused timepieces in original condition and packaging may be eligible for exchange. Please retain your demonstration order reference.',
        },
      ]}
    />
  );
}
