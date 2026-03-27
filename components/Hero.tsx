import React from 'react';
import { UserData } from '../App';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onStart?: () => void;
  onDashboard?: () => void;
  user: UserData | null;
}

const Hero: React.FC<HeroProps> = ({ onStart, onDashboard, user }) => {
  return (
    <section className="relative min-h-screen flex items-center bg-slate-900">
      {/* Immersive Full-Bleed Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80" 
          alt="Elite Campus Excellence" 
          className="w-full h-full object-cover opacity-90"
          loading="eager"
        />
        {/* Multi-layered Overlays for depth */}
        <div className="absolute inset-0 bg-slate-900/30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/20 to-transparent"></div>
        {/* Seamless transition to content - matches body bg slate-50/slate-950 */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50 dark:to-slate-950"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 pt-20">
        <div className="max-w-2xl">
          {/* Sleek Glassmorphism Card (Liquid Glass Effect) */}
          <div className="bg-white/10 dark:bg-slate-900/40 backdrop-blur-xl border border-white/20 dark:border-white/10 p-10 md:p-14 rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] animate-in fade-in slide-in-from-left-12 duration-1000">

            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-[#9A0002]/20 border border-white/20 rounded-full mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff8c68] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff8c68]"></span>
              </span>
              <span className="text-[9px] font-black text-[#ffcccc] tracking-[0.25em] uppercase">ASIA'S #1 HYBRID PREP HUB</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-8">
              Master the <br />
              <span className="text-[#ff8c68]">Digital SAT</span> <br />
              in ASIA.
            </h1>

            <p className="text-lg md:text-xl text-slate-200 max-w-md leading-relaxed font-medium mb-12 opacity-90">
              PREPIFY is the world's most advanced AI-powered ecosystem designed for high-achievers. Practice with pixel-perfect simulations for <span className="text-white font-bold">SAT & IELTS</span>.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              {user ? (
                <button 
                  onClick={onDashboard}
                  className="group w-full sm:w-auto bg-white text-slate-900 px-10 py-5 rounded-2xl text-base font-bold shadow-xl hover:bg-[#E6DCCF] transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
                >
                  Enter Dashboard
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#9A0002]" />
                </button>
              ) : (
                <button 
                  onClick={onStart}
                  className="group w-full sm:w-auto bg-[#9A0002] text-white px-10 py-5 rounded-2xl text-base font-bold shadow-xl hover:bg-[#7A0002] transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
                >
                  Start Training Free
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sub-footer Positioned Relative to Screen Bottom for Fix */}
      <div className="absolute bottom-10 left-0 right-0 z-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-8 text-slate-600 dark:text-slate-400 animate-in fade-in duration-1000 delay-700">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#9A0002]" />
              <span className="text-xs font-bold tracking-tight">Used by 50,000+ students</span>
            </div>
            <div className="hidden sm:block h-3 w-px bg-slate-300 dark:bg-slate-800"></div>
            <div className="flex gap-6 text-[10px] font-black tracking-[0.2em] uppercase opacity-70">
              <span>SINGAPORE</span>
              <span>HONG KONG</span>
              <span>SEOUL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;