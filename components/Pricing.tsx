import React, { useState } from 'react';
import { Check, ArrowRight, Zap, Lock, Loader2 } from 'lucide-react';

const Pricing: React.FC = () => {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handlePlanSelection = (planName: string) => {
    setLoadingPlan(planName);
    setTimeout(() => setLoadingPlan(null), 1000); // Visual feedback only
  };

  const plans = [
    {
      name: "Standard",
      price: "0",
      status: "Open Access",
      description: "Foundation building for the serious contender.",
      features: ["1 Diagnostic Full Test", "150+ Question Bank", "Community Access"],
      buttonText: "Start Training",
      isPopular: false,
      isLocked: false
    },
    {
      name: "Elite Pro",
      price: "Coming Soon",
      status: "94 Slots Left",
      description: "Advanced AI-driven tools for high-score seekers.",
      features: ["15 Full Practice Tests", "IELTS Writing AI Analysis", "7,000+ Question Bank", "Priority Support"],
      buttonText: "Reserve My Slot",
      isPopular: true,
      isLocked: true
    },
    {
      name: "Admissions Elite",
      price: "TBA",
      status: "Invite Only",
      description: "Direct mentorship for Ivy League & Global Top 10.",
      features: ["Unlimited Mock Tests", "1-on-1 Essay Feedback", "Admissions Strategy Call"],
      buttonText: "Apply for Access",
      isPopular: false,
      isLocked: true
    }
  ];

  return (
    <section className="py-32 bg-[#EFE6DE] transition-colors min-h-screen flex items-center">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-[#9A0002] font-black tracking-[0.3em] uppercase text-[10px] mb-4">The Prepify Ecosystem</h2>
          <p className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 dark:text-white mb-6">
            Stop Guessing. <br/> Start Dominating.
          </p>
          <p className="text-slate-500 max-w-xl mx-auto font-medium text-lg leading-relaxed">
            Premium test-prep architecture designed for the Central Asian academic hustle.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`group relative p-10 rounded-[40px] border transition-all duration-500 flex flex-col hover:-translate-y-4 ${
                plan.isPopular 
                  ? 'bg-white border-[#9A0002] shadow-[0_32px_64px_-16px_rgba(154,0,2,0.2)] z-10 scale-105' 
                  : 'bg-white/50 border-slate-200 backdrop-blur-md'
              }`}
            >
              <div className="flex-grow">
                <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-[#9A0002] text-white rounded-full mb-8 inline-block shadow-lg shadow-[#9A0002]/20">
                  {plan.status}
                </span>
                
                <h3 className="text-3xl font-black mb-2 text-slate-900 dark:text-white">{plan.name}</h3>
                
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                      {plan.isLocked ? plan.price : `$${plan.price}`}
                  </span>
                  {!plan.isLocked && <span className="text-slate-400 font-bold ml-1 text-lg">/mo</span>}
                </div>
                
                <p className="text-slate-500 dark:text-slate-400 font-medium mb-10 leading-relaxed">
                  {plan.description}
                </p>

                <div className="space-y-5 mb-12">
                  {plan.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className={`p-1 rounded-full ${plan.isPopular ? 'bg-[#9A0002]/10 text-[#9A0002]' : 'bg-slate-100 text-slate-400'}`}>
                        <Check size={14} strokeWidth={4} />
                      </div>
                      <span className="font-bold text-sm text-slate-700 dark:text-slate-300">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => handlePlanSelection(plan.name)}
                className={`w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                  plan.isPopular 
                    ? 'bg-[#9A0002] text-white shadow-xl shadow-[#9A0002]/20 hover:bg-[#7A0002]' 
                    : 'bg-slate-900 text-white hover:bg-black'
                }`}
              >
                {loadingPlan === plan.name ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    {plan.isLocked && <Lock size={16} />}
                    {plan.buttonText}
                    {!plan.isLocked && <ArrowRight size={18} />}
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;