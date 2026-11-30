import React from 'react';
import { Mic, Volume2, Sparkles, AlertCircle } from 'lucide-react';

export default function AiOrb({
  state = 'idle', // 'idle' | 'listening' | 'processing' | 'speaking' | 'error'
  size = 'md',    // 'sm' | 'md' | 'lg' | 'hero'
  onClick,
  showWaveform = true,
  transcript = ""
}) {
  const dimensions = {
    sm: 'w-24 h-24',
    md: 'w-36 h-36',
    lg: 'w-48 h-48',
    hero: 'w-56 h-56 md:w-64 md:h-64'
  };

  const getStatusLabel = () => {
    switch (state) {
      case 'listening': return 'Listening to your voice...';
      case 'processing': return 'Understanding intent & checking schemes...';
      case 'speaking': return 'Speaking response...';
      case 'error': return 'Could not capture audio. Try again.';
      default: return 'Tap to speak with BENEFO';
    }
  };

  const getStatusBadge = () => {
    switch (state) {
      case 'listening':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#E8524A] text-[#F4EBE1] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12] animate-pulse"><span className="w-2 h-2 rounded-full bg-[#F5B82E]"></span> Live Listening</span>;
      case 'processing':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#F5B82E] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12]"><Sparkles className="w-3.5 h-3.5 animate-spin" /> Processing AI</span>;
      case 'speaking':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#7FC4D6] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12]"><Volume2 className="w-3.5 h-3.5 animate-pulse" /> Speaking</span>;
      case 'error':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FAD0A8] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12]"><AlertCircle className="w-3.5 h-3.5" /> Mic Alert</span>;
      default:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#7CC4A0] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[2px_2px_0_#2B1A12]"><span className="w-2 h-2 rounded-full bg-[#2B1A12]"></span> Voice Assistant Ready</span>;
    }
  };

  const waveColors = ['bg-[#E8742A]', 'bg-[#F5B82E]', 'bg-[#7FC4D6]', 'bg-[#E8524A]'];

  return (
    <div className="flex flex-col items-center justify-center select-none">
      {/* Orb Container */}
      <div className="relative flex items-center justify-center p-6">
        {/* Pulsing Concentric Outer Rings (Active during listening) */}
        {state === 'listening' && (
          <>
            <div className="absolute inset-0 rounded-full border-2 border-[#E8524A]/60 animate-ping opacity-50"></div>
            <div className="absolute -inset-4 rounded-full border-2 border-[#E8742A]/50 animate-pulse"></div>
            <div className="absolute -inset-8 rounded-full border border-[#F5B82E]/40"></div>
          </>
        )}

        {/* Ambient Glow Aura */}
        <div className={`absolute rounded-full filter blur-2xl transition-all duration-700 ${
          state === 'listening'
            ? 'w-64 h-64 bg-[#E8524A]/35 scale-110'
            : state === 'processing'
            ? 'w-60 h-60 bg-[#F5B82E]/35 animate-spin'
            : state === 'speaking'
            ? 'w-64 h-64 bg-[#7FC4D6]/35 scale-105'
            : 'w-48 h-48 bg-[#E8742A]/25 group-hover:bg-[#E8742A]/35'
        }`}></div>

        {/* Core Sphere */}
        <button
          type="button"
          onClick={onClick}
          aria-label={getStatusLabel()}
          className={`relative ${dimensions[size]} rounded-full transition-transform duration-500 active:scale-95 cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#E8742A]/50 flex items-center justify-center group`}
        >
          {/* Multi-layered Coral Ring + Thick Dark-Brown Outline + Terracotta-to-Saffron Sphere */}
          <div className="absolute inset-0 rounded-full overflow-hidden shadow-[5px_5px_0_#2B1A12] p-1.5 bg-[#E8524A] border-[3px] border-[#2B1A12]">
            <div
              className="w-full h-full rounded-full border-2 border-[#2B1A12] relative flex items-center justify-center overflow-hidden"
              style={{
                background: 'radial-gradient(circle at 32% 28%, #F5B82E 0%, #E8742A 55%, #C94A22 100%)',
              }}
            >
              {/* Dynamic Inner Fluid Gradients */}
              <div className={`absolute w-32 h-32 rounded-full bg-gradient-to-tr from-[#F5B82E]/60 to-[#E8524A]/40 filter blur-lg transition-transform duration-1000 ${
                state === 'listening' ? 'scale-125 animate-pulse' : 'scale-100'
              }`}></div>

              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/25 via-transparent to-transparent"></div>

              {/* State-Specific Central Visual */}
              <div className="relative z-10 flex flex-col items-center justify-center text-[#F4EBE1] drop-shadow-[0_2px_2px_rgba(43,26,18,0.65)]">
                {state === 'listening' ? (
                  <Mic className="w-10 h-10 md:w-12 md:h-12 text-[#F4EBE1] animate-bounce" />
                ) : state === 'processing' ? (
                  <Sparkles className="w-10 h-10 md:w-12 md:h-12 text-[#F4EBE1] animate-spin" />
                ) : state === 'speaking' ? (
                  <Volume2 className="w-10 h-10 md:w-12 md:h-12 text-[#F4EBE1] animate-pulse" />
                ) : (
                  <Mic className="w-9 h-9 md:w-11 md:h-11 text-[#F4EBE1] group-hover:scale-110 transition-all duration-300" />
                )}
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Waveform Equalizer Display — alternating terracotta, saffron, teal, coral */}
      {showWaveform && (
        <div className="flex items-center gap-1.5 h-9 mt-2">
          {[40, 75, 100, 60, 90, 45, 80, 50, 70, 30].map((height, i) => (
            <span
              key={i}
              style={{
                height: state === 'listening' || state === 'speaking'
                  ? `${Math.max(8, height * (0.4 + (i % 3) * 0.25))}px`
                  : '7px',
                transition: 'height 0.15s ease'
              }}
              className={`w-1.5 rounded-full border border-[#2B1A12]/40 ${
                state === 'processing'
                  ? `${waveColors[i % 4]} animate-pulse`
                  : waveColors[i % 4]
              }`}
            ></span>
          ))}
        </div>
      )}

      {/* Status Badge & Transcript */}
      <div className="mt-3 flex flex-col items-center text-center max-w-sm px-4">
        {getStatusBadge()}

        {transcript && (
          <p className="mt-2 text-sm font-semibold text-[#2B1A12] bg-[#F5B82E]/25 border-2 border-[#2B1A12] rounded-xl px-3.5 py-1.5 shadow-[2px_2px_0_#2B1A12]">
            "{transcript}"
          </p>
        )}
      </div>
    </div>
  );
}
