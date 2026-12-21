import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      addToast('Please fill in your name, valid email, and message.', 'error');
      return;
    }
    setSubmitted(true);
    addToast('Message sent! Our concierge will respond shortly.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="max-w-2xl mb-10">
        <span className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold">
          Concierge
        </span>
        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#080808] mt-2">
          Contact DAWRAN
        </h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3">
          Have a question about a timepiece, order, or warranty? Reach out to our support team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 flex items-start gap-4">
            <Mail className="w-5 h-5 text-[#C6A66B] mt-0.5" />
            <div>
              <h3 className="font-heading font-bold text-sm">Customer Support Email</h3>
              <p className="text-sm text-[#666666] mt-1">support@dawran-placeholder.com</p>
            </div>
          </div>
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 flex items-start gap-4">
            <Phone className="w-5 h-5 text-[#C6A66B] mt-0.5" />
            <div>
              <h3 className="font-heading font-bold text-sm">Contact Number</h3>
              <p className="text-sm text-[#666666] mt-1">+92 (000) 000-0000 (Placeholder)</p>
            </div>
          </div>
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 flex items-start gap-4">
            <MapPin className="w-5 h-5 text-[#C6A66B] mt-0.5" />
            <div>
              <h3 className="font-heading font-bold text-sm">Business Address</h3>
              <p className="text-sm text-[#666666] mt-1">DAWRAN Flagship Studio (Address Placeholder)</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#C6A66B] mx-auto" />
                <h2 className="font-heading text-xl font-bold">Message Received</h2>
                <p className="text-sm text-[#666666]">
                  Thank you for contacting DAWRAN. This is a frontend demonstration form.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
                  />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
                  />
                  <input
                    type="text"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
                  />
                </div>
                <textarea
                  rows="4"
                  placeholder="Your Message *"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
                />
                <button
                  type="submit"
                  className="bg-[#080808] text-white px-7 py-3 rounded text-sm font-medium hover:bg-[#171717] cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
