import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import AiOrb from '../components/voice/AiOrb';
import { useVoice } from '../context/VoiceContext';
import { useAuth } from '../context/AuthContext';
import { mockSchemes } from '../data/mockSchemes';
import SchemeCard from '../components/schemes/SchemeCard';
import heroImg from '../../assests/hero-bg.jpg';
import howItWorksIllus from '../../assests/india-theme..jpeg';
import schemesBgIllus from '../../assests/water.jpeg';
import aboutIllus from '../../assests/city.jpeg';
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
    <div className="min-h-screen flex flex-col bg-[#E6D8CC] text-[#2B1A12]">
      <Navbar />

      {/* Hero Section — Full-bleed Indian editorial illustration background */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden isolate bg-[#E6D8CC]">
        {/* Full-bleed background illustration layer */}
        <img
          src={heroImg}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="illustration-bg animate-hero-drift opacity-45 sm:opacity-50 object-center sm:object-[center_42%]"
        />
        {/* Readability gradient overlay between illustration and content */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(244,235,225,0.88) 0%, rgba(244,235,225,0.58) 48%, rgba(230,216,204,0.92) 100%)',
          }}
        />
        {/* Soft blurred folk-art cloud blobs */}
        <div aria-hidden="true" className="animate-blob-drift absolute top-[10%] left-[6%] w-72 h-72 rounded-full bg-[#E8524A]/20 filter blur-3xl pointer-events-none z-[1]"></div>
        <div aria-hidden="true" className="animate-blob-drift absolute top-[12%] right-[8%] w-64 h-64 rounded-full bg-[#7FC4D6]/25 filter blur-3xl pointer-events-none z-[1]" style={{ animationDelay: '2.5s' }}></div>
        <div aria-hidden="true" className="animate-blob-drift absolute bottom-[8%] left-[38%] w-80 h-80 rounded-full bg-[#F5B82E]/20 filter blur-3xl pointer-events-none z-[1]" style={{ animationDelay: '5s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4EBE1] text-[#2B1A12] border-2 border-[#2B1A12] text-xs font-bold shadow-[3px_3px_0_#2B1A12] mb-6 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-[#E8742A] animate-pulse" />
              <span>Voice-First AI for Indian Citizen Welfare</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display text-[#2B1A12] tracking-tight leading-[1.12] drop-shadow-[0_1px_0_rgba(244,235,225,0.8)]">
              Government Benefits, <br className="hidden sm:inline" />
              <span className="gradient-text">Made Simple.</span>
            </h1>

            {/* Supporting Description */}
            <p className="mt-5 text-base sm:text-lg text-[#2B1A12]/90 leading-relaxed font-semibold max-w-2xl mx-auto">
              Empowering Indian citizens to discover government schemes, understand multi-condition eligibility, manage documents, and receive tailored assistance through natural, spoken conversations.
            </p>

            {/* Central Interactive Voice Assistant Preview */}
            <div className="mt-10 sm:mt-12 p-6 sm:p-8 rounded-[28px] bg-[#F4EBE1] border-[2.5px] border-[#2B1A12] shadow-[6px_6px_0_#2B1A12] max-w-xl mx-auto relative overflow-hidden group">
              {/* Subtle top indicator */}
              <div className="flex items-center justify-between text-xs text-[#2B1A12]/75 mb-4 px-2">
                <span className="flex items-center gap-1.5 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E8742A] border border-[#2B1A12] animate-pulse"></span>
                  Interactive Voice Demo
                </span>
                <span className="text-[#B84E10] hover:text-[#E8742A] hover:underline font-bold cursor-pointer" onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}>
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
              <div className="mt-6 pt-5 border-t-2 border-[#2B1A12]/15">
                <p className="text-xs font-bold text-[#2B1A12]/75 mb-2.5">
                  Try asking BENEFO (Tap to speak or click a prompt):
                </p>
                <div className="flex flex-wrap gap-2.5 justify-center">
                  {samplePrompts.slice(0, 2).map((prompt, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        handleUserMessage(prompt);
                        navigate('/assistant');
                      }}
                      className="prompt-chip text-xs font-semibold rounded-xl px-3.5 py-2 text-left"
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
                    className="sticker-input w-full pl-4 pr-10 py-2.5 text-xs sm:text-sm placeholder-[#2B1A12]/45 transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-sticker px-4 py-2.5 bg-[#F5B82E] hover:bg-[#E8742A] text-[#2B1A12] text-xs sm:text-sm font-bold rounded-xl flex items-center gap-1.5"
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
                className="btn-sticker inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold text-[#2B1A12] bg-[#F5B82E] hover:bg-[#E8742A]"
              >
                <Compass className="w-4 h-4" />
                <span>Explore 500+ Schemes</span>
              </Link>

              <button
                onClick={() => {
                  loginAsDemo();
                  navigate('/dashboard');
                }}
                className="btn-sticker inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#2B1A12] bg-[#F4EBE1] hover:bg-[#FAD0A8]"
              >
                <span>Demo as Ramesh Patel (Farmer, UP)</span>
                <ArrowRight className="w-4 h-4 text-[#E8742A]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Discovery Workflow Preview */}
      <section id="how-it-works" className="relative py-20 overflow-hidden isolate bg-[#F4EBE1] border-y-[2.5px] border-[#2B1A12]">
        <img
          src={howItWorksIllus}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="illustration-bg opacity-15 object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-[1] bg-[#F4EBE1]/85"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#2B1A12] bg-[#F5B82E] px-3.5 py-1 rounded-full border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12]">
              Step-by-Step Enablement
            </span>
            <h2 className="text-3xl font-extrabold font-display text-[#2B1A12] mt-4">
              How BENEFO Bridges the Welfare Gap
            </h2>
            <p className="text-sm text-[#2B1A12]/80 font-medium mt-2">
              From spoken word to confirmed benefit delivery in four effortless steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Speak in Your Dialect",
                desc: "No complicated gazette terms or English forms. Just speak naturally in Hindi or English about your family, farm, or health need.",
                icon: Mic,
                badge: "Voice-First",
                color: "bg-[#E8742A] text-[#2B1A12]"
              },
              {
                step: "02",
                title: "Semantic Scheme Match",
                desc: "Our AI matches your personal profile with hundreds of central and state government welfare initiatives in milliseconds.",
                icon: Search,
                badge: "Vector AI",
                color: "bg-[#7FC4D6] text-[#2B1A12]"
              },
              {
                step: "03",
                title: "Smart Document Check",
                desc: "Upload or scan your Aadhaar, land record, or income certificate. Our Document Intelligence validates compliance automatically.",
                icon: FileText,
                badge: "Vision OCR",
                color: "bg-[#F5B82E] text-[#2B1A12]"
              },
              {
                step: "04",
                title: "Transparent Eligibility",
                desc: "Receive clear, explainable eligibility results showing exactly what benefits you get, criteria fulfilled, and direct official links.",
                icon: CheckCircle2,
                badge: "Rule Engine",
                color: "bg-[#7CC4A0] text-[#2B1A12]"
              }
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="relative p-6 rounded-2xl bg-[#F4EBE1] border-[2.5px] border-[#2B1A12] shadow-[4px_4px_0_#2B1A12] hover:-translate-y-1 transition-all duration-200 group">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black text-[#B84E10] font-mono">
                      {card.step}
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#E6D8CC] text-[#2B1A12] border border-[#2B1A12]">
                      {card.badge}
                    </span>
                  </div>
                  <div className={`w-11 h-11 rounded-xl ${card.color} border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] flex items-center justify-center mb-3 transition-transform group-hover:scale-105`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold font-display text-[#2B1A12]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#2B1A12]/80 mt-2 leading-relaxed font-medium">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Schemes Showcase */}
      <section className="relative py-20 overflow-hidden isolate bg-[#E6D8CC]">
        <img
          src={schemesBgIllus}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="illustration-bg opacity-15 object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-[1] bg-[#E6D8CC]/85"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#2B1A12] bg-[#7FC4D6] px-3.5 py-1 rounded-full border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12]">
                Public Schemes Catalog
              </span>
              <h2 className="text-3xl font-extrabold font-display text-[#2B1A12] mt-4">
                Featured Flagship Welfare Programs
              </h2>
              <p className="text-sm text-[#2B1A12]/80 font-medium mt-1">
                Verified central and state government schemes available for immediate eligibility evaluation.
              </p>
            </div>

            <Link
              to="/schemes"
              className="btn-sticker inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2B1A12] bg-[#F4EBE1] hover:bg-[#F5B82E] px-4 py-2.5 rounded-xl"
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
      <section id="about" className="py-20 bg-[#F4EBE1] border-t-[2.5px] border-[#2B1A12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-6 text-center lg:text-left">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#2B1A12] bg-[#E86FA0]/40 px-3.5 py-1 rounded-full border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12]">
                Built for Bharat
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#2B1A12] mt-4">
                Why Indian Citizens Need BENEFO
              </h2>
              <p className="text-sm sm:text-base text-[#2B1A12]/80 font-medium mt-3 leading-relaxed">
                Overcoming linguistic, technological, and bureaucratic barriers through empathetic AI designed for every household across India.
              </p>
            </div>
            <div className="lg:col-span-6">
              <img
                src={aboutIllus}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                width={1000}
                height={652}
                className="illustration-frame w-full h-56 sm:h-64 object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-[#E6D8CC] border-[2.5px] border-[#2B1A12] shadow-[5px_5px_0_#2B1A12] flex gap-5">
              <div className="w-12 h-12 rounded-2xl bg-[#E8742A] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] flex items-center justify-center shrink-0">
                <Mic className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold font-display text-[#2B1A12]">Voice-First Multilingual Interaction</h3>
                <p className="text-xs sm:text-sm text-[#2B1A12]/80 mt-2 leading-relaxed font-medium">
                  Millions of rural citizens are comfortable with spoken Hindi and regional dialects rather than typing on bureaucratic portals. BENEFO listens, speaks, and explains scheme rules in simple, everyday language.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-[#E6D8CC] border-[2.5px] border-[#2B1A12] shadow-[5px_5px_0_#2B1A12] flex gap-5">
              <div className="w-12 h-12 rounded-2xl bg-[#7FC4D6] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold font-display text-[#2B1A12]">Explainable Eligibility Engine</h3>
                <p className="text-xs sm:text-sm text-[#2B1A12]/80 mt-2 leading-relaxed font-medium">
                  Instead of black-box rejections, BENEFO compares citizen attributes with official gazette rules. It clearly specifies why you qualify, what documents you need, or what criterion is missing.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-[#E6D8CC] border-[2.5px] border-[#2B1A12] shadow-[5px_5px_0_#2B1A12] flex gap-5">
              <div className="w-12 h-12 rounded-2xl bg-[#F5B82E] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold font-display text-[#2B1A12]">Document Intelligence Vault</h3>
                <p className="text-xs sm:text-sm text-[#2B1A12]/80 mt-2 leading-relaxed font-medium">
                  Helps citizens verify their Aadhaar, land records, and income proofs before visiting an official office, preventing multiple round-trips and application rejections due to expired certificates.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-[#E6D8CC] border-[2.5px] border-[#2B1A12] shadow-[5px_5px_0_#2B1A12] flex gap-5">
              <div className="w-12 h-12 rounded-2xl bg-[#7CC4A0] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold font-display text-[#2B1A12]">Automated Scheme Ingestion</h3>
                <p className="text-xs sm:text-sm text-[#2B1A12]/80 mt-2 leading-relaxed font-medium">
                  Government policies update frequently with new budgetary allocations and relaxed criteria. BENEFO automatically scans and structures new guidelines so citizens never miss out on active deadlines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 bg-gradient-to-r from-[#E8742A] via-[#E8524A] to-[#F5B82E] text-[#2B1A12] text-center relative overflow-hidden border-t-[2.5px] border-[#2B1A12]">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#2B1A12]">
            Ready to Discover Benefits You Are Entitled To?
          </h2>
          <p className="mt-4 text-[#2B1A12]/85 font-semibold text-sm sm:text-base max-w-xl mx-auto">
            Try a voice conversation with BENEFO or explore our verified schemes catalog in seconds.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/assistant"
              className="btn-sticker inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-extrabold bg-[#F4EBE1] text-[#2B1A12] hover:bg-[#F5B82E]"
            >
              <Mic className="w-4 h-4 text-[#E8524A]" />
              <span>Launch Voice Assistant</span>
            </Link>
            <Link
              to="/register"
              className="btn-sticker inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-[#F4EBE1] bg-[#2B1A12] hover:bg-[#5C2206]"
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
