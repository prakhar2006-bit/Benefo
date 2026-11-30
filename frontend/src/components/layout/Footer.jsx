import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../common/Logo';
import { ShieldCheck, ExternalLink, Heart, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-16 pb-12 mt-auto" style={{background:'#F4EBE1',borderTop:'2.5px solid #2B1A12'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b" style={{borderColor:'rgba(43,26,18,0.15)'}}>
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Logo size="md" showTagline={true} />
            <p className="text-xs leading-relaxed" style={{color:'rgba(43,26,18,0.65)'}}>
              BENEFO is a modern, voice-first AI platform built to empower Indian citizens in discovering, checking eligibility, and accessing government welfare benefits with dignity and ease.
            </p>
            <div className="flex items-center gap-2 text-xs px-2.5 py-1 rounded-lg w-fit border-2" style={{color:'#2B6B50',background:'rgba(124,196,160,0.18)',borderColor:'#2B1A12',boxShadow:'2px 2px 0 #2B1A12'}}>
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Official Policy Compliant</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4" style={{color:'#2B1A12'}}>Core Platform</h4>
            <ul className="space-y-2.5 text-xs" style={{color:'rgba(43,26,18,0.7)'}}>
              <li><Link to="/assistant" className="hover:underline transition-colors" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>Voice Assistant</Link></li>
              <li><Link to="/schemes" className="hover:underline transition-colors" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>Explore All Schemes</Link></li>
              <li><Link to="/profile" className="hover:underline transition-colors" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>Citizen Profile & Eligibility</Link></li>
              <li><Link to="/documents" className="hover:underline transition-colors" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>Document Intelligence Vault</Link></li>
            </ul>
          </div>

          {/* Key Welfare Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4" style={{color:'#2B1A12'}}>Scheme Sectors</h4>
            <ul className="space-y-2.5 text-xs" style={{color:'rgba(43,26,18,0.7)'}}>
              <li><Link to="/schemes?category=Agriculture" className="hover:underline" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>Agriculture & Farmers (PM-KISAN)</Link></li>
              <li><Link to="/schemes?category=Healthcare" className="hover:underline" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>Health & Ayushman Bharat</Link></li>
              <li><Link to="/schemes?category=Housing" className="hover:underline" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>Housing & PMAY-Gramin</Link></li>
              <li><Link to="/schemes?category=Women%20%26%20Child" className="hover:underline" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>Women & Child Welfare (SSY)</Link></li>
            </ul>
          </div>

          {/* Official Resources & Disclaimer */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4" style={{color:'#2B1A12'}}>Official Sources</h4>
            <ul className="space-y-2.5 text-xs" style={{color:'rgba(43,26,18,0.7)'}}>
              <li>
                <a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>
                  <span>National Portal of India</span>
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
              </li>
              <li>
                <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>
                  <span>PM-KISAN Portal</span>
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
              </li>
              <li>
                <a href="https://pmjay.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>
                  <span>Ayushman Bharat PM-JAY</span>
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
              </li>
              <li>
                <a href="https://bhashini.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline" style={{color:'inherit'}} onMouseOver={e=>e.target.style.color='#E8742A'} onMouseOut={e=>e.target.style.color='rgba(43,26,18,0.7)'}>
                  <span>Digital India Bhashini</span>
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4" style={{color:'rgba(43,26,18,0.5)'}}>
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
