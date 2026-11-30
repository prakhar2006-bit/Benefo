import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import Logo from '../common/Logo';
import { useAuth } from '../../context/AuthContext';
import { useProfile } from '../../context/ProfileContext';
import {
  LayoutDashboard,
  Mic,
  Compass,
  UserCheck,
  FolderLock,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export default function Sidebar({ mobile = false }) {
  const { user, logout } = useAuth();
  const { completionScore } = useProfile();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Citizen Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Voice Assistant', path: '/assistant', icon: Mic, highlight: true },
    { label: 'Explore Schemes', path: '/schemes', icon: Compass },
    { label: 'Citizen Profile', path: '/profile', icon: UserCheck },
    { label: 'Document Vault', path: '/documents', icon: FolderLock },
    { label: 'Notifications', path: '/notifications', icon: Bell },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside
      className={
        mobile
          ? 'w-full bg-[#F4EBE1] flex flex-col justify-between min-h-full select-none'
          : 'w-64 bg-[#F4EBE1] border-r-[2.5px] border-[#2B1A12] flex-col justify-between shrink-0 h-screen sticky top-0 hidden lg:flex select-none'
      }
    >
      {/* Top Branding */}
      <div>
        <div className="h-20 px-6 flex items-center border-b-2 border-[#2B1A12]/15">
          <Logo size="md" showTagline={true} />
        </div>

        {/* Navigation List */}
        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#F5B82E] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[3px_3px_0_#2B1A12]'
                      : item.highlight
                      ? 'text-[#B84E10] hover:bg-[#FAD0A8]/50 border-2 border-transparent'
                      : 'text-[#2B1A12]/80 hover:bg-[#E6D8CC] hover:text-[#2B1A12] border-2 border-transparent'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#2B1A12]' : item.highlight ? 'text-[#E8742A]' : 'text-[#2B1A12]/60'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.highlight && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E8524A] border border-[#2B1A12] animate-pulse"></span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile Completion & User Session Card */}
      <div className="p-4 border-t-2 border-[#2B1A12]/15 space-y-3">
        {/* Profile Completion Indicator */}
        <Link
          to="/profile"
          className="block p-3 rounded-xl bg-[#E6D8CC] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] hover:bg-[#FAD0A8]/60 transition-all group"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-extrabold text-[#2B1A12]">Profile Readiness</span>
            <span className="text-xs font-extrabold text-[#B84E10]">{completionScore}%</span>
          </div>
          <div className="w-full bg-[#F4EBE1] border border-[#2B1A12] rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#E8742A] to-[#F5B82E] h-full rounded-full transition-all duration-500"
              style={{ width: `${completionScore}%` }}
            ></div>
          </div>
          <p className="text-[11px] text-[#2B1A12]/80 font-semibold mt-1.5 flex items-center justify-between">
            <span>Unlock all scheme checks</span>
            <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </Link>

        {/* User Card */}
        <div className="flex items-center justify-between p-2 rounded-xl bg-[#E6D8CC] border-2 border-[#2B1A12]">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-[#E8742A] text-[#2B1A12] border-2 border-[#2B1A12] text-xs font-extrabold flex items-center justify-center shrink-0">
              {user?.avatar || 'RP'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-[#2B1A12] truncate">{user?.fullName || 'Citizen User'}</p>
              <p className="text-[10px] text-[#2B1A12]/70 truncate font-medium">{user?.state || 'India'}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Log Out"
            className="p-1.5 rounded-lg text-[#2B1A12]/70 hover:text-[#E8524A] hover:bg-[#F4EBE1] transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
