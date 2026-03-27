import React from 'react';
import { Target, Users, Globe, Award } from 'lucide-react';


interface AboutProps {
  onLearnDiagnostic: () => void;
  onLearnProgress: () => void;
  onLearnFeedback: () => void;
}

const About: React.FC<AboutProps> = ({ onLearnDiagnostic, onLearnProgress, onLearnFeedback }) => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto bg-[#EFE6DE]">
      {/* Hero Section */}
      <div className="text-center mb-20 animate-entrance">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
          Built for the <br />1% in Central Asia.
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          We aren't just a test-prep platform. We are the engine behind the next generation of Ivy League leaders from Uzbekistan and beyond.
        </p>
      </div>

      {/* The Mission Grid */}

      <div className="grid md:grid-cols-2 gap-8 mb-32">

        <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 backdrop-blur-xl">

          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20">

            <Target className="text-white" size={24} />

          </div>

          <h3 className="text-2xl font-bold mb-4">The Mission</h3>

          <p className="text-slate-500 dark:text-slate-400 leading-relaxed">

            Founded in Uzbekistan, PREPIFY was born out of a simple frustration: elite SAT and IELTS resources were gatekept. We’re breaking those walls down with AI-driven simulations that mirror the real Digital SAT environment.

          </p>

        </div>



        <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border borderA-slate-200 dark:border-slate-800 backdrop-blur-xl">

          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/20">

            <Users className="text-white" size={24} />

          </div>

          <h3 className="text-2xl font-bold mb-4">Admitix Community <h3 className="text-2x1 font-bold mb-4 text-[#9A0002]">(Coming soon...)</h3></h3>

          <p className="text-slate-500 dark:text-slate-400 leading-relaxed">

            Beyond the scores, we are building <strong>Admitix</strong>—a startup community for Central Asian students targeting the Top 100 universities. It’s about networking, strategy, and winning together.

          </p>

        </div>

      </div>

      {/* Grid Container for Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Card 1: Diagnostic */}
        <div className="bg-white p-10 rounded-[40px] shadow-sm flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-[#6366F1] rounded-xl flex items-center justify-center mb-8">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-black mb-4 text-[#1A0808]">Diagnostic Engine</h3>
          <p className="text-[#1A0808] opacity-60 font-medium mb-10 leading-relaxed">
            Founded in Uzbekistan, PREPIFY was born out of a simple frustration: elite SAT resources were gatekept.
          </p>
        </div>

        {/* Card 2: AI Feedback */}
        <div className="bg-white p-10 rounded-[40px] shadow-sm flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-[#10B981] rounded-xl flex items-center justify-center mb-8">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-black mb-4 text-[#1A0808]">AI Study Planner</h3>
          <p className="text-[#1A0808] opacity-60 font-medium mb-10 leading-relaxed">
            Beyond the scores, we are building a startup community for students targeting the Top 100 universities.
          </p>
        </div>

        {/* Card 3: Progress Tracking */}
        <div className="bg-white p-10 rounded-[40px] shadow-sm flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-[#F59E0B] rounded-xl flex items-center justify-center mb-8">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <h3 className="text-2xl font-black mb-4 text-[#1A0808]">Progress Tracking</h3>
          <p className="text-[#1A0808] opacity-60 font-medium mb-10 leading-relaxed">
            Visualizing your path to success. Monitor your growth with our intuitive dashboard and track score trends.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;