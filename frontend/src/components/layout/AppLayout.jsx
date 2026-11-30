import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import AppNavbar from './AppNavbar';
import { useProfile } from '../../context/ProfileContext';
import { X, CheckCircle } from 'lucide-react';

export default function AppLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { toastMessage } = useProfile();

  return (
    <div className="min-h-screen bg-[#E6D8CC] flex flex-col lg:flex-row">
      {/* Desktop Persistent Sidebar */}
      <Sidebar />

      {/* Mobile Slide-Over Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2B1A12]/45 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileSidebarOpen(false)}
          ></div>
          <div className="relative w-72 max-w-[85%] bg-[#F4EBE1] border-r-[2.5px] border-[#2B1A12] h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            <div className="p-4 flex items-center justify-between border-b-2 border-[#2B1A12]/15">
              <span className="text-sm font-extrabold font-display text-[#2B1A12]">BENEFO Menu</span>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-1.5 rounded-lg text-[#2B1A12] hover:bg-[#E6D8CC] border-2 border-[#2B1A12]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto" onClick={() => setMobileSidebarOpen(false)}>
              <Sidebar mobile={true} />
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <AppNavbar onToggleMobileSidebar={() => setMobileSidebarOpen(true)} />

        {/* Global Toast Alert — positioned cleanly below navbar so it never collides with the bottom-right chatbot launcher */}
        {toastMessage && (
          <div className="fixed top-24 right-4 sm:right-6 z-[60] flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#2B1A12] text-[#F4EBE1] border-2 border-[#F5B82E] text-xs font-bold shadow-[4px_4px_0_#E8742A] animate-in slide-in-from-top-3 duration-200">
            <CheckCircle className="w-4 h-4 text-[#7CC4A0]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Main Routed Page */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
