
import React, { useState, useEffect } from 'react';
import { 
  FileText, Users, Trophy, MessageSquare, ChevronDown, 
  Sparkles, ChevronRight, Headphones, BookOpen, PenTool, ArrowLeft
} from 'lucide-react';

interface Paper {
  id: string;
  title: string;
  type: string;
  isFree: boolean;
  attempts: number;
  lastScore: string | number;
  status: 'New' | 'In Progress' | 'Completed';
}

interface PracticePapersProps {
  category: string;
  onStartTest: (id: string) => void;
}

const PracticePapers: React.FC<PracticePapersProps> = ({ category, onStartTest }) => {
  const [activeFilter, setActiveFilter] = useState('All Papers');
  const [isVisible, setIsVisible] = useState(false);
  const [ieltsModule, setIeltsModule] = useState<string | null>(null);

  useEffect(() => {
    setIeltsModule(null);
    setIsVisible(false);
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, [category]);

  const filters = [
    { label: 'All Papers', count: 12 },
    { label: 'New Tests', count: 4 },
    { label: 'Free Tests', count: 3 },
    { label: 'In Progress', count: 1 },
    { label: 'Completed', count: 4 },
  ];

  const papers: Paper[] = [
    { id: '101', title: 'Paper #101', type: 'Practice Test', isFree: true, attempts: 2450, lastScore: 1520, status: 'Completed' },
    { id: '102', title: 'Paper #102', type: 'Diagnostic', isFree: true, attempts: 1820, lastScore: '—', status: 'New' },
    { id: '103', title: 'Paper #103', type: 'Practice Test', isFree: false, attempts: 940, lastScore: 1480, status: 'In Progress' },
    { id: '104', title: 'Paper #104', type: 'Advanced Drills', isFree: false, attempts: 3200, lastScore: '—', status: 'New' },
    { id: '105', title: 'Paper #105', type: 'Practice Test', isFree: true, attempts: 1100, lastScore: 1580, status: 'Completed' },
    { id: '106', title: 'Paper #106', type: 'Practice Test', isFree: false, attempts: 450, lastScore: '—', status: 'New' },
  ];

  const moduleColors = {
    bg: 'bg-[#9A0002]/10',
    text: 'text-[#9A0002]'
  };

  // IELTS Module Selection View
  if (category === 'IELTS' && !ieltsModule) {
    const modules = [
      {
        id: 'Listening',
        title: 'Listening',
        desc: '30 minutes • 4 Recordings',
        icon: Headphones,
      },
      {
        id: 'Reading',
        title: 'Reading',
        desc: '60 minutes • 3 Long Texts',
        icon: BookOpen,
      },
      {
        id: 'Writing',
        title: 'Writing',
        desc: '60 minutes • 2 Tasks',
        icon: PenTool,
      },
      {
        id: 'Speaking',
        title: 'Speaking',
        desc: '15 minutes • 3 Parts',
        icon: MessageSquare,
      }
    ];

    return (
      <div className="animate-in fade-in duration-700">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4 animate-entrance" style={{ animationFillMode: 'both' }}>
            <div className="px-3 py-1 bg-[#9A0002]/10 text-[#9A0002] rounded-lg font-black text-[10px] uppercase tracking-widest border border-[#9A0002]/20">
              IELTS Academic
            </div>
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight animate-entrance" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            Select a Module
          </h1>
          <p className="text-slate-500 font-medium text-lg max-w-2xl animate-entrance" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
            Focus your practice on specific skills. Choose a module to access specialized practice papers and AI diagnostics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {isVisible && modules.map((mod, idx) => (
            <button
              key={mod.id}
              onClick={() => setIeltsModule(mod.id)}
              style={{ animationDelay: `${(idx + 3) * 100}ms`, animationFillMode: 'both' }}
              className="group text-left bg-white/70 backdrop-blur-xl rounded-[40px] p-8 border border-[#9A0002]/10 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:bg-white transition-all duration-500 animate-entrance flex flex-col justify-between h-80"
            >
              <div>
                <div className={`w-16 h-16 ${moduleColors.bg} ${moduleColors.text} rounded-2xl flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                  <mod.icon size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">{mod.title}</h3>
                <p className="text-slate-500 font-medium">{mod.desc}</p>
              </div>
              <div className="w-full py-4 rounded-2xl bg-slate-50 group-hover:bg-[#9A0002] group-hover:text-white font-bold flex items-center justify-center gap-2 transition-all">
                Start Practice <ChevronRight size={18} />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4 animate-entrance" style={{ animationFillMode: 'both' }}>
           {ieltsModule && (
             <button 
               onClick={() => setIeltsModule(null)}
               className="mr-2 p-1 rounded-full hover:bg-slate-100 transition-colors"
             >
               <ArrowLeft size={20} className="text-slate-400" />
             </button>
           )}
           <div className="px-3 py-1 bg-[#9A0002]/10 text-[#9A0002] rounded-lg font-black text-[10px] uppercase tracking-widest border border-[#9A0002]/20">
            {category} {ieltsModule ? `• ${ieltsModule}` : 'Exclusive'}
          </div>
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight animate-entrance" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
          {ieltsModule ? `${ieltsModule} Papers` : 'Your Practice Papers'}
        </h1>
        <p className="text-slate-500 font-medium text-lg max-w-3xl animate-entrance" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
          High-fidelity simulations of the official {category} platform, optimized for elite performance in Asia.
        </p>
      </div>

      {/* Filters & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 animate-entrance" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter.label}
              onClick={() => setActiveFilter(filter.label)}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                activeFilter === filter.label
                  ? 'bg-[#9A0002] text-white shadow-xl shadow-[#9A0002]/20 -translate-y-1'
                  : 'bg-white/70 backdrop-blur-sm text-slate-500 hover:bg-white hover:text-[#9A0002] border border-white shadow-sm'
              }`}
            >
              {filter.label}
              <span className={`text-[10px] px-2 py-0.5 rounded-md ${
                activeFilter === filter.label ? 'bg-white/20' : 'bg-slate-100 text-slate-400'
              }`}>
                {filter.count}
              </span>
            </button>
          ))}
        </div>
        
        <button className="flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-white px-6 py-3 rounded-2xl text-sm font-bold text-slate-700 hover:text-[#9A0002] hover:shadow-lg transition-all active:scale-95 shadow-sm">
          Sort: Newest First
          <ChevronDown size={16} />
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
        {isVisible && papers.map((paper, index) => (
          <div
            key={paper.id}
            style={{ 
              animationDelay: `${(index + 4) * 80}ms`,
              animationFillMode: 'both'
            }}
            className="group bg-white/70 backdrop-blur-xl rounded-[40px] p-8 border border-[#9A0002]/10 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:bg-white transition-all duration-500 animate-entrance"
          >
            {/* Card Header */}
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-[#9A0002]/10 rounded-2xl flex items-center justify-center text-[#9A0002] shadow-inner group-hover:scale-110 group-hover:bg-[#9A0002] group-hover:text-white transition-all duration-500">
                  <FileText size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-800 tracking-tight group-hover:text-[#9A0002] transition-colors">{paper.title}</h3>
                  <div className="flex gap-2 mt-1.5">
                    <span className="text-[10px] font-black px-2.5 py-1 bg-slate-900 text-white uppercase rounded-lg tracking-wider">
                      {ieltsModule || paper.type}
                    </span>
                    {paper.isFree && (
                      <span className="text-[10px] font-black px-2.5 py-1 bg-[#9A0002]/10 text-[#9A0002] uppercase rounded-lg border border-[#9A0002]/20 tracking-wider">
                        FREE
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Card Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-5 rounded-[24px] bg-slate-50/50 border border-slate-100/50 group-hover:bg-white transition-colors">
                <div className="flex items-center gap-2 text-slate-400 mb-1.5">
                  <Users size={14} className="group-hover:text-[#9A0002] transition-colors" />
                  <span className="text-[10px] font-black uppercase tracking-[0.15em]">Admitted</span>
                </div>
                <p className="text-xl font-black text-slate-800">{paper.attempts.toLocaleString()}+</p>
              </div>
              <div className="p-5 rounded-[24px] bg-slate-50/50 border border-slate-100/50 group-hover:bg-white transition-colors">
                <div className="flex items-center gap-2 text-slate-400 mb-1.5">
                  <Trophy size={14} className="group-hover:text-[#9A0002] transition-colors" />
                  <span className="text-[10px] font-black uppercase tracking-[0.15em]">Personal Best</span>
                </div>
                <p className={`text-xl font-black ${paper.lastScore === '—' ? 'text-slate-300' : 'text-[#9A0002]'}`}>
                  {paper.lastScore}
                </p>
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex gap-3">
              <button 
                onClick={() => onStartTest(paper.id)}
                className="flex-1 py-5 bg-slate-900 text-white rounded-[24px] text-sm font-black hover:bg-[#7A0002] shadow-xl shadow-slate-100 hover:shadow-[#9A0002]/20 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                {paper.status === 'Completed' ? 'Retake' : paper.status === 'In Progress' ? 'Resume' : 'Start Test'}
                <ChevronRight size={18} />
              </button>
              <button className="px-6 py-5 bg-white/50 backdrop-blur-sm border border-slate-100 text-slate-400 rounded-[24px] hover:border-[#9A0002] hover:text-[#9A0002] hover:bg-white transition-all active:scale-95 group/discuss">
                <MessageSquare size={22} className="group-hover/discuss:scale-110 transition-transform" />
              </button>
            </div>
            
            {/* Ambient subtle glow on hover */}
            <div className="absolute -inset-2 bg-gradient-to-br from-[#9A0002]/0 to-[#7A0002]/0 group-hover:from-[#9A0002]/5 group-hover:to-[#7A0002]/5 blur-2xl rounded-[48px] -z-10 transition-all duration-700 pointer-events-none"></div>
          </div>
        ))}
      </div>
      
      {/* Premium Bottom Feature */}
      <div className="mt-12 bg-slate-900 rounded-[40px] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 animate-entrance relative overflow-hidden border border-transparent" style={{ animationDelay: '500ms', animationFillMode: 'both' }}>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#9A0002]/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-[#ffcccc] font-black text-xs uppercase tracking-widest mb-4">
            <Sparkles size={16} />
            AI Adaptive Diagnostic
          </div>
          <h3 className="text-2xl font-black mb-2">Can't decide where to start?</h3>
          <p className="text-slate-400 font-medium">Our AI analyzes your goal and current level to recommend the perfect paper.</p>
        </div>
        <button className="relative z-10 bg-white text-slate-900 px-10 py-5 rounded-[24px] font-black shadow-2xl hover:bg-[#E6DCCF] transition-all active:scale-95 flex items-center gap-3">
          Launch AI Recommender
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default PracticePapers;
