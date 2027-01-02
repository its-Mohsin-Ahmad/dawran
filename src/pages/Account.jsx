import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import {
  User,
  LogOut,
  Package,
  Heart,
  Eye,
  EyeOff,
  Mail,
  Lock,
  Phone,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useToast } from '../context/ToastContext';

const CUSTOMER_SESSION_KEY = 'dawran_customer_user';
const REGISTERED_USERS_KEY = 'dawran_registered_customers';

function getPasswordStrength(pw) {
  if (!pw) return { score: 0, label: '', color: 'bg-gray-200' };
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;

  if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-red-500' };
  if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-500' };
  if (score === 3) return { score: 3, label: 'Good', color: 'bg-[#D6A642]' };
  return { score: 4, label: 'Strong', color: 'bg-[#103F35]' };
}

export default function Account({ initialMode = 'login' }) {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const containerRef = useRef(null);

  const [mode, setMode] = useState(initialMode); // 'login' | 'register' | 'forgot' | 'success'
  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      const saved = localStorage.getItem(CUSTOMER_SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showLoginPw, setShowLoginPw] = useState(false);

  // Register state
  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegPw, setShowRegPw] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setErrorMsg('');
  }, [initialMode]);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.auth-animate',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [mode, loggedInUser]);

  const persistSession = (user) => {
    setLoggedInUser(user);
    localStorage.setItem(CUSTOMER_SESSION_KEY, JSON.stringify(user));
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    localStorage.removeItem(CUSTOMER_SESSION_KEY);
    addToast('Signed out of your DAWRAN account.');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg('');

    const emailTrim = loginEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!loginPassword.trim()) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      try {
        const users = JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY) || '[]');
        const found = users.find((u) => u.email.toLowerCase() === emailTrim);
        if (found && found.password !== loginPassword) {
          setErrorMsg('Incorrect password. Please try again.');
          setLoading(false);
          return;
        }
        const sessionUser = found
          ? { name: found.name, email: found.email, phone: found.phone, role: 'customer' }
          : { name: emailTrim.split('@')[0], email: emailTrim, role: 'customer' };

        persistSession(sessionUser);
        addToast('Welcome back to DAWRAN.');
      } catch {
        setErrorMsg('Unable to sign in right now. Please try again.');
      } finally {
        setLoading(false);
      }
    }, 450);
  };

  const handleGoogleLogin = () => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      const sessionUser = {
        name: 'DAWRAN Client',
        email: 'client@dawran.pk',
        role: 'customer',
        provider: 'google',
      };
      persistSession(sessionUser);
      addToast('Signed in with Google.');
      setLoading(false);
    }, 450);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg('');

    const emailTrim = regEmail.trim().toLowerCase();
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!/^[+\d\s()-]{7,18}$/.test(phone.trim())) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (regPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (regPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (!acceptTerms) {
      setErrorMsg('Please accept the Terms & Conditions and Privacy Policy.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      try {
        const users = JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY) || '[]');
        if (users.some((u) => u.email.toLowerCase() === emailTrim)) {
          setErrorMsg('An account with this email already exists. Please sign in.');
          setLoading(false);
          return;
        }
        const newUser = {
          id: `cust-${Date.now()}`,
          name: fullName.trim(),
          email: emailTrim,
          phone: phone.trim(),
          password: regPassword,
          role: 'customer',
          createdAt: new Date().toISOString(),
        };
        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify([...users, newUser]));
        persistSession({
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
          role: 'customer',
        });
        addToast('Welcome to DAWRAN! Your account has been created.');
        setMode('success');
      } catch {
        setErrorMsg('Unable to create account. Please try again.');
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setForgotSent(true);
    addToast('Password reset link sent to your email.');
  };

  const pwStrength = getPasswordStrength(regPassword);

  // Registration Success Screen
  if (mode === 'success' && loggedInUser) {
    return (
      <div
        ref={containerRef}
        className="min-h-[82vh] bg-[#F7F6F0] flex items-center justify-center px-4 py-14"
      >
        <div className="auth-animate bg-white border border-[#E8EEEA] rounded-3xl max-w-lg w-full p-8 sm:p-10 text-center shadow-[0_20px_60px_rgba(16,63,53,0.08)]">
          <div className="w-16 h-16 rounded-2xl bg-[#103F35] text-[#D6A642] flex items-center justify-center mx-auto mb-5 shadow-md">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A642]">
            DAWRAN — LUXURY LIFESTYLE
          </p>
          <h1 className="font-heading text-3xl font-extrabold text-[#172522] mt-2">
            Welcome to DAWRAN
          </h1>
          <p className="text-sm text-[#718078] mt-2 leading-relaxed">
            Your journey into timeless luxury begins here, {loggedInUser.name}.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#103F35] text-white text-sm font-semibold hover:bg-[#0B302A] transition"
            >
              Continue to Store
              <ArrowRight className="w-4 h-4 text-[#D6A642]" />
            </button>
            <button
              onClick={() => setMode('dashboard')}
              className="flex-1 px-5 py-3 rounded-xl border border-[#E8EEEA] text-[#172522] text-sm font-semibold hover:bg-[#F7F6F0] transition"
            >
              Go to My Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Customer Dashboard
  if (loggedInUser) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs items={[{ label: 'My Account' }]} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-heading text-3xl font-extrabold text-[#172522]">
              Welcome, {loggedInUser.name}
            </h1>
            <p className="text-sm text-[#718078]">{loggedInUser.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 border border-[#103F35] text-[#103F35] hover:bg-[#103F35] hover:text-white px-4 py-2 rounded-xl text-xs font-semibold transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E8EEEA] rounded-2xl p-6 space-y-2 shadow-sm">
            <User className="w-5 h-5 text-[#D6A642]" />
            <h2 className="font-heading font-bold text-[#172522]">Profile Information</h2>
            <p className="text-sm text-[#718078]">{loggedInUser.name}</p>
            <p className="text-sm text-[#718078]">{loggedInUser.email}</p>
            {loggedInUser.phone && (
              <p className="text-sm text-[#718078]">{loggedInUser.phone}</p>
            )}
          </div>
          <div className="bg-white border border-[#E8EEEA] rounded-2xl p-6 space-y-2 shadow-sm">
            <Package className="w-5 h-5 text-[#D6A642]" />
            <h2 className="font-heading font-bold text-[#172522]">Order History</h2>
            <p className="text-sm text-[#718078]">
              Track your luxury orders anytime.
            </p>
            <Link to="/track-order" className="inline-block text-xs font-semibold text-[#103F35] underline">
              Track an Order
            </Link>
          </div>
          <div className="bg-white border border-[#E8EEEA] rounded-2xl p-6 space-y-2 shadow-sm">
            <Heart className="w-5 h-5 text-[#D6A642]" />
            <h2 className="font-heading font-bold text-[#172522]">Saved Wishlist</h2>
            <Link to="/wishlist" className="text-sm text-[#103F35] underline font-semibold">
              View Saved Timepieces
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Split-Screen Login / Register / Forgot Password
  return (
    <div
      ref={containerRef}
      className="min-h-[88vh] bg-[#F7F6F0] flex items-center justify-center px-4 py-10 sm:py-14"
    >
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-[#E8EEEA] shadow-[0_24px_70px_rgba(16,63,53,0.10)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT SIDE: Luxury Editorial Branding */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#103F35] via-[#0B302A] to-[#071F1B] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#D6A642]/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#D6A642]/10 blur-3xl pointer-events-none" />

          <div className="auth-animate relative z-10">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="DAWRAN"
                className="h-9 w-auto object-contain brightness-0 invert"
              />
              <div>
                <p className="text-sm font-bold tracking-[0.22em] text-white">DAWRAN</p>
                <p className="text-[10px] tracking-[0.24em] text-[#D6A642] uppercase">
                  Luxury Lifestyle
                </p>
              </div>
            </div>

            <div className="mt-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-[#F6E8C8]">
                <Sparkles className="w-3.5 h-3.5 text-[#D6A642]" />
                Curated Craftsmanship
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold leading-tight mt-4">
                Experience Luxury. Discover DAWRAN.
              </h2>
              <p className="text-sm text-white/75 mt-3 leading-relaxed">
                Handcrafted timepieces, signature leather wallets, and timeless accessories
                designed for those who lead with quiet confidence.
              </p>
            </div>
          </div>

          <div className="auth-animate relative z-10 mt-8 pt-6 border-t border-white/15 flex items-center justify-between text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D6A642]" />
              Authentic Guarantee
            </span>
            <span>Lahore • Karachi • Islamabad</span>
          </div>
        </div>

        {/* RIGHT SIDE: Auth Form Card */}
        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-white">
          <div className="auth-animate">
            {mode === 'login' && (
              <>
                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172522]">
                  Welcome Back
                </h1>
                <p className="text-sm text-[#718078] mt-1">
                  Sign in to your DAWRAN account.
                </p>

                {errorMsg && (
                  <div className="mt-4 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleLogin} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172522] mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm text-[#172522] focus:outline-none focus:border-[#103F35]"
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
                        type={showLoginPw ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm text-[#172522] focus:outline-none focus:border-[#103F35]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPw(!showLoginPw)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718078] hover:text-[#172522]"
                      >
                        {showLoginPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <label className="inline-flex items-center gap-2 text-[#718078] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-[#E8EEEA] accent-[#103F35]"
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('forgot');
                        setErrorMsg('');
                        setForgotSent(false);
                      }}
                      className="font-semibold text-[#103F35] hover:text-[#D6A642] transition"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-[#103F35] hover:bg-[#0B302A] text-white text-sm font-semibold transition shadow-sm disabled:opacity-60"
                  >
                    {loading ? 'Signing In...' : 'Sign In'}
                  </button>
                </form>

                <div className="my-5 flex items-center gap-3">
                  <div className="flex-1 h-px bg-[#E8EEEA]" />
                  <span className="text-[11px] uppercase tracking-wider text-[#718078]">or</span>
                  <div className="flex-1 h-px bg-[#E8EEEA]" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full py-2.5 rounded-xl border border-[#E8EEEA] bg-white hover:bg-[#F7F6F0] text-sm font-semibold text-[#172522] transition flex items-center justify-center gap-2"
                >
                  <span className="w-4 h-4 rounded-full bg-[#103F35] text-[#D6A642] text-[10px] font-bold flex items-center justify-center">
                    G
                  </span>
                  Continue with Google
                </button>

                <p className="text-center text-xs text-[#718078] mt-6">
                  New to DAWRAN?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setErrorMsg('');
                    }}
                    className="font-bold text-[#103F35] hover:text-[#D6A642]"
                  >
                    Create Account
                  </button>
                </p>
              </>
            )}

            {mode === 'register' && (
              <>
                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172522]">
                  Create Your DAWRAN Account
                </h1>
                <p className="text-sm text-[#718078] mt-1">
                  Join DAWRAN and discover a world of timeless luxury.
                </p>

                {errorMsg && (
                  <div className="mt-4 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleRegister} className="mt-5 space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#172522] mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ahmed Khan"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#172522] mb-1">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172522] mb-1">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+92 300 1234567"
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#172522] mb-1">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type={showRegPw ? 'text' : 'password'}
                          required
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="Min. 6 characters"
                          className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPw(!showRegPw)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718078]"
                        >
                          {showRegPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172522] mb-1">
                        Confirm Password
                      </label>
                      <input
                        type={showRegPw ? 'text' : 'password'}
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                      />
                    </div>
                  </div>

                  {regPassword && (
                    <div className="space-y-1">
                      <div className="flex gap-1 h-1.5">
                        {[1, 2, 3, 4].map((lvl) => (
                          <div
                            key={lvl}
                            className={`flex-1 rounded-full ${
                              pwStrength.score >= lvl ? pwStrength.color : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-[11px] text-[#718078]">
                        Password strength: <strong className="text-[#172522]">{pwStrength.label}</strong>
                      </p>
                    </div>
                  )}

                  <label className="flex items-start gap-2 text-xs text-[#718078] cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="mt-0.5 rounded border-[#E8EEEA] accent-[#103F35]"
                    />
                    <span>
                      I agree to the{' '}
                      <Link to="/terms" className="text-[#103F35] font-semibold underline">
                        Terms & Conditions
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy-policy" className="text-[#103F35] font-semibold underline">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-[#103F35] hover:bg-[#0B302A] text-white text-sm font-semibold transition shadow-sm disabled:opacity-60"
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </button>
                </form>

                <p className="text-center text-xs text-[#718078] mt-5">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setErrorMsg('');
                    }}
                    className="font-bold text-[#103F35] hover:text-[#D6A642]"
                  >
                    Sign In
                  </button>
                </p>
              </>
            )}

            {mode === 'forgot' && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#718078] hover:text-[#103F35] mb-4"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Return to Sign In
                </button>
                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172522]">
                  Reset Password
                </h1>
                <p className="text-sm text-[#718078] mt-1">
                  Enter your email address and we will send you a password reset link.
                </p>

                {errorMsg && (
                  <div className="mt-4 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                    {errorMsg}
                  </div>
                )}

                {forgotSent ? (
                  <div className="mt-6 p-5 rounded-2xl bg-[#F7F6F0] border border-[#E8EEEA] space-y-2">
                    <p className="text-sm font-bold text-[#103F35]">Reset Link Sent</p>
                    <p className="text-xs text-[#718078]">
                      Please check <strong>{forgotEmail}</strong> for instructions to reset
                      your DAWRAN account password.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleForgotPassword} className="mt-6 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#172522] mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={forgotEmail}
                          onChange={(e) => setForgotEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E8EEEA] bg-[#F7F6F0]/60 text-sm focus:outline-none focus:border-[#103F35]"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#103F35] hover:bg-[#0B302A] text-white text-sm font-semibold transition"
                    >
                      Send Reset Link
                    </button>
                  </form>
                )}
              </>
            )}
          </div>

          {/* Footer Links */}
          <div className="pt-6 mt-8 border-t border-[#E8EEEA] flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#718078]">
            <Link to="/privacy-policy" className="hover:text-[#103F35]">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-[#103F35]">
              Terms & Conditions
            </Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-[#103F35]">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
