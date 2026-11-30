import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import AiOrb from '../components/voice/AiOrb';
import { useVoice } from '../context/VoiceContext';
import { useAuth } from '../context/AuthContext';
import { mockSchemes } from '../data/mockSchemes';
import SchemeCard from '../components/schemes/SchemeCard';
import heroImg from '../../assests/hero.jpeg';
import {
  Mic,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  FileText,
  CheckCircle2,
  Users,
  Compass,
  MessageSquare,
  Search,
  Globe,
  Award
} from 'lucide-react';

export default function LandingPage() {
  const { assistantState, startListening, stopListening, handleUserMessage, language, setLanguage } = useVoice();
  const { isAuthenticated, loginAsDemo } = useAuth();
  const [inputText, setInputText] = useState("");
  const navigate = useNavigate();

  const handleOrbClick = () => {
    if (assistantState === 'listening') {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      handleUserMessage(inputText);
      setInputText("");
      navigate('/assistant');
    }
  };

  const samplePrompts = [
    "Am I eligible for PM-KISAN ₹6,000 grant?",
    "How do I get ₹5 Lakh free health cover under Ayushman Bharat?",
    "What government scholarship schemes exist for my daughter?",
    "Find rural housing assistance schemes in Uttar Pradesh."
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{background:'#E6D8CC'}}>
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden mesh-bg">
        {/* Warm colourful blob decorations */}
        <div aria-hidden="true" className="animate-blob-drift absolute top-[12%] left-[8%] w-72 h-72 rounded-full pointer-events-none" style={{background:'rgba(232,116,42,0.18)',filter:'blur(60px)'}}></div>
        <div aria-hidden="true" className="animate-blob-drift absolute top-[8%] right-[10%] w-60 h-60 rounded-full pointer-events-none" style={{background:'rgba(127,196,214,0.20)',filter:'blur(55px)',animationDelay:'2s'}}></div>
        <div aria-hidden="true" className="animate-blob-drift absolute bottom-[10%] left-[40%] w-80 h-80 rounded-full pointer-events-none" style={{background:'rgba(245,184,46,0.14)',filter:'blur(70px)',animationDelay:'4s'}}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* Top Badge — cream pill with dark-brown outline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm mb-6 animate-fade-in" style={{background:'#F4EBE1',color:'#E8742A',border:'2px solid #2B1A12',boxShadow:'3px 3px 0 #2B1A12'}}>
              <Sparkles className="w-3.5 h-3.5 animate-pulse" style={{color:'#E8742A'}} />
              <span>Voice-First AI for Indian Citizen Welfare</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.15]" style={{color:'#2B1A12',fontFamily:"'Baloo 2', system-ui"}}>
              Government Benefits, <br className="hidden sm:inline" />
              <span className="gradient-text">Made Simple.</span>
            </h1>

            {/* Supporting Description */}
            <p className="mt-6 text-base sm:text-lg leading-relaxed font-normal max-w-2xl mx-auto" style={{color:'rgba(43,26,18,0.72)'}}>
              Empowering Indian citizens to discover government schemes, understand multi-condition eligibility, manage documents, and receive tailored assistance through natural, spoken conversations.
            </p>

            {/* Hero Illustration — decorative, pointer-events:none */}
            <div className="mt-8 mx-auto max-w-2xl w-full">
              <img
                src={heroImg}
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                width={800}
                height={450}
                className="hero-illustration w-full object-cover"
                style={{
                  aspectRatio: '16/9',
                  maxWidth: '100%',
                  height: 'auto',
                  transform: 'rotate(0deg)',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  zIndex: 0,
                }}
              />
            </div>

            {/* Central Interactive Voice Assistant Preview */}
            <div className="mt-10 sm:mt-12 p-6 sm:p-8 max-w-xl mx-auto relative overflow-hidden group" style={{background:'#F4EBE1',border:'2.5px solid #2B1A12',boxShadow:'6px 6px 0 #2B1A12',borderRadius:'28px'}}>
              {/* Subtle top indicator */}
              <div className="flex items-center justify-between text-xs mb-4 px-2" style={{color:'rgba(43,26,18,0.6)'}}>
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{background:'#E8742A'}}></span>
                  Interactive Voice Demo
                </span>
                <span className="font-bold cursor-pointer hover:underline" style={{color:'#E8742A'}} onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}>
                  {language === 'en' ? 'English (Click for हिन्दी)' : 'हिन्दी (Click for EN)'}
                </span>
              </div>

              {/* Central Glowing AI Orb */}
              <div className="py-2">
                <AiOrb
                  state={assistantState}
                  size="hero"
                  onClick={handleOrbClick}
                  showWaveform={true}
                />
              </div>

              {/* Spoken Query Suggestions */}
              <div className="mt-6 pt-5" style={{borderTop:'2px solid rgba(43,26,18,0.12)'}}>
                <p className="text-xs font-bold mb-2.5" style={{color:'rgba(43,26,18,0.5)'}}>
                  Try asking BENEFO (Tap to speak or click a prompt):
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {samplePrompts.slice(0, 2).map((prompt, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        handleUserMessage(prompt);
                        navigate('/assistant');
                      }}
                      className="prompt-chip text-xs rounded-xl px-3 py-1.5 text-left font-medium"
                      style={{color:'#2B1A12'}}
                    >
                      "{prompt}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Input Fallback */}
              <form onSubmit={handleFormSubmit} className="mt-5 flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Prefer typing? Ask any welfare scheme question..."
                    className="w-full pl-4 pr-10 py-2.5 text-xs sm:text-sm placeholder-opacity-50 rounded-xl transition-all"
                    style={{background:'#E6D8CC',color:'#2B1A12',border:'2px solid #2B1A12',outline:'none'}}
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 text-white text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center gap-1.5 btn-sticker"
                  style={{background:'linear-gradient(135deg,#E8742A,#E8524A)',border:'2px solid #2B1A12'}}
                >
                  <span>Ask</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* Quick Demo Action CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/schemes"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all btn-sticker"
                style={{background:'linear-gradient(135deg,#E8742A,#E8524A)',border:'2.5px solid #2B1A12'}}
              >
                <Compass className="w-4 h-4" />
                <span>Explore 500+ Schemes</span>
              </Link>

              <button
                onClick={() => {
                  loginAsDemo();
                  navigate('/dashboard');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all btn-sticker"
                style={{background:'#F4EBE1',color:'#2B1A12',border:'2.5px solid #2B1A12'}}
              >
                <span>Demo as Ramesh Patel (Farmer, UP)</span>
                <ArrowRight className="w-4 h-4" style={{color:'#E8742A'}} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Discovery Workflow Preview */}
      <section id="how-it-works" className="py-20 border-y" style={{background:'#F4EBE1',borderColor:'rgba(43,26,18,0.15)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border-2" style={{color:'#E8742A',background:'rgba(232,116,42,0.1)',borderColor:'#2B1A12',boxShadow:'2px 2px 0 #2B1A12'}}>
              Step-by-Step Enablement
            </span>
            <h2 className="text-3xl font-extrabold mt-3" style={{color:'#2B1A12',fontFamily:"'Baloo 2',system-ui"}}>
              How BENEFO Bridges the Welfare Gap
            </h2>
            <p className="text-sm mt-2" style={{color:'rgba(43,26,18,0.65)'}}>
              From spoken word to confirmed benefit delivery in four effortless steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Speak in Your Dialect", desc: "No complicated gazette terms or English forms. Just speak naturally in Hindi or English about your family, farm, or health need.", icon: Mic, badge: "Voice-First", color: '#E8742A' },
              { step: "02", title: "Semantic Scheme Match", desc: "Our AI matches your personal profile with hundreds of central and state government welfare initiatives in milliseconds.", icon: Search, badge: "Vector AI", color: '#7FC4D6' },
              { step: "03", title: "Smart Document Check", desc: "Upload or scan your Aadhaar, land record, or income certificate. Our Document Intelligence validates compliance automatically.", icon: FileText, badge: "Vision OCR", color: '#F5B82E' },
              { step: "04", title: "Transparent Eligibility", desc: "Receive clear, explainable eligibility results showing exactly what benefits you get, criteria fulfilled, and direct official links.", icon: CheckCircle2, badge: "Rule Engine", color: '#7CC4A0' }
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="relative p-6 rounded-2xl transition-all duration-300 group" style={{background:'#F4EBE1',border:'2px solid #2B1A12',boxShadow:'4px 4px 0 #2B1A12'}}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black font-mono" style={{color:'rgba(43,26,18,0.35)'}}>
                      {card.step}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border" style={{background:'rgba(43,26,18,0.08)',color:'#2B1A12',borderColor:'rgba(43,26,18,0.3)'}}>
                      {card.badge}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 text-white border-2" style={{background:card.color,borderColor:'#2B1A12'}}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold" style={{color:'#2B1A12'}}>
                    {card.title}
                  </h3>
                  <p className="text-xs mt-2 leading-relaxed" style={{color:'rgba(43,26,18,0.65)'}}>
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Schemes Showcase */}
      <section className="py-20" style={{background:'#E6D8CC'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border-2" style={{color:'#E8742A',background:'rgba(232,116,42,0.1)',borderColor:'#2B1A12',boxShadow:'2px 2px 0 #2B1A12'}}>
                Public Schemes Catalog
              </span>
              <h2 className="text-3xl font-extrabold mt-3" style={{color:'#2B1A12',fontFamily:"'Baloo 2',system-ui"}}>
                Featured Flagship Welfare Programs
              </h2>
              <p className="text-sm mt-1" style={{color:'rgba(43,26,18,0.65)'}}>
                Verified central and state government schemes available for immediate eligibility evaluation.
              </p>
            </div>

            <Link
              to="/schemes"
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl transition-all btn-sticker"
              style={{background:'#F4EBE1',color:'#2B1A12',border:'2px solid #2B1A12'}}
            >
              <span>View All 500+ Schemes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockSchemes.slice(0, 3).map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        </div>
      </section>

      {/* Core Features Deep Dive */}
      <section id="about" className="py-20 border-t" style={{background:'#F4EBE1',borderColor:'rgba(43,26,18,0.15)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold" style={{color:'#2B1A12',fontFamily:"'Baloo 2',system-ui"}}>
              Why Indian Citizens Need BENEFO
            </h2>
            <p className="text-sm mt-2" style={{color:'rgba(43,26,18,0.65)'}}>
              Overcoming linguistic, technological, and bureaucratic barriers through empathetic AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: Mic, title: "Voice-First Multilingual Interaction", desc: "Millions of rural citizens are comfortable with spoken Hindi and regional dialects rather than typing on bureaucratic portals. BENEFO listens, speaks, and explains scheme rules in simple, everyday language.", color:'#E8742A' },
              { icon: ShieldCheck, title: "Explainable Eligibility Engine", desc: "Instead of black-box rejections, BENEFO compares citizen attributes with official gazette rules. It clearly specifies why you qualify, what documents you need, or what criterion is missing.", color:'#7FC4D6' },
              { icon: FileText, title: "Document Intelligence Vault", desc: "Helps citizens verify their Aadhaar, land records, and income proofs before visiting an official office, preventing multiple round-trips and application rejections due to expired certificates.", color:'#F5B82E' },
              { icon: Sparkles, title: "Automated Scheme Ingestion", desc: "Government policies update frequently with new budgetary allocations and relaxed criteria. BENEFO automatically scans and structures new guidelines so citizens never miss out on active deadlines.", color:'#7CC4A0' },
            ].map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div key={i} className="p-8 rounded-3xl flex gap-5" style={{background:'#F4EBE1',border:'2.5px solid #2B1A12',boxShadow:'5px 5px 0 #2B1A12'}}>
                  <div className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0 border-2" style={{background:feat.color,borderColor:'#2B1A12'}}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold" style={{color:'#2B1A12'}}>{feat.title}</h3>
                    <p className="text-xs sm:text-sm mt-2 leading-relaxed" style={{color:'rgba(43,26,18,0.68)'}}>{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 text-center relative overflow-hidden" style={{background:'linear-gradient(135deg,#E8742A 0%,#E8524A 50%,#E86FA0 100%)'}}>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white" style={{fontFamily:"'Baloo 2',system-ui"}}>
            Ready to Discover Benefits You Are Entitled To?
          </h2>
          <p className="mt-4 text-sm sm:text-base max-w-xl mx-auto" style={{color:'rgba(255,255,255,0.85)'}}>
            Try a voice conversation with BENEFO or explore our verified schemes catalog in seconds.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/assistant"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition-all btn-sticker"
              style={{background:'#F4EBE1',color:'#2B1A12',border:'2.5px solid #2B1A12'}}
            >
              <Mic className="w-4 h-4" style={{color:'#E8742A'}} />
              <span>Launch Voice Assistant</span>
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-all border-2 border-white/60"
              style={{background:'rgba(255,255,255,0.15)',color:'#fff'}}
            >
              <span>Create Free Citizen Account</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
