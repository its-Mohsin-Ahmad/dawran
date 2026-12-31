import React, { useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminCMS() {
  const { cmsContent, setCmsContent, logActivity } = useAdmin();
  const [form, setForm] = useState(cmsContent);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setCmsContent(form);
    logActivity('Updated Website CMS content', 'cms');
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#172522]">Website Content (CMS)</h1>
          <p className="text-sm text-[#718078]">
            Manage storefront hero text, promotional banners, About Us, and footer details
          </p>
        </div>
        {saved && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold">
            <Check className="w-4 h-4" /> Published
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-[#E8EEEA] p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2 text-sm font-bold text-[#103F35] border-b border-[#E8EEEA] pb-2">
          <Globe className="w-4 h-4 text-[#D6A642]" /> Homepage & Hero
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Hero Heading</label>
            <input
              value={form.heroHeading}
              onChange={(e) => setForm({ ...form, heroHeading: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Hero CTA Button</label>
            <input
              value={form.heroButtonText}
              onChange={(e) => setForm({ ...form, heroButtonText: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Hero Description</label>
          <textarea
            rows={2}
            value={form.heroDescription}
            onChange={(e) => setForm({ ...form, heroDescription: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Promotional Announcement Bar</label>
          <input
            value={form.promoBanner}
            onChange={(e) => setForm({ ...form, promoBanner: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">About Us Content</label>
          <textarea
            rows={3}
            value={form.aboutText}
            onChange={(e) => setForm({ ...form, aboutText: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Footer Brand Description</label>
          <input
            value={form.footerDescription}
            onChange={(e) => setForm({ ...form, footerDescription: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm"
          />
        </div>

        <div className="flex justify-end pt-3 border-t border-[#E8EEEA]">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#103F35] text-white text-sm font-semibold hover:bg-[#0B302A]"
          >
            <Check className="w-4 h-4 text-[#D6A642]" />
            Save & Publish Content
          </button>
        </div>
      </form>
    </div>
  );
}
