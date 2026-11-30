import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../common/Logo';
import { useAuth } from '../../context/AuthContext';
import { useVoice } from '../../context/VoiceContext';
import { Globe, Mic, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();
  const { language, setLanguage } = useVoice();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Explore Schemes', path: '/schemes' },
    { label: 'How It Works', path: '/#how-it-works' },
    { label: 'About', path: '/#about' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F4EBE1] border-b-[2.5px] border-[#2B1A12] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Logo size="md" showTagline={false} />

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.label}
                to={link.path}
                className={`text-sm font-semibold font-sans transition-all duration-200 ${
                  isActive
                    ? 'nav-link-active font-bold'
                    : 'text-[#2B1A12] hover:text-[#E8742A] hover:-translate-y-0.5'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {/* Language Switcher */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-[#F4EBE1] hover:bg-[#F5B82E] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] transition-all"
            title="Toggle Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#2B1A12]" />
            <span>{language === 'en' ? 'English' : 'हिन्दी'}</span>
          </button>

          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="btn-sticker inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-[#2B1A12] bg-[#F5B82E] hover:bg-[#E8742A] rounded-xl"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-3 py-2 text-sm font-bold text-[#2B1A12] hover:text-[#E8742A] underline underline-offset-4 decoration-2 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="btn-sticker inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-[#2B1A12] bg-[#F5B82E] hover:bg-[#E8742A] rounded-xl"
              >
                <span>Get Started</span>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="px-2.5 py-1 text-xs font-bold rounded-lg bg-[#F4EBE1] hover:bg-[#F5B82E] text-[#2B1A12] border-2 border-[#2B1A12]"
          >
            {language === 'en' ? 'EN' : 'हि'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#2B1A12] hover:bg-[#E6D8CC] border-2 border-[#2B1A12]"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F4EBE1] border-b-[2.5px] border-[#2B1A12] px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-base font-bold ${
                location.pathname === link.path
                  ? 'bg-[#F5B82E] text-[#2B1A12] border-2 border-[#2B1A12]'
                  : 'text-[#2B1A12] hover:bg-[#E6D8CC]'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t-2 border-[#2B1A12]/15 flex flex-col gap-2">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-sticker w-full text-center py-2.5 px-4 rounded-xl text-sm font-bold text-[#2B1A12] bg-[#F5B82E]"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 px-4 rounded-xl text-sm font-bold text-[#2B1A12] bg-[#E6D8CC] border-2 border-[#2B1A12]"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-sticker w-full text-center py-2.5 px-4 rounded-xl text-sm font-bold text-[#2B1A12] bg-[#F5B82E]"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
