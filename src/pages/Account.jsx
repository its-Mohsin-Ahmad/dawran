import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, LogOut, Package, Heart, MapPin } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useToast } from '../context/ToastContext';

export default function Account({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { addToast } = useToast();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.includes('@') || !password.trim()) {
      addToast('Please enter a valid email and password.', 'error');
      return;
    }
    setLoggedInUser({ name: 'Demo Client', email });
    addToast('Signed in (frontend demonstration).');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !password.trim()) {
      addToast('Please complete all registration fields.', 'error');
      return;
    }
    setLoggedInUser({ name, email });
    addToast('Account created (frontend demonstration).');
  };

  if (loggedInUser) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs items={[{ label: 'My Account' }]} />
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-3xl font-extrabold text-[#080808]">
              Welcome, {loggedInUser.name}
            </h1>
            <p className="text-sm text-[#666666]">{loggedInUser.email} (Demo Session)</p>
          </div>
          <button
            type="button"
            onClick={() => setLoggedInUser(null)}
            className="inline-flex items-center gap-2 border border-[#080808] px-4 py-2 rounded text-xs font-semibold"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-2">
            <User className="w-5 h-5 text-[#C6A66B]" />
            <h2 className="font-heading font-bold">Profile Information</h2>
            <p className="text-sm text-[#666666]">{loggedInUser.name}</p>
            <p className="text-sm text-[#666666]">{loggedInUser.email}</p>
          </div>
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-2">
            <Package className="w-5 h-5 text-[#C6A66B]" />
            <h2 className="font-heading font-bold">Order History</h2>
            <p className="text-sm text-[#666666]">No recent orders in this demo session.</p>
          </div>
          <div className="bg-white border border-[#EEEEEC] rounded-xl p-6 space-y-2">
            <Heart className="w-5 h-5 text-[#C6A66B]" />
            <h2 className="font-heading font-bold">Saved Wishlist</h2>
            <Link to="/wishlist" className="text-sm underline font-semibold">
              View Saved Timepieces
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white border border-[#EEEEEC] rounded-2xl p-8 space-y-6">
        <div className="flex border-b border-[#EEEEEC]">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 pb-3 text-sm font-heading font-bold border-b-2 ${
              mode === 'login' ? 'border-[#080808] text-[#080808]' : 'border-transparent text-[#888888]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 pb-3 text-sm font-heading font-bold border-b-2 ${
              mode === 'register' ? 'border-[#080808] text-[#080808]' : 'border-transparent text-[#888888]'
            }`}
          >
            Register
          </button>
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
            />
            <button
              type="submit"
              className="w-full bg-[#080808] text-white py-3 rounded text-sm font-medium hover:bg-[#171717] cursor-pointer"
            >
              Sign In (Demo)
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#C9C9C9] rounded px-4 py-2.5 text-sm outline-none focus:border-[#080808]"
            />
            <button
              type="submit"
              className="w-full bg-[#080808] text-white py-3 rounded text-sm font-medium hover:bg-[#171717] cursor-pointer"
            >
              Create Account (Demo)
            </button>
          </form>
        )}

        <p className="text-[11px] text-center text-[#888888]">
          Simulated frontend authentication for demonstration purposes only.
        </p>
      </div>
    </div>
  );
}
