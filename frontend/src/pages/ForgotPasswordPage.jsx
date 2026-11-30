import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/common/Logo';
import { Phone, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (mobile.trim()) {
      setOtpSent(true);
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp.length === 6) {
      setSuccess(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#E6D8CC] flex flex-col justify-center py-12 sm:px-6 lg:px-8 mesh-bg">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <div className="flex justify-center">
          <Logo size="lg" showTagline={true} />
        </div>
        <h2 className="mt-6 text-2xl font-extrabold font-display text-[#2B1A12]">
          Reset Password
        </h2>
        <p className="mt-2 text-xs text-[#2B1A12]/75 font-semibold">
          Enter your registered mobile number to receive an OTP verification code
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0 relative z-10">
        <div className="bg-[#F4EBE1] py-8 px-6 rounded-3xl sm:px-10 border-[2.5px] border-[#2B1A12] shadow-[6px_6px_0_#2B1A12]">
          {success ? (
            <div className="text-center py-4 space-y-3">
              <div className="w-12 h-12 bg-[#7CC4A0] text-[#2B1A12] border-2 border-[#2B1A12] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-base font-extrabold font-display text-[#2B1A12]">Password Reset Link Sent</h3>
              <p className="text-xs text-[#2B1A12]/80 leading-relaxed font-medium">
                A temporary recovery link and SMS instruction has been sent to your registered number.
              </p>
              <Link
                to="/login"
                className="btn-sticker inline-block mt-4 py-2.5 px-6 rounded-xl text-xs font-extrabold text-[#2B1A12] bg-[#F5B82E]"
              >
                Return to Login
              </Link>
            </div>
          ) : !otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2B1A12] mb-1">
                  Registered Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#2B1A12]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="sticker-input w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-sticker w-full py-3 px-4 rounded-xl text-sm font-extrabold text-[#2B1A12] bg-[#F5B82E] hover:bg-[#E8742A] flex items-center justify-center gap-2"
              >
                <span>Send Verification OTP</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="p-3 bg-[#7FC4D6]/30 rounded-xl border-2 border-[#2B1A12] text-xs font-semibold text-[#2B1A12]">
                OTP sent to {mobile || '+91 98765 43210'}. (Enter demo OTP: <span className="font-bold">123456</span>)
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B1A12] mb-1">
                  Enter 6-digit OTP
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="sticker-input w-full px-4 py-2.5 text-center text-lg font-mono tracking-widest"
                />
              </div>

              <button
                type="submit"
                className="btn-sticker w-full py-3 px-4 rounded-xl text-sm font-extrabold text-[#2B1A12] bg-[#F5B82E] hover:bg-[#E8742A]"
              >
                Verify & Reset
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <Link to="/login" className="text-xs font-bold text-[#B84E10] hover:text-[#E8742A] underline">
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
