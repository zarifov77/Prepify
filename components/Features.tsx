import React from 'react';
import { Globe, Cpu, BarChart4, CheckCircle2, ArrowRight } from 'lucide-react';

const Features: React.FC = () => {
  const sections = [
    {
      title: "Diagnostic Engine",
      icon: Globe,
      subtitle: "Hybrid Simulation for Modern Exams",
      description: "Our adaptive algorithm replicates the official multi-stage routing used in the Digital SAT and the computer-delivered IELTS environment. Gain an edge with the most precise testing engine built for Asia's competitive landscape.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80",
      points: ["99.8% Scoring Accuracy", "Adaptive Difficulty Sync", "Timed Pressure Modes"],
      color: "cherry"
    },
    {
      title: "AI Feedback",
      icon: Cpu,
      subtitle: "Personalized Coaching on Every Attempt",
      description: "Receive granular, AI-driven feedback on your IELTS Writing. We analyze lexical resource, grammatical range, and coherence to provide score projections that help you target top-tier universities.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80",
      points: ["Instant Essay Grading", "Coherence & Cohesion Check", "Contextual Vocabulary Suggestions"],
      color: "espresso",
      isReversed: true
    },
    {
      title: "Progress Tracking",
      icon: BarChart4,
      subtitle: "Visualizing Your Path to Success",
      description: "Monitor your growth with our intuitive dashboard. Track score improvements, time management skills, and topic mastery to ensure you peak exactly on test day.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80",
      points: ["Topic-wise Performance Breakdown", "Time Management Analytics", "Projected Score Trends"],
      color: "rose"
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20 reveal">
          <h2 className="text-sm font-black text-[#9A0002] uppercase tracking-[0.4em] mb-6">Why Choose Prepify</h2>
          <p className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            The Ultimate Ecosystem for <br /> High Achievers.
          </p>
        </div>

        <div className="space-y-32">
          {sections.map((section, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col lg:flex-row items-center gap-16 ${section.isReversed ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 reveal w-full">
                <div className="relative group">
                  <div className={`absolute inset-0 blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700 rounded-full ${
                    section.color === 'cherry' ? 'bg-[#9A0002]' : 
                    section.color === 'espresso' ? 'bg-[#1A0B0B]' : 'bg-[#C27E7E]'
                  }`}></div>
                  <img 
                    src={section.image} 
                    alt={section.title} 
                    className="relative rounded-[40px] shadow-2xl w-full object-cover h-[400px] md:h-[500px] transform group-hover:scale-[1.02] transition-transform duration-700"
                  />
                  
                  <div className="absolute -bottom-8 -right-8 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-xl animate-in fade-in slide-in-from-bottom-8 duration-1000 hidden md:block border border-slate-100 dark:border-slate-700">
                     <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                        section.color === 'cherry' ? 'bg-[#9A0002]/10 text-[#9A0002]' : 
                        section.color === 'espresso' ? 'bg-[#1A0B0B]/10 text-[#1A0B0B]' : 
                        'bg-[#C27E7E]/10 text-[#C27E7E]'
                     }`}>
                        <section.icon size={24} />
                     </div>
                     <p className="font-bold text-slate-900 dark:text-white text-lg">Elite Performance</p>
                     <p className="text-slate-500 dark:text-slate-400 text-xs">Verified Metrics</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-8 reveal w-full">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner ${
                    section.color === 'cherry' ? 'bg-[#9A0002]/10 text-[#9A0002]' : 
                    section.color === 'espresso' ? 'bg-[#1A0B0B]/10 text-[#1A0B0B]' : 
                    'bg-[#C27E7E]/10 text-[#C27E7E]'
                }`}>
                  <section.icon size={32} />
                </div>
                
                <div>
                  <h3 className={`text-xl font-bold mb-2 ${
                      section.color === 'cherry' ? 'text-[#9A0002]' : 
                      section.color === 'espresso' ? 'text-[#1A0B0B]' : 
                      'text-[#C27E7E]'
                  }`}>{section.title}</h3>
                  <h4 className="text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">{section.subtitle}</h4>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium">
                  {section.description}
                </p>

                <ul className="space-y-4">
                  {section.points.map((point, i) => (
                    <li key={i} className="flex items-center gap-4 group">
                      <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                          section.color === 'cherry' ? 'bg-[#9A0002]/10 text-[#9A0002]' : 
                          section.color === 'espresso' ? 'bg-[#1A0B0B]/10 text-[#1A0B0B]' : 
                          'bg-[#C27E7E]/10 text-[#C27E7E]'
                      }`}>
                        <CheckCircle2 size={14} strokeWidth={3} />
                      </div>
                      <span className="text-slate-700 dark:text-slate-300 font-bold group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{point}</span>
                    </li>
                  ))}
                </ul>

                <button className={`mt-4 group flex items-center gap-2 font-black uppercase tracking-widest text-xs hover:gap-4 transition-all ${
                    section.color === 'cherry' ? 'text-[#9A0002]' : 
                    section.color === 'espresso' ? 'text-[#1A0B0B]' : 
                    'text-[#C27E7E]'
                }`}>
                  Learn more about {section.title}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;