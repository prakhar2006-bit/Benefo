import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';
import { User, Phone, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import authSideIllus from '../../assests/auto.jpeg';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    state: 'Uttar Pradesh',
    preferredLanguage: 'en',
    password: '',
  });
  const [localError, setLocalError] = useState(null);
  const { register, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const indianStates = [
    'All India',
    'Andhra Pradesh',
    'Bihar',
    'Gujarat',
    'Haryana',
    'Karnataka',
    'Madhya Pradesh',
    'Maharashtra',
    'Punjab',
    'Rajasthan',
    'Tamil Nadu',
    'Uttar Pradesh',
    'West Bengal',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    clearError?.();
    if (!formData.email.trim() && !formData.mobileNumber.trim()) {
      setLocalError('Please provide an email address or mobile number.');
      return;
    }
    const res = await register(formData);
    if (res?.ok) {
      navigate('/dashboard');
    } else if (res?.error) {
      setLocalError(res.error);
    }
  };

  const displayError = localError || error;

  return (
    <div className="relative min-h-screen bg-[#E6D8CC] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 overflow-hidden isolate mesh-bg">
      {/* Mobile faded background illustration */}
      <img
        src={authSideIllus}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="lg:hidden illustration-bg opacity-15 object-center"
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none z-[1] bg-[#E6D8CC]/80"
      />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Desktop Split Side Illustration */}
        <div className="hidden lg:block lg:col-span-5">
          <img
            src={authSideIllus}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            width={736}
            height={1051}
            className="illustration-frame w-full h-[600px] object-cover"
          />
        </div>

        <div className="lg:col-span-7 w-full max-w-md mx-auto">
          <div className="text-center">
            <div className="flex justify-center">
              <Logo size="lg" showTagline={true} />
            </div>
            <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold font-display text-[#2B1A12]">
              Create Citizen Account
            </h2>
            <p className="mt-2 text-xs text-[#2B1A12]/75 font-semibold">
              Only basic information required to get started. You can add household details later.
            </p>
          </div>

          <div className="mt-6 bg-[#F4EBE1] py-8 px-6 rounded-3xl sm:px-10 border-[2.5px] border-[#2B1A12] shadow-[6px_6px_0_#2B1A12]">
            {displayError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl bg-[#E8524A]/15 border-2 border-[#2B1A12] text-[#2B1A12] text-xs font-semibold flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-[#E8524A] shrink-0 mt-0.5" />
                <span>{displayError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2B1A12] mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#2B1A12]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Ramesh Chandra Patel"
                    className="sticker-input w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B1A12] mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#2B1A12]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="citizen@example.com"
                    className="sticker-input w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B1A12] mb-1">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#2B1A12]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="sticker-input w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm"
                  />
                </div>
                <p className="text-[11px] text-[#2B1A12]/60 mt-1 font-medium">
                  Provide at least email or mobile number.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2B1A12] mb-1">
                    State *
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="sticker-input w-full px-3 py-2.5 text-xs sm:text-sm"
                  >
                    {indianStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B1A12] mb-1">
                    Preferred Language
                  </label>
                  <select
                    value={formData.preferredLanguage}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredLanguage: e.target.value })
                    }
                    className="sticker-input w-full px-3 py-2.5 text-xs sm:text-sm"
                  >
                    <option value="hi">हिन्दी (Hindi)</option>
                    <option value="en">English</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B1A12] mb-1">
                  Create Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#2B1A12]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Minimum 6 characters"
                    className="sticker-input w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-sticker w-full mt-3 py-3 px-4 rounded-xl text-sm font-extrabold text-[#2B1A12] bg-[#F5B82E] hover:bg-[#E8742A] disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <span>{loading ? 'Registering...' : 'Complete Registration'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs font-semibold text-[#2B1A12]/80">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-bold text-[#B84E10] hover:text-[#E8742A] underline"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
