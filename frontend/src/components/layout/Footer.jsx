import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../common/Logo';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import footerIllus from '../../../assests/india-theme..jpeg';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#F4EBE1] border-t-[2.5px] border-[#2B1A12] pt-16 pb-12 mt-auto">
      {/* Decorative cropped editorial strip at bottom edge */}
      <img
        src={footerIllus}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="illustration-bg opacity-15 object-bottom"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[1] bg-gradient-to-b from-[#F4EBE1]/95 via-[#F4EBE1]/90 to-[#F4EBE1]/80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b-2 border-[#2B1A12]/15">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Logo size="md" showTagline={true} />
            <p className="text-xs text-[#2B1A12]/80 leading-relaxed font-medium">
              BENEFO is a modern, voice-first AI platform built to empower Indian citizens in discovering, checking eligibility, and accessing government welfare benefits with dignity and ease.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-[#2B1A12] bg-[#7CC4A0]/40 px-3 py-1.5 rounded-full w-fit border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2B1A12]" />
              <span>Official Policy Compliant</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-extrabold text-[#2B1A12] uppercase tracking-wider mb-4 font-display">Core Platform</h4>
            <ul className="space-y-2.5 text-xs font-semibold text-[#2B1A12]/80">
              <li><Link to="/assistant" className="hover:text-[#E8742A] hover:underline transition-colors">Voice Assistant</Link></li>
              <li><Link to="/schemes" className="hover:text-[#E8742A] hover:underline transition-colors">Explore All Schemes</Link></li>
              <li><Link to="/profile" className="hover:text-[#E8742A] hover:underline transition-colors">Citizen Profile & Eligibility</Link></li>
              <li><Link to="/documents" className="hover:text-[#E8742A] hover:underline transition-colors">Document Intelligence Vault</Link></li>
            </ul>
          </div>

          {/* Key Welfare Categories */}
          <div>
            <h4 className="text-xs font-extrabold text-[#2B1A12] uppercase tracking-wider mb-4 font-display">Scheme Sectors</h4>
            <ul className="space-y-2.5 text-xs font-semibold text-[#2B1A12]/80">
              <li><Link to="/schemes?category=Agriculture" className="hover:text-[#E8742A] hover:underline transition-colors">Agriculture & Farmers (PM-KISAN)</Link></li>
              <li><Link to="/schemes?category=Healthcare" className="hover:text-[#E8742A] hover:underline transition-colors">Health & Ayushman Bharat</Link></li>
              <li><Link to="/schemes?category=Housing" className="hover:text-[#E8742A] hover:underline transition-colors">Housing & PMAY-Gramin</Link></li>
              <li><Link to="/schemes?category=Women%20%26%20Child" className="hover:text-[#E8742A] hover:underline transition-colors">Women & Child Welfare (SSY)</Link></li>
            </ul>
          </div>

          {/* Official Resources & Disclaimer */}
          <div>
            <h4 className="text-xs font-extrabold text-[#2B1A12] uppercase tracking-wider mb-4 font-display">Official Sources</h4>
            <ul className="space-y-2.5 text-xs font-semibold text-[#2B1A12]/80">
              <li>
                <a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#E8742A] hover:underline transition-colors">
                  <span>National Portal of India</span>
                  <ExternalLink className="w-3 h-3 text-[#2B1A12]/60" />
                </a>
              </li>
              <li>
                <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#E8742A] hover:underline transition-colors">
                  <span>PM-KISAN Portal</span>
                  <ExternalLink className="w-3 h-3 text-[#2B1A12]/60" />
                </a>
              </li>
              <li>
                <a href="https://pmjay.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#E8742A] hover:underline transition-colors">
                  <span>Ayushman Bharat PM-JAY</span>
                  <ExternalLink className="w-3 h-3 text-[#2B1A12]/60" />
                </a>
              </li>
              <li>
                <a href="https://bhashini.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#E8742A] hover:underline transition-colors">
                  <span>Digital India Bhashini</span>
                  <ExternalLink className="w-3 h-3 text-[#2B1A12]/60" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#2B1A12]/70 font-medium gap-4">
          <p>
            © {new Date().getFullYear()} BENEFO Platform. Built for Digital India Hackathon.
          </p>
          <p className="text-center sm:text-right">
            Disclaimers: Scheme details are synchronized from public government publications. All benefit disbursements occur directly on official government portals.
          </p>
        </div>
      </div>
    </footer>
  );
}
