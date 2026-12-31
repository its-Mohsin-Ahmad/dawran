import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminLogin() {
  const { loginAdmin } = useAdmin();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@dawran.pk');
  const [password, setPassword] = useState('dawran2026');
  const [role, setRole] = useState('Super Admin');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      setError('Please enter a valid admin email and password.');
      return;
    }
    loginAdmin(email, role);
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-[#F4F7F5] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E8EEEA] shadow-xl overflow-hidden">
        <div className="bg-[#103F35] text-white p-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#0B302A] border border-[#D6A642]/40 flex items-center justify-center mx-auto mb-3">
            <span className="font-heading text-2xl font-extrabold text-[#D6A642]">D</span>
          </div>
          <h1 className="font-heading text-xl font-bold tracking-[0.18em]">DAWRAN</h1>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#D6A642] mt-0.5">
            Luxury Lifestyle · Admin Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-2.5 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#172522] mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#E8EEEA] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#172522] outline-none focus:border-[#103F35]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#172522] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#E8EEEA] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#172522] outline-none focus:border-[#103F35]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#172522] mb-1.5">
              Admin Role
            </label>
            <div className="relative">
              <ShieldCheck className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full border border-[#E8EEEA] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#172522] bg-white outline-none focus:border-[#103F35]"
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Product Manager">Product Manager</option>
                <option value="Order Manager">Order Manager</option>
                <option value="Support Manager">Support Manager</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#103F35] hover:bg-[#0B302A] text-white py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Sign In to Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="text-center pt-2">
            <Link to="/" className="text-xs text-[#718078] hover:text-[#103F35] underline">
              ← Return to DAWRAN Storefront
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
