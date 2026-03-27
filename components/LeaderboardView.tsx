
import React from 'react';
import { UserData } from '../App';
// Import missing Brain and CheckCircle2 icons
import { Trophy, Medal, Star, Target, Crown, Users, TrendingUp, Zap, Sparkles, Brain, CheckCircle2 } from 'lucide-react';

interface LeaderboardViewProps {
  user: UserData;
}

const LeaderboardView: React.FC<LeaderboardViewProps> = ({ user }) => {
  // Mock global data
  const competitors = [
    { name: 'Chen Wei', points: 14200, level: 15, avatar: 'CW', country: '🇨🇳' },
    { name: 'Yuki Tanaka', points: 12850, level: 13, avatar: 'YT', country: '🇯🇵' },
    { name: 'Arjun Das', points: 11200, level: 12, avatar: 'AD', country: '🇮🇳' },
    { name: user.name, points: user.points, level: Math.floor(user.points / 1000) + 1, avatar: user.name.charAt(0), country: '📍', isUser: true },
    { name: 'Sarah Kim', points: 8400, level: 9, avatar: 'SK', country: '🇰🇷' },
    { name: 'Liam Wong', points: 7100, level: 8, avatar: 'LW', country: '🇭🇰' },
    { name: 'Anya Silva', points: 5200, level: 6, avatar: 'AS', country: '🇸🇬' },
  ].sort((a, b) => b.points - a.points);

  const userRank = competitors.findIndex(c => c.isUser) + 1;

  // Define Globe before usage in badges to fix "used before its declaration" error
  const Globe = ({ size, className }: { size: number, className: string }) => <Target size={size} className={className} />;

  const badges = [
    { id: '1', name: 'Early Bird', icon: Zap, desc: '3-day streak active', unlocked: user.streak >= 3 },
    { id: '2', name: 'Logic Master', icon: Brain, desc: '100% Math Accuracy', unlocked: user.totalCorrect > 50 },
    { id: '3', name: 'Prepify Elite', icon: Crown, desc: 'Reached 10,000 Pts', unlocked: user.points >= 10000 },
    { id: '4', name: 'Global Ranger', icon: Globe, desc: 'Cross-platform study', unlocked: true },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Leaderboard */}
          <div className="lg:col-span-2 space-y-8">
             <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-[40px] border border-white dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-10">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-amber-50 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-inner">
                         <Trophy size={24} />
                      </div>
                      <div>
                         <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Global Rankings</h3>
                         <p className="text-xs text-slate-400 font-black uppercase tracking-widest">Asia Region • Live Points</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Your Standing</p>
                      <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">#{userRank}</p>
                   </div>
                </div>

                <div className="space-y-3">
                   {competitors.map((comp, idx) => (
                      <div 
                        key={idx} 
                        className={`p-5 rounded-2xl flex items-center justify-between transition-all ${
                          comp.isUser 
                          ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 -translate-x-2' 
                          : 'bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/50 hover:bg-white dark:hover:bg-slate-800'
                        }`}
                      >
                         <div className="flex items-center gap-6">
                            <span className={`text-sm font-black w-6 text-center ${comp.isUser ? 'text-white' : 'text-slate-400'}`}>
                               {idx + 1}
                            </span>
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg ${
                               comp.isUser ? 'bg-white/20' : 'bg-white dark:bg-slate-900 shadow-sm text-slate-900 dark:text-white border border-slate-100 dark:border-slate-800'
                            }`}>
                               {comp.avatar}
                            </div>
                            <div>
                               <p className={`font-black tracking-tight ${comp.isUser ? 'text-white' : 'text-slate-800 dark:text-slate-200'}`}>
                                  {comp.name} {comp.country}
                               </p>
                               <p className={`text-[10px] font-black uppercase tracking-widest ${comp.isUser ? 'text-white/60' : 'text-slate-400'}`}>
                                  Level {comp.level} Pioneer
                               </p>
                            </div>
                         </div>
                         <div className="text-right">
                            <div className="flex items-center gap-1.5 justify-end">
                               <Star size={14} fill="currentColor" className={comp.isUser ? 'text-white' : 'text-amber-500'} />
                               <span className="font-black text-lg">{comp.points.toLocaleString()}</span>
                            </div>
                            <p className={`text-[10px] font-bold uppercase tracking-tighter ${comp.isUser ? 'text-white/60' : 'text-slate-400'}`}>
                               Prepify Points
                            </p>
                         </div>
                      </div>
                   ))}
                </div>
                
                <div className="mt-10 p-6 bg-slate-900 dark:bg-slate-800 rounded-3xl flex items-center justify-between text-white overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-transparent"></div>
                   <div className="relative z-10 flex items-center gap-4">
                      <Sparkles className="text-amber-400 animate-pulse" size={24} />
                      <p className="text-sm font-bold">Earn <span className="text-indigo-400">1,000 Points</span> this week to unlock the Weekly Elite Badge!</p>
                   </div>
                   <button className="relative z-10 bg-white text-slate-900 px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-indigo-50 transition-all active:scale-95">
                      Boost Now
                   </button>
                </div>
             </div>
          </div>

          {/* Hall of Badges */}
          <div className="space-y-8">
             <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-[40px] border border-white dark:border-slate-800 shadow-sm flex flex-col h-full">
                <div className="flex items-center gap-3 mb-10">
                   <div className="w-10 h-10 bg-violet-50 dark:bg-violet-900/30 rounded-xl flex items-center justify-center text-violet-600 dark:text-violet-400 shadow-inner">
                      <Medal size={22} />
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Achievements</h3>
                      <p className="text-xs text-slate-400 font-black uppercase tracking-widest">Hall of Badges</p>
                   </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                   {badges.map(badge => (
                      <div 
                        key={badge.id} 
                        className={`p-6 rounded-[28px] border-2 flex items-center gap-5 transition-all group ${
                          badge.unlocked 
                          ? 'bg-white dark:bg-slate-900 border-indigo-50 dark:border-indigo-900/30 shadow-sm' 
                          : 'bg-slate-50/50 dark:bg-slate-800/10 border-transparent opacity-40 grayscale'
                        }`}
                      >
                         <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110 ${
                            badge.unlocked ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                         }`}>
                            <badge.icon size={28} />
                         </div>
                         <div>
                            <h4 className="font-black text-slate-900 dark:text-white leading-tight">{badge.name}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{badge.desc}</p>
                            {badge.unlocked && (
                               <div className="mt-1 flex items-center gap-1 text-[9px] font-black text-emerald-500 uppercase">
                                  <CheckCircle2 size={10} /> Unlocked
                               </div>
                            )}
                         </div>
                      </div>
                   ))}
                </div>

                <div className="mt-auto pt-10 text-center">
                   <div className="inline-block p-1 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
                      <div className="flex -space-x-3">
                         {[...Array(4)].map((_, i) => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[10px] font-black">
                               +
                            </div>
                         ))}
                      </div>
                   </div>
                   <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">5,200 other students <br /> unlocked Early Bird today.</p>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default LeaderboardView;
