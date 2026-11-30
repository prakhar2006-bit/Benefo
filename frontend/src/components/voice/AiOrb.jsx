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
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-coral/10 text-coral border-2 border-ink animate-pulse" style={{borderColor:'#2B1A12',background:'rgba(232,82,74,0.12)',color:'#E8524A',boxShadow:'2px 2px 0 #2B1A12'}}><span className="w-2 h-2 rounded-full bg-coral" style={{background:'#E8524A'}}></span> Live Listening</span>;
      case 'processing':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border-2 border-ink" style={{borderColor:'#2B1A12',background:'rgba(245,184,46,0.15)',color:'#B84E10',boxShadow:'2px 2px 0 #2B1A12'}}><Sparkles className="w-3.5 h-3.5 animate-spin" /> Processing AI</span>;
      case 'speaking':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border-2 border-ink" style={{borderColor:'#2B1A12',background:'rgba(127,196,214,0.2)',color:'#2B6475',boxShadow:'2px 2px 0 #2B1A12'}}><Volume2 className="w-3.5 h-3.5 animate-pulse" /> Speaking</span>;
      case 'error':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border-2 border-ink" style={{borderColor:'#2B1A12',background:'rgba(245,184,46,0.18)',color:'#8C5A00',boxShadow:'2px 2px 0 #2B1A12'}}><AlertCircle className="w-3.5 h-3.5" /> Mic Alert</span>;
      default:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border-2 border-ink" style={{borderColor:'#2B1A12',background:'rgba(124,196,160,0.2)',color:'#2B6B50',boxShadow:'2px 2px 0 #2B1A12'}}><span className="w-2 h-2 rounded-full" style={{background:'#7CC4A0'}}></span> Voice Assistant Ready</span>;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center select-none">
      {/* Orb Container */}
      <div className="relative flex items-center justify-center p-6">
        {/* Pulsing Concentric Outer Rings (Active during listening) */}
        {state === 'listening' && (
          <>
            <div className="absolute inset-0 rounded-full border border-coral/60 animate-ping opacity-40" style={{borderColor:'rgba(232,82,74,0.6)'}}></div>
            <div className="absolute -inset-4 rounded-full border-2 border-terra/40 animate-pulse" style={{borderColor:'rgba(232,116,42,0.4)'}}></div>
            <div className="absolute -inset-8 rounded-full border border-saffron/20" style={{borderColor:'rgba(245,184,46,0.25)'}}></div>
          </>
        )}

        {/* Ambient Glow Aura */}
        <div className={`absolute rounded-full filter blur-2xl transition-all duration-700 ${
          state === 'listening'
            ? 'w-64 h-64 scale-110'
            : state === 'processing'
            ? 'w-60 h-60 animate-spin'
            : state === 'speaking'
            ? 'w-64 h-64 scale-105'
            : 'w-48 h-48'
        }`} style={{background: state === 'listening' ? 'rgba(232,82,74,0.30)' : state === 'processing' ? 'rgba(245,184,46,0.30)' : state === 'speaking' ? 'rgba(127,196,214,0.28)' : 'rgba(232,116,42,0.18)'}}></div>

        {/* Core Sphere */}
        <button
          type="button"
          onClick={onClick}
          aria-label={getStatusLabel()}
          className={`relative ${dimensions[size]} rounded-full transition-transform duration-500 active:scale-95 cursor-pointer focus:outline-none flex items-center justify-center group`}
          style={{focusRing: 'none'}}
        >
          {/* Multi-layered Glass Sphere Interior — terracotta → saffron radial gradient */}
          <div className="absolute inset-0 rounded-full overflow-hidden p-1" style={{background:'linear-gradient(135deg,#E8742A,#F5B82E,#E8524A)', border:'3px solid #2B1A12', boxShadow:'0 0 0 3px #2B1A12'}}>
            <div className="w-full h-full rounded-full relative flex items-center justify-center overflow-hidden" style={{background:'radial-gradient(circle at 35% 30%, #F5B82E 0%, #E8742A 45%, #C94020 100%)'}}>

              {/* Dynamic Inner Fluid Gradients */}
              <div className={`absolute w-32 h-32 rounded-full filter blur-lg transition-transform duration-1000 ${
                state === 'listening' ? 'scale-125 animate-pulse' : 'scale-100'
              }`} style={{background:'radial-gradient(circle, rgba(245,184,46,0.5), rgba(232,82,74,0.35))'}}></div>

              <div className="absolute inset-0" style={{background:'radial-gradient(ellipse at top, rgba(255,255,255,0.22) 0%, transparent 55%)'}}></div>

              {/* State-Specific Central Visual */}
              <div className="relative z-10 flex flex-col items-center justify-center text-white">
                {state === 'listening' ? (
                  <Mic className="w-10 h-10 md:w-12 md:h-12 text-white animate-bounce" />
                ) : state === 'processing' ? (
                  <Sparkles className="w-10 h-10 md:w-12 md:h-12 text-yellow-100 animate-spin" />
                ) : state === 'speaking' ? (
                  <Volume2 className="w-10 h-10 md:w-12 md:h-12 text-orange-100 animate-pulse" />
                ) : (
                  <Mic className="w-9 h-9 md:w-11 md:h-11 text-white/90 group-hover:scale-110 group-hover:text-white transition-all duration-300" />
                )}
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Waveform Equalizer Display */}
      {showWaveform && (
        <div className="flex items-center gap-1.5 h-9 mt-2">
          {[40, 75, 100, 60, 90, 45, 80, 50, 70, 30].map((height, i) => {
            // Alternate: terracotta, saffron, teal, coral
            const colors = ['#E8742A','#F5B82E','#7FC4D6','#E8524A'];
            const col = colors[i % 4];
            return (
              <span
                key={i}
                style={{
                  height: state === 'listening' || state === 'speaking'
                    ? `${Math.max(8, height * (0.4 + (i % 3) * 0.25))}px`
                    : '6px',
                  transition: 'height 0.15s ease',
                  background: state === 'idle' || state === 'error' ? 'rgba(43,26,18,0.18)' : col,
                }}
                className="w-1 rounded-full"
              ></span>
            );
          })}
        </div>
      )}

      {/* Status Badge & Transcript */}
      <div className="mt-3 flex flex-col items-center text-center max-w-sm px-4">
        {getStatusBadge()}
        
        {transcript && (
          <p className="mt-2 text-sm font-medium rounded-xl px-3.5 py-1.5" style={{color:'#5C2206',background:'rgba(245,184,46,0.18)',border:'2px solid #2B1A12',boxShadow:'2px 2px 0 #2B1A12'}}>
            "{transcript}"
          </p>
        )}
      </div>
    </div>
  );
}
