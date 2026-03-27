
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { UserData, StudyPlanData } from '../App';
import { 
  Calendar, CheckCircle2, Target, Brain, 
  Sparkles, Loader2, ArrowRight, RefreshCw, LayoutList,
  Star, Zap
} from 'lucide-react';

interface StudyPlanProps {
  userData: UserData;
  onUpdateUser: (user: UserData) => void;
}

const WEAK_AREAS = [
  "SAT Math: Algebra", 
  "SAT Math: Advanced Math", 
  "SAT Math: Problem Solving", 
  "SAT Math: Geometry & Trig",
  "SAT RW: Information & Ideas",
  "SAT RW: Craft & Structure",
  "SAT RW: Expression of Ideas",
  "SAT RW: Standard English Conventions",
  "IELTS: Writing Task 1",
  "IELTS: Writing Task 2",
  "IELTS: Listening Detail",
  "IELTS: Reading Skimming"
];

const StudyPlan: React.FC<StudyPlanProps> = ({ userData, onUpdateUser }) => {
  const [loading, setLoading] = useState(false);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [generatingStep, setGeneratingStep] = useState(0);

  const existingPlan = userData.studyPlan;

  const toggleArea = (area: string) => {
    if (selectedAreas.includes(area)) {
      setSelectedAreas(selectedAreas.filter(a => a !== area));
    } else {
      if (selectedAreas.length < 5) {
        setSelectedAreas([...selectedAreas, area]);
      }
    }
  };

  const handleToggleTask = (taskName: string) => {
    const isCompleted = userData.completedTaskIds?.includes(taskName);
    let newPoints = userData.points;
    let newCompletedTasks = [...(userData.completedTaskIds || [])];

    if (isCompleted) {
      newCompletedTasks = newCompletedTasks.filter(id => id !== taskName);
      newPoints = Math.max(0, newPoints - 50);
    } else {
      newCompletedTasks.push(taskName);
      newPoints += 50;
    }

    onUpdateUser({
      ...userData,
      points: newPoints,
      completedTaskIds: newCompletedTasks
    });
  };

  const generatePlan = async () => {
    if (selectedAreas.length === 0) return;
    setLoading(true);
    setGeneratingStep(1);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const examType = userData.preferences?.type || "SAT";
      const targetScore = userData.preferences?.satTarget || userData.preferences?.ieltsTarget || "Max Score";
      const examDate = userData.preferences?.satDate || userData.preferences?.ieltsDate || "Undecided";

      const prompt = `Create a high-intensity study plan for a student preparing for ${examType}.
      Target Score: ${targetScore}
      Exam Date: ${examDate}
      Weak Areas: ${selectedAreas.join(", ")}
      
      Generate a 4-week intensive schedule.
      Structure the response as a JSON object with a title, a brief strategic overview, and a list of weeks. Each week has a theme and a list of 3-4 key actionable tasks.`;

      setTimeout(() => setGeneratingStep(2), 1500);
      setTimeout(() => setGeneratingStep(3), 3000);

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    overview: { type: Type.STRING },
                    weeks: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                weekNumber: { type: Type.INTEGER },
                                theme: { type: Type.STRING },
                                tasks: { 
                                    type: Type.ARRAY,
                                    items: { type: Type.STRING }
                                }
                            }
                        }
                    }
                }
            }
        }
      });

      const planData: StudyPlanData = JSON.parse(response.text || "{}");
      planData.generatedAt = new Date().toISOString();
      
      onUpdateUser({ ...userData, studyPlan: planData });
      setLoading(false);
      setGeneratingStep(0);
    } catch (error) {
      console.error("Plan generation failed", error);
      setLoading(false);
      setGeneratingStep(0);
      alert("Failed to generate plan. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] animate-in fade-in duration-500">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 rounded-full animate-pulse"></div>
          <div className="relative w-24 h-24 bg-white dark:bg-slate-900 rounded-3xl flex items-center justify-center shadow-2xl border border-indigo-100 dark:border-indigo-900">
             <Loader2 className="animate-spin text-indigo-600 dark:text-indigo-400" size={48} />
          </div>
        </div>
        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">AI Agent Working</h3>
        <p className="text-slate-500 dark:text-slate-400 font-medium flex flex-col items-center gap-2 text-center max-w-xs">
            {generatingStep === 1 && "Analyzing your weak areas to maximize point potential..."}
            {generatingStep === 2 && "Syncing with exam syllabus for strategic bonuses..."}
            {generatingStep === 3 && "Structuring your high-yield study roadmap..."}
        </p>
      </div>
    );
  }

  if (!existingPlan) {
    return (
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full font-black text-xs uppercase tracking-widest mb-6 border border-indigo-100 dark:border-indigo-800">
                <Sparkles size={14} />
                AI Strategy Generator
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
                Build Your Path to {userData.preferences?.satTarget || userData.preferences?.ieltsTarget || "Success"}.
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Our AI analyzes your goals to create a hyper-personalized 4-week roadmap. Earn 50 Prepify Points for every task completed!
            </p>
        </div>

        <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-[40px] p-8 md:p-12 border border-white dark:border-slate-800 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                {WEAK_AREAS.map((area) => (
                    <button
                        key={area}
                        onClick={() => toggleArea(area)}
                        className={`p-4 rounded-2xl border-2 text-left transition-all duration-300 flex items-start justify-between group ${
                            selectedAreas.includes(area)
                                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 shadow-lg shadow-indigo-100 dark:shadow-none'
                                : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-indigo-300 dark:hover:border-indigo-700'
                        }`}
                    >
                        <span className={`font-bold text-sm ${selectedAreas.includes(area) ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-400'}`}>
                            {area}
                        </span>
                        {selectedAreas.includes(area) && (
                            <CheckCircle2 size={20} className="text-indigo-600 dark:text-indigo-400 animate-in zoom-in" />
                        )}
                    </button>
                ))}
            </div>

            <div className="flex flex-col items-center">
                <button
                    onClick={generatePlan}
                    disabled={selectedAreas.length === 0}
                    className={`px-12 py-5 rounded-2xl font-black text-lg shadow-2xl transition-all active:scale-95 flex items-center gap-3 ${
                        selectedAreas.length > 0 
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 dark:shadow-indigo-900/40 hover:-translate-y-1'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600 cursor-not-allowed'
                    }`}
                >
                    <Brain size={24} />
                    Generate My Plan
                </button>
                <p className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {selectedAreas.length} selected
                </p>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-12">
        <div>
            <div className="flex items-center gap-3 mb-4">
                 <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg font-black text-[10px] uppercase tracking-widest border border-emerald-100 dark:border-emerald-800">
                    Active Strategy
                </div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500">Generated {new Date(existingPlan.generatedAt).toLocaleDateString()}</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">{existingPlan.title}</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl">{existingPlan.overview}</p>
        </div>
        <div className="flex gap-3">
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-800 rounded-xl font-black text-xs uppercase">
             <Star size={14} fill="currentColor" />
             {userData.points.toLocaleString()} Points
          </div>
          <button 
              onClick={() => {
                  if(confirm("Generate a new plan? Current progress will be lost.")) {
                      onUpdateUser({ ...userData, studyPlan: undefined });
                  }
              }}
              className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-sm"
          >
              <RefreshCw size={16} />
              Regenerate
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-8 top-8 bottom-8 w-1 bg-gradient-to-b from-indigo-500 via-violet-500 to-slate-200 dark:to-slate-800 rounded-full hidden md:block"></div>

        <div className="space-y-12">
            {existingPlan.weeks.map((week, idx) => {
                const weekTasks = week.tasks;
                const completedCount = weekTasks.filter(t => userData.completedTaskIds?.includes(t)).length;
                const isWeekDone = completedCount === weekTasks.length;

                return (
                    <div key={idx} className="relative flex flex-col md:flex-row gap-8 group">
                        <div className={`absolute left-8 top-8 -translate-x-1/2 w-4 h-4 bg-white dark:bg-slate-900 border-4 ${isWeekDone ? 'border-emerald-500 bg-emerald-500' : 'border-indigo-600'} rounded-full z-10 hidden md:block group-hover:scale-150 transition-transform duration-500`}></div>

                        <div className="md:pl-24 w-full">
                            <div className={`bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-[32px] p-8 border ${isWeekDone ? 'border-emerald-100 dark:border-emerald-900/50 shadow-emerald-100/20' : 'border-white dark:border-slate-800'} shadow-sm hover:shadow-xl transition-all duration-500 group-hover:-translate-y-1`}>
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 ${isWeekDone ? 'bg-emerald-500' : 'bg-indigo-600'} rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg`}>
                                            {week.weekNumber}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">Week {week.weekNumber}</h3>
                                            <p className={`text-sm font-bold ${isWeekDone ? 'text-emerald-600' : 'text-indigo-600 dark:text-indigo-400'}`}>{week.theme}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                       <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-1">
                                          {completedCount}/{weekTasks.length} Done
                                       </div>
                                       <div className="w-32 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                          <div 
                                             className={`h-full transition-all duration-1000 ${isWeekDone ? 'bg-emerald-500' : 'bg-indigo-600'}`} 
                                             style={{ width: `${(completedCount/weekTasks.length)*100}%` }}
                                          ></div>
                                       </div>
                                    </div>
                                </div>
                                
                                <div className="space-y-4">
                                    {weekTasks.map((task, tIdx) => {
                                        const isDone = userData.completedTaskIds?.includes(task);
                                        return (
                                            <button 
                                                key={tIdx} 
                                                onClick={() => handleToggleTask(task)}
                                                className={`w-full flex items-start text-left gap-4 p-5 rounded-2xl transition-all duration-300 border ${
                                                   isDone 
                                                   ? 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800/50 opacity-70' 
                                                   : 'bg-slate-50 dark:bg-slate-800/50 border-transparent hover:border-indigo-100 dark:hover:border-indigo-900/30'
                                                }`}
                                            >
                                                <div className={`mt-0.5 shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                                   isDone ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-600'
                                                }`}>
                                                    {isDone && <CheckCircle2 size={14} strokeWidth={3} />}
                                                </div>
                                                <div className="flex-1">
                                                   <p className={`text-slate-700 dark:text-slate-300 font-bold leading-relaxed ${isDone ? 'line-through text-slate-400' : ''}`}>{task}</p>
                                                   {!isDone && (
                                                      <div className="flex items-center gap-1.5 mt-2">
                                                         <div className="flex items-center gap-1 px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-md text-[9px] font-black uppercase tracking-tighter">
                                                            +50 Pts
                                                         </div>
                                                         <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-md text-[9px] font-black uppercase tracking-tighter">
                                                            <Zap size={10} fill="currentColor" /> Strategy
                                                         </div>
                                                      </div>
                                                   )}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};

export default StudyPlan;
