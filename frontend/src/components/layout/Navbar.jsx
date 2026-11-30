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
    <header className="sticky top-0 z-40 w-full border-b transition-all" style={{background:'rgba(244,235,225,0.95)',backdropFilter:'blur(16px)',borderBottom:'2.5px solid #2B1A12'}}>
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
                className={`text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'underline underline-offset-4'
                    : 'hover:underline hover:underline-offset-4'
                }`}
                style={{color: isActive ? '#E8742A' : '#2B1A12'}}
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
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-all"
            style={{background:'#F4EBE1',color:'#E8742A',border:'2px solid #2B1A12',boxShadow:'2px 2px 0 #2B1A12'}}
            title="Toggle Language"
          >
            <Globe className="w-3.5 h-3.5" style={{color:'#E8742A'}} />
            <span>{language === 'en' ? 'English' : 'हिन्दी'}</span>
          </button>

          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl transition-all duration-200"
              style={{background:'linear-gradient(135deg,#E8742A,#E8524A)',color:'#fff',border:'2.5px solid #2B1A12',boxShadow:'3px 3px 0 #2B1A12'}}
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold transition-colors"
                style={{color:'#E8742A'}}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold rounded-xl transition-all duration-200"
                style={{background:'linear-gradient(135deg,#E8742A,#E8524A)',color:'#fff',border:'2.5px solid #2B1A12',boxShadow:'3px 3px 0 #2B1A12'}}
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
            className="px-2.5 py-1 text-xs font-bold rounded-lg"
            style={{background:'#F4EBE1',color:'#E8742A',border:'2px solid #2B1A12'}}
          >
            {language === 'en' ? 'EN' : 'हि'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg"
            style={{color:'#2B1A12'}}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b px-4 pt-3 pb-6 space-y-3" style={{background:'rgba(244,235,225,0.98)',borderBottom:'2.5px solid #2B1A12'}}>
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-semibold"
              style={{color:'#2B1A12'}}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t flex flex-col gap-2" style={{borderColor:'rgba(43,26,18,0.2)'}}>
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 px-4 rounded-xl text-sm font-bold"
                style={{background:'#E8742A',color:'#fff',border:'2.5px solid #2B1A12',boxShadow:'3px 3px 0 #2B1A12'}}
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 px-4 rounded-xl text-sm font-semibold"
                  style={{background:'#F4EBE1',color:'#E8742A',border:'2px solid #2B1A12'}}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-4 rounded-xl text-sm font-bold"
                  style={{background:'linear-gradient(135deg,#E8742A,#E8524A)',color:'#fff',border:'2.5px solid #2B1A12',boxShadow:'3px 3px 0 #2B1A12'}}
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
