
import React, { useMemo } from 'react';
import { UserData, ScoreHistoryEntry } from '../App';
import { 
  Clock, CheckCircle2, TrendingUp, Trophy, 
  Target, BarChart, Zap, Brain, 
  ChevronRight, ArrowUpRight, Percent
} from 'lucide-react';

interface StatsViewProps {
  user: UserData;
}

const StatsView: React.FC<StatsViewProps> = ({ user }) => {
  const hours = Math.floor(user.studyTimeSeconds / 3600);
  const minutes = Math.floor((user.studyTimeSeconds % 3600) / 60);
  
  const accuracyRate = user.questionsSolved > 0 
    ? Math.round((user.totalCorrect / user.questionsSolved) * 100) 
    : 0;

  // Use real history if available, else fallback to a simulated progression for visual appeal
  const scoreHistory = useMemo(() => {
    if (user.scoreHistory && user.scoreHistory.length > 2) {
      return user.scoreHistory.map(h => h.score);
    }
    // Fallback simulated data for brand-new users to show them what they'll see
    const base = user.lastSatScore || 1050;
    return [base - 140, base - 90, base - 40, base - 10, base];
  }, [user.lastSatScore, user.scoreHistory]);

  const maxScore = 1600;
  const minScore = 400;

  // SVG Chart Dimensions
  const width = 800;
  const height = 240;
  const paddingX = 40;
  const paddingY = 40;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;
  
  const points = scoreHistory.map((score, index) => {
    const x = (index / (scoreHistory.length - 1)) * chartWidth + paddingX;
    const y = height - ((score - minScore) / (maxScore - minScore)) * chartHeight - paddingY;
    return `${x},${y}`;
  }).join(' ');

  const subjectSkills = [
    { name: 'Reading & Writing', level: Math.min(100, (accuracyRate + 5)), color: 'indigo' },
    { name: 'Algebra', level: Math.min(100, accuracyRate), color: 'violet' },
    { name: 'Advanced Math', level: Math.max(0, accuracyRate - 10), color: 'emerald' },
    { name: 'Problem Solving', level: Math.min(100, accuracyRate + 2), color: 'sky' }
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
       {/* Top Metrics Cards */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard 
            icon={<Clock size={20} />} 
            label="Total Training" 
            value={`${hours}h ${minutes}m`} 
            sub="Focus time logged"
            color="indigo"
          />
          <MetricCard 
            icon={<CheckCircle2 size={20} />} 
            label="Questions Solved" 
            value={user.questionsSolved.toLocaleString()} 
            sub="Active drills"
            color="emerald"
          />
          <MetricCard 
            icon={<Percent size={20} />} 
            label="Avg. Accuracy" 
            value={`${accuracyRate}%`} 
            sub="Consistency index"
            color="violet"
          />
          <MetricCard 
            icon={<Trophy size={20} />} 
            label="Current Score" 
            value={user.lastSatScore?.toString() || '—'} 
            sub="Projected SAT"
            color="amber"
          />
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart Section */}
          <div className="lg:col-span-2 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-[40px] border border-white dark:border-slate-800 shadow-sm overflow-hidden relative group">
             <div className="flex items-center justify-between mb-10 relative z-10">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <TrendingUp size={22} />
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Score Trajectory</h3>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Global Ranking Progression</p>
                   </div>
                </div>
                <div className="flex gap-2">
                   {['7D', '1M', 'All'].map(t => (
                      <button key={t} className={`px-4 py-1.5 rounded-full text-xs font-black transition-all ${t === 'All' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400'}`}>
                         {t}
                      </button>
                   ))}
                </div>
             </div>
             
             <div className="w-full h-64 relative z-10">
                <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
                   <defs>
                      <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="0%" stopColor="#6366f1" stopOpacity="0.15" />
                         <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                      </linearGradient>
                      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                         <feGaussianBlur stdDeviation="4" result="blur" />
                         <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                   </defs>
                   
                   {/* Background Grid Lines */}
                   {[0, 0.25, 0.5, 0.75, 1].map((p, i) => (
                      <line 
                        key={i}
                        x1={paddingX} 
                        y1={paddingY + p * chartHeight} 
                        x2={width - paddingX} 
                        y2={paddingY + p * chartHeight} 
                        stroke="currentColor" 
                        className="text-slate-100 dark:text-slate-800" 
                        strokeWidth="1"
                      />
                   ))}

                   {/* Area Fill */}
                   <path 
                      d={`M ${points.split(' ')[0].split(',')[0]},${height-paddingY} L ${points} L ${points.split(' ').slice(-1)[0].split(',')[0]},${height-paddingY} Z`} 
                      fill="url(#chartFill)" 
                   />

                   {/* Main Line */}
                   <polyline 
                      points={points} 
                      fill="none" 
                      stroke="#6366f1" 
                      strokeWidth="4" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      filter="url(#glow)"
                   />

                   {/* Data Points */}
                   {scoreHistory.map((score, index) => {
                       const [x, y] = points.split(' ')[index].split(',');
                       return (
                           <g key={index} className="group/point">
                              <circle 
                                cx={x} cy={y} r="6" 
                                fill="white" stroke="#6366f1" strokeWidth="3"
                                className="transition-all duration-300 group-hover/point:r-8 cursor-pointer shadow-lg"
                              />
                           </g>
                       );
                   })}
                </svg>
                
                {/* Labels */}
                <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between py-[38px] text-[10px] font-black text-slate-300 uppercase tracking-tighter">
                   <span>1600</span>
                   <span>1000</span>
                   <span>400</span>
                </div>
             </div>
             
             <div className="flex justify-between items-center mt-6 px-10">
                 <div className="flex gap-10">
                    <div className="text-center">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Growth</p>
                       <p className="text-lg font-black text-emerald-500 flex items-center gap-1">
                          <ArrowUpRight size={16} /> +12%
                       </p>
                    </div>
                    <div className="text-center">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Consistency</p>
                       <p className="text-lg font-black text-indigo-600 dark:text-indigo-400">High</p>
                    </div>
                 </div>
                 <button className="text-xs font-black text-indigo-600 dark:text-indigo-400 flex items-center gap-2 group/btn">
                    View Full History <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                 </button>
             </div>

             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] rounded-full -mr-20 -mt-20 group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
          </div>

          {/* Skill Mastery Section */}
          <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-[40px] border border-white dark:border-slate-800 shadow-sm flex flex-col justify-between">
             <div className="mb-8">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 bg-violet-50 dark:bg-violet-900/30 rounded-xl flex items-center justify-center text-violet-600 dark:text-violet-400">
                      <Brain size={22} />
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Skill Analysis</h3>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Subject Proficiency Breakdown</p>
                   </div>
                </div>

                <div className="space-y-6">
                   {subjectSkills.map(skill => (
                      <div key={skill.name} className="space-y-2">
                         <div className="flex justify-between items-end">
                            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{skill.name}</span>
                            <span className="text-xs font-black text-slate-900 dark:text-white">{skill.level}%</span>
                         </div>
                         <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div 
                               className={`h-full bg-${skill.color}-500 transition-all duration-1000 ease-out shadow-sm`}
                               style={{ width: `${skill.level}%` }}
                            ></div>
                         </div>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-[24px] border border-slate-100 dark:border-slate-800/50">
                <div className="flex items-center gap-3 mb-2">
                   <Zap size={18} className="text-amber-500" />
                   <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">AI insight</h4>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                   Your Algebra scores have improved by 15% this week. Focus on <span className="text-indigo-600 font-bold">Geometry</span> to reach your {user.preferences?.satTarget || 1550} target.
                </p>
             </div>
          </div>
       </div>

       {/* Detailed Activity Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-[40px] border border-white dark:border-slate-800 shadow-sm">
             <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                   <Target size={22} />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-slate-900 dark:text-white">Daily Consistency</h3>
                   <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Question Volume Heatmap</p>
                </div>
             </div>
             
             <div className="flex gap-2 justify-between">
                {[...Array(7)].map((_, i) => (
                   <div key={i} className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl opacity-40 hover:opacity-100 transition-opacity"></div>
                      <span className="text-[10px] font-black text-slate-300 uppercase">Day {i+1}</span>
                   </div>
                ))}
             </div>
             <p className="mt-8 text-center text-slate-400 text-xs font-medium">Keep your 4-day streak alive to earn <span className="text-indigo-600 font-bold">Prepify Elite</span> status.</p>
          </div>

          <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-[40px] border border-white dark:border-slate-800 shadow-sm flex items-center justify-between group overflow-hidden relative">
             <div className="relative z-10">
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Detailed Reports</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium max-w-xs">Download a comprehensive PDF analysis of your performance across all mock tests.</p>
                <button className="mt-6 px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black flex items-center gap-3 shadow-xl hover:bg-indigo-600 dark:hover:bg-indigo-400 transition-all active:scale-95">
                   Export PDF <BarChart size={18} />
                </button>
             </div>
             <div className="w-32 h-32 bg-indigo-500/10 rounded-full flex items-center justify-center -mr-10 group-hover:scale-110 transition-transform duration-700">
                <ArrowUpRight size={64} className="text-indigo-600 dark:text-indigo-400 opacity-20" />
             </div>
          </div>
       </div>
    </div>
  );
};

const MetricCard: React.FC<{ icon: React.ReactNode, label: string, value: string, sub: string, color: string }> = ({ icon, label, value, sub, color }) => (
  <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-[32px] border border-white dark:border-slate-800 shadow-sm group hover:shadow-xl hover:-translate-y-1 transition-all">
     <div className={`w-12 h-12 bg-${color}-50 dark:bg-${color}-900/20 rounded-2xl flex items-center justify-center text-${color}-600 dark:text-${color}-400 mb-6 group-hover:scale-110 transition-transform shadow-inner`}>
        {icon}
     </div>
     <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{label}</p>
     <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2">{value}</h3>
     <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{sub}</p>
  </div>
);

export default StatsView;
