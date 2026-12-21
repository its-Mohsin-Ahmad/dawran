import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DawranLogo from './DawranLogo';
import { useToast } from '../context/ToastContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { addToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    setEmail('');
    addToast('Welcome to DAWRAN. You are now subscribed.');
  };

  return (
    <footer className="bg-[#080808] text-[#F7F7F5] pt-16 pb-8 border-t border-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#222222]">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <DawranLogo dark />
            <p className="text-sm text-[#C9C9C9] max-w-sm leading-relaxed">
              More than a watch. A statement of time. Crafted with architectural precision for modern horology enthusiasts.
            </p>
            <div className="pt-2">
              <p className="text-xs uppercase tracking-[0.14em] text-[#C6A66B] font-semibold mb-2.5">
                Private Newsletter
              </p>
              {subscribed ? (
                <p className="text-sm text-[#C6A66B] font-medium">
                  Thank you for subscribing to DAWRAN updates.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex max-w-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-[#171717] border border-[#2C2C2C] text-sm px-4 py-2.5 rounded-l text-white placeholder:text-[#777777] outline-none focus:border-[#C6A66B]"
                  />
                  <button
                    type="submit"
                    className="bg-[#C6A66B] text-[#080808] font-semibold text-xs uppercase tracking-[0.12em] px-5 py-2.5 rounded-r hover:bg-[#d4b67d] transition-colors cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-heading text-xs uppercase tracking-[0.16em] text-[#C6A66B] font-semibold mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C9C9C9]">
              <li><Link to="/shop" className="hover:text-white transition-colors">All Watches</Link></li>
              <li><Link to="/collections/men" className="hover:text-white transition-colors">Men&apos;s Watches</Link></li>
              <li><Link to="/collections/women" className="hover:text-white transition-colors">Women&apos;s Watches</Link></li>
              <li><Link to="/collections" className="hover:text-white transition-colors">Collections</Link></li>
              <li><Link to="/search" className="hover:text-white transition-colors">Search</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading text-xs uppercase tracking-[0.16em] text-[#C6A66B] font-semibold mb-4">
              Support
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C9C9C9]">
              <li><Link to="/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About DAWRAN</Link></li>
              <li><Link to="/account" className="hover:text-white transition-colors">My Account</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-heading text-xs uppercase tracking-[0.16em] text-[#C6A66B] font-semibold mb-4">
              Policies
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C9C9C9]">
              <li><Link to="/shipping-returns" className="hover:text-white transition-colors">Shipping &amp; Returns</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#888888]">
          <p>© {new Date().getFullYear()} DAWRAN STORE. All rights reserved.</p>
          <p>Frontend Demonstration · Luxury Timepieces</p>
        </div>
      </div>
    </footer>
  );
}
