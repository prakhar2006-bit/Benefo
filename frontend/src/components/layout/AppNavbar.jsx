import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useVoice } from '../../context/VoiceContext';
import { mockNotifications } from '../../data/mockNotifications';
import {
  Mic,
  Bell,
  Globe,
  Search,
  Menu,
  X,
  User,
  ShieldCheck,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export default function AppNavbar({ onToggleMobileSidebar }) {
  const { user } = useAuth();
  const { language, setLanguage, startListening, assistantState } = useVoice();
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const unreadCount = mockNotifications.filter(n => !n.read).length;

  const handleVoiceQuickTrigger = () => {
    navigate('/assistant');
    startListening();
  };

  return (
    <header className="h-16 sm:h-20 bg-[#F4EBE1] border-b-[2.5px] border-[#2B1A12] sticky top-0 z-30 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
      {/* Left: Mobile Menu Button & Search Input */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 rounded-lg text-[#2B1A12] hover:bg-[#E6D8CC] border-2 border-[#2B1A12]"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Scheme Search Bar */}
        <div className="relative hidden sm:block w-72 md:w-96">
          <Search className="w-4 h-4 text-[#2B1A12]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                navigate(`/schemes?search=${encodeURIComponent(e.target.value)}`);
              }
            }}
            placeholder="Search schemes by name or need (e.g. farmer, health)..."
            className="sticker-input w-full pl-10 pr-4 py-2 text-xs md:text-sm placeholder-[#2B1A12]/45 transition-all"
          />
        </div>
      </div>

      {/* Right: Quick Voice Trigger, Notifications, Language, Profile */}
      <div className="flex items-center gap-3">
        {/* Quick Voice Assistant Pill */}
        <button
          onClick={handleVoiceQuickTrigger}
          className="btn-sticker inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-[#F5B82E] hover:bg-[#E8742A] text-[#2B1A12] group"
        >
          <span className="w-2 h-2 rounded-full bg-[#E8524A] border border-[#2B1A12] animate-pulse"></span>
          <Mic className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline">Talk to BENEFO</span>
        </button>

        {/* Language Switch */}
        <button
          onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-[#F4EBE1] hover:bg-[#F5B82E] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] transition-colors"
          title="Switch Language (English / हिन्दी)"
        >
          <Globe className="w-3.5 h-3.5 text-[#2B1A12]" />
          <span>{language === 'en' ? 'English' : 'हिन्दी'}</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-[#2B1A12] hover:bg-[#E6D8CC] border-2 border-[#2B1A12] transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#E8524A] border border-[#2B1A12]"></span>
            )}
          </button>

          {showNotifications && (
            <div className="fixed sm:absolute left-4 right-4 sm:left-auto sm:right-0 top-16 sm:top-auto sm:mt-2 sm:w-96 bg-[#F4EBE1] rounded-2xl shadow-[6px_6px_0_#2B1A12] border-[2.5px] border-[#2B1A12] p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#2B1A12]/15">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-extrabold font-display text-[#2B1A12]">Notifications</h4>
                  {unreadCount > 0 && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#F5B82E] text-[#2B1A12] border border-[#2B1A12]">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <Link
                  to="/notifications"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-[#B84E10] hover:text-[#E8742A] font-bold underline"
                >
                  View all
                </Link>
              </div>

              <div className="divide-y divide-[#2B1A12]/10 max-h-80 overflow-y-auto">
                {mockNotifications.slice(0, 3).map((n) => (
                  <div key={n.id} className="py-2.5 text-left">
                    <p className="text-xs font-bold text-[#2B1A12]">{n.title}</p>
                    <p className="text-[11px] text-[#2B1A12]/75 line-clamp-2 mt-0.5 font-medium">{n.description}</p>
                    <span className="text-[10px] text-[#2B1A12]/55 mt-1 block font-semibold">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Citizen Profile Icon Link */}
        <Link
          to="/profile"
          className="flex items-center gap-2 p-1 rounded-xl hover:bg-[#E6D8CC] transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-[#E8742A] text-[#2B1A12] border-2 border-[#2B1A12] text-xs font-extrabold flex items-center justify-center shadow-[2px_2px_0_#2B1A12]">
            {user?.avatar || 'RP'}
          </div>
        </Link>
      </div>
    </header>
  );
}
