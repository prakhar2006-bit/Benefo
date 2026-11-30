import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Lock, Mail, Sparkles, AlertCircle } from 'lucide-react';
import authSideIllus from '../../assests/auto.jpeg';

export default function LoginPage() {
  const { login, loginAsDemo, loading, error, clearError, isMockMode } = useAuth();
  const [emailOrPhone, setEmailOrPhone] = useState(
    isMockMode ? 'ramesh.patel.farmer@gmail.com' : ''
  );
  const [password, setPassword] = useState(isMockMode ? 'password123' : '');
  const [localError, setLocalError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    clearError?.();
    const res = await login(emailOrPhone, password);
    if (res?.ok) {
      navigate('/dashboard');
    } else if (res?.error) {
      setLocalError(res.error);
    }
  };

  const handleDemoLogin = () => {
    const res = loginAsDemo();
    if (res?.ok) {
      navigate('/dashboard');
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
            className="illustration-frame w-full h-[540px] object-cover"
          />
        </div>

        <div className="lg:col-span-7 w-full max-w-md mx-auto">
          <div className="text-center">
            <div className="flex justify-center">
              <Logo size="lg" showTagline={true} />
            </div>
            <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold font-display text-[#2B1A12]">
              Sign In to Your Citizen Portal
            </h2>
            <p className="mt-2 text-xs text-[#2B1A12]/75 font-semibold">
              Access your personalized scheme eligibility and voice assistance
            </p>
          </div>

          <div className="mt-6 bg-[#F4EBE1] py-8 px-6 rounded-3xl sm:px-10 border-[2.5px] border-[#2B1A12] shadow-[6px_6px_0_#2B1A12]">
            {isMockMode && (
              <>
                <div className="mb-6 p-4 rounded-2xl bg-[#E6D8CC] border-2 border-[#2B1A12]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Sparkles className="w-4 h-4 text-[#E8742A] animate-pulse" />
                    <span className="text-xs font-extrabold text-[#2B1A12]">
                      Demo Mode Quick Access
                    </span>
                  </div>
                  <p className="text-[11px] text-[#2B1A12]/80 leading-relaxed mb-3 font-medium">
                    Running with demo fixtures (`VITE_USE_MOCK_DATA=true`). Sign in instantly as Ramesh Patel (Farmer, Gorakhpur UP).
                  </p>
                  <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="btn-sticker w-full py-2 px-3 text-xs font-extrabold text-[#2B1A12] bg-[#F5B82E] hover:bg-[#E8742A] rounded-xl flex items-center justify-center gap-1.5"
                  >
                    <span>Continue as Demo Citizen (Ramesh Patel)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-[#2B1A12]/15"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-[#F4EBE1] px-2 text-[#2B1A12]/60 font-bold">
                      Or sign in with credentials
                    </span>
                  </div>
                </div>
              </>
            )}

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
                  Email or Mobile Number
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#2B1A12]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder="citizen@example.com or +91 98765 43210"
                    className="sticker-input w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-[#2B1A12]">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-bold text-[#B84E10] hover:text-[#E8742A] hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#2B1A12]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="sticker-input w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-sticker w-full mt-2 py-3 px-4 rounded-xl text-sm font-extrabold text-[#2B1A12] bg-[#F5B82E] hover:bg-[#E8742A] disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <span>{loading ? 'Signing In...' : 'Sign In to BENEFO'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs font-semibold text-[#2B1A12]/80">
                New to BENEFO?{' '}
                <Link
                  to="/register"
                  className="font-bold text-[#B84E10] hover:text-[#E8742A] underline"
                >
                  Create a Free Citizen Account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
