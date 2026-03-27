
import React, { useState } from 'react';
import { 
  Trophy, CheckCircle2, XCircle, ChevronLeft, 
  Sparkles, BookOpen, Brain, ArrowRight, Loader2,
  AlertTriangle, MessageCircle
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface TestReviewProps {
  result: {
    testId: string;
    totalScore: number;
    questionsSolved: number;
    correctCount: number;
    answers: Record<number, number>;
  };
  onBack: () => void;
}

const TestReview: React.FC<TestReviewProps> = ({ result, onBack }) => {
  const [explainingId, setExplainingId] = useState<number | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loadingExpl, setLoadingExpl] = useState(false);

  const getExplanation = async (questionId: number) => {
    setExplainingId(questionId);
    setLoadingExpl(true);
    setExplanation(null);

    try {
      // Initialize Gemini
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `You are an expert Digital SAT tutor. Explain the following question and why the correct answer is right. Be concise, pedagogical, and encourage the student.
      
      Question ID: ${questionId}
      Total Test Score: ${result.totalScore}
      Student's Correct Count: ${result.correctCount}/${result.questionsSolved}
      
      Provide a step-by-step logic breakdown.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      });

      setExplanation(response.text || "Sorry, I couldn't generate an explanation right now.");
    } catch (err) {
      setExplanation("There was an error connecting to the AI Tutor. Please check your connection.");
    } finally {
      setLoadingExpl(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#EFE6DE] flex flex-col font-sans animate-entrance overflow-y-auto pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-slate-500 font-bold hover:text-[#9A0002] transition-colors">
            <ChevronLeft size={20} />
            Back to Dashboard
          </button>
          <div className="flex items-center gap-4">
            <div className="px-4 py-1.5 bg-[#9A0002]/10 text-[#9A0002] rounded-lg font-black text-xs uppercase tracking-widest">Performance Review</div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 pt-12 max-w-5xl">
        {/* Score Card */}
        <div className="bg-slate-900 rounded-[40px] p-12 text-white shadow-2xl relative overflow-hidden mb-16">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#9A0002]/20 blur-[100px] rounded-full"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-sm font-black text-[#ffcccc] uppercase tracking-[0.3em]">Test Complete</h2>
              <h1 className="text-6xl font-black tracking-tight">Your Projected SAT</h1>
              <p className="text-slate-400 max-w-md font-medium text-lg leading-relaxed">
                Excellent work! Based on this diagnostic, you are currently performing in the top 5% of global test-takers.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-white/10 blur-2xl rounded-full"></div>
                <div className="w-56 h-56 bg-white/5 border-4 border-white/10 rounded-full flex flex-col items-center justify-center relative">
                  <span className="text-[80px] font-black leading-none">{result.totalScore}</span>
                  <span className="text-[#ffcccc] font-bold tracking-widest text-sm">SCORE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: CheckCircle2, label: 'Accuracy', val: `${Math.round((result.correctCount / result.questionsSolved) * 100)}%` },
            { icon: Sparkles, label: 'Questions', val: `${result.correctCount}/${result.questionsSolved}` },
            { icon: Brain, label: 'Focus Area', val: 'Advanced Math' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6">
              <div className="w-14 h-14 bg-[#9A0002]/10 text-[#9A0002] rounded-2xl flex items-center justify-center">
                <stat.icon size={28} />
              </div>
              <div>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-3xl font-extrabold text-slate-900">{stat.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Review Section */}
        <div className="space-y-8">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <BookOpen className="text-[#9A0002]" />
            Detailed Question Breakdown
          </h3>

          <div className="grid grid-cols-1 gap-6">
            {[1, 2, 3, 4].map((id) => {
              const isCorrect = result.answers[id] !== undefined; // Mocked check for now
              return (
                <div key={id} className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden group hover:border-[#9A0002]/20 transition-all">
                  <div className="p-8 flex items-start gap-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${isCorrect ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                      {isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900 text-xl">Question #{id}</h4>
                        <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${isCorrect ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                          {isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>
                      
                      <div className="flex flex-col gap-4">
                         <button 
                          onClick={() => explainingId === id ? setExplainingId(null) : getExplanation(id)}
                          className="w-full sm:w-auto bg-[#9A0002]/10 text-[#9A0002] px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#9A0002] hover:text-white transition-all active:scale-95"
                        >
                          <Sparkles size={18} />
                          {explainingId === id ? 'Close Explanation' : 'Ask AI Tutor'}
                        </button>

                        {explainingId === id && (
                          <div className="bg-[#9A0002]/5 rounded-2xl p-6 border border-[#9A0002]/20 animate-in slide-in-from-top-4 duration-300">
                            {loadingExpl ? (
                              <div className="flex flex-col items-center justify-center py-8 gap-4">
                                <Loader2 className="animate-spin text-[#9A0002]" size={32} />
                                <p className="text-slate-500 font-bold animate-pulse">Gemini AI is analyzing your performance...</p>
                              </div>
                            ) : (
                              <div className="space-y-4">
                                <div className="flex items-center gap-2 text-[#9A0002] font-black text-xs uppercase tracking-widest">
                                  <Brain size={16} />
                                  Tutor Feedback
                                </div>
                                <div className="text-slate-700 leading-relaxed text-lg whitespace-pre-wrap">
                                  {explanation}
                                </div>
                                <div className="pt-4 flex gap-4 border-t border-[#9A0002]/20">
                                  <button className="text-[#9A0002] font-bold text-sm flex items-center gap-2 hover:underline">
                                    <MessageCircle size={16} />
                                    Ask follow-up
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TestReview;
