
import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, Clock, 
  Settings, Calculator, Bookmark, 
  MoreHorizontal, CheckSquare, Lock, Play, Pause, RotateCcw, RotateCw, Volume2,
  PanelRightClose, PanelRightOpen, List, Flag
} from 'lucide-react';

interface Question {
  id: number;
  type: 'RW' | 'Math' | 'IELTS_Listening';
  passage?: string;
  questionText: string;
  options: string[];
  correctAnswer: number;
}

interface TestEngineProps {
  testId: string;
  userPlan: string;
  onComplete: (result: any) => void;
  onCancel: () => void;
}

const getTestConfig = (id: string) => {
  const configs: Record<string, { title: string; isFree: boolean; type: 'SAT' | 'IELTS_Listening' }> = {
    '101': { title: 'Practice Test #101', isFree: true, type: 'SAT' },
    '102': { title: 'Diagnostic #102', isFree: true, type: 'SAT' },
    '103': { title: 'Practice Test #103', isFree: false, type: 'SAT' },
    '104': { title: 'Advanced Drills #104', isFree: false, type: 'SAT' },
    '105': { title: 'IELTS Listening Vol. 1', isFree: true, type: 'IELTS_Listening' },
    '106': { title: 'IELTS Listening Vol. 2', isFree: false, type: 'IELTS_Listening' },
  };
  return configs[id] || { 
    title: `Test #${id}`, 
    isFree: false, 
    type: id.includes('Listening') ? 'IELTS_Listening' : 'SAT' 
  };
};

const mockQuestionsSat: Question[] = [
  {
    id: 1,
    type: 'RW',
    passage: "The following text is adapted from William Wordsworth’s 1802 poem, 'London, 1802'. In the poem, the speaker addresses John Milton, a famous seventeenth-century English poet. 'Milton! thou shouldst be living at this hour: England hath need of thee: she is a fen Of stagnant waters: altar, sword, and pen, Fireside, the heroic wealth of hall and bower, Have forfeited their ancient English dower Of inward happiness.'",
    questionText: "Which choice best describes the function of the underlined phrase in the text as a whole?",
    options: ["It emphasizes the speaker's disappointment.", "It provides a historical context.", "It illustrates admiration for Milton.", "It contrasts joy with misery."],
    correctAnswer: 0
  },
  {
    id: 2,
    type: 'Math',
    questionText: "If 3x + 12 = 24, what is the value of x - 2?",
    options: ["2", "4", "6", "8"],
    correctAnswer: 0
  }
];

const mockQuestionsIelts: Question[] = [
  {
    id: 1,
    type: 'IELTS_Listening',
    questionText: "What time does the library close on weekends?",
    options: ["4:00 PM", "5:30 PM", "6:00 PM", "8:00 PM"],
    correctAnswer: 1
  },
  {
    id: 2,
    type: 'IELTS_Listening',
    questionText: "Which section of the library is currently under renovation?",
    options: ["The Reference Section", "The Children's Wing", "The Computer Lab", "The Main Hall"],
    correctAnswer: 2
  }
];

const TestEngine: React.FC<TestEngineProps> = ({ testId, userPlan, onComplete, onCancel }) => {
  const config = getTestConfig(testId);
  const isIeltsListening = config.type === 'IELTS_Listening';
  const questions = isIeltsListening ? mockQuestionsIelts : mockQuestionsSat;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(isIeltsListening ? 1800 : 1200); 
  const [showCalc, setShowCalc] = useState(false);
  const [calcInput, setCalcInput] = useState('');
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [isFinishing, setIsFinishing] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);

  const answeredCount = Object.keys(answers).length;
  const progressPercent = (answeredCount / questions.length) * 100;

  if (!config.isFree && userPlan === 'Free') {
    return (
      <div className="fixed inset-0 z-[500] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-500">
        <div className="bg-white dark:bg-slate-900 rounded-[40px] p-10 max-w-md w-full shadow-2xl border-2 border-red-500 relative overflow-hidden text-center">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner animate-in zoom-in duration-300">
            <Lock size={36} className="text-red-500" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-3">Upgrade Required</h2>
          <p className="text-slate-500 font-medium mb-8 leading-relaxed">
            This premium content is reserved for <span className="text-[#9A0002] font-bold">Pro</span> and <span className="text-[#9A0002] font-bold">Elite</span> members. Unlock full access to IELTS Listening and Advanced Drills.
          </p>
          <div className="flex flex-col gap-3">
             <button className="w-full py-4 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-200 dark:shadow-red-900/40 transition-all active:scale-95">Upgrade Plan</button>
             <button onClick={onCancel} className="w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors">Go Back</button>
          </div>
        </div>
      </div>
    );
  }

  useEffect(() => {
    let interval: number;
    if (audioPlaying) {
      interval = window.setInterval(() => {
        setAudioProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [audioPlaying]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleFinish = () => {
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });

    const result = {
      testId,
      totalScore: Math.round((correct / questions.length) * (isIeltsListening ? 9.0 : 1600)),
      questionsSolved: questions.length,
      correctCount: correct,
      answers,
      timestamp: new Date().toISOString()
    };
    onComplete(result);
  };

  const skipAudio = (seconds: number) => {
    const skipAmount = (seconds / 300) * 100;
    setAudioProgress(prev => Math.min(100, Math.max(0, prev + skipAmount)));
  };

  const currentQ = questions[currentIdx];

  return (
    <div className="fixed inset-0 bg-white z-[300] flex flex-col font-sans select-none overflow-hidden">
      {/* Top Progress Bar */}
      <div className="h-1.5 w-full bg-slate-100 relative z-30">
        <div 
          className="h-full bg-gradient-to-r from-[#9A0002] to-[#7A0002] transition-all duration-700 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Header */}
      <header className="h-20 border-b border-slate-200 flex items-center justify-between px-6 bg-white shrink-0 relative z-20">
        <div className="flex items-center gap-4 min-w-[200px]">
          <div className="bg-slate-900 text-white p-2 rounded-lg font-bold text-xs">P</div>
          <div className="flex flex-col">
            <h2 className="font-bold text-slate-700 tracking-tight text-sm uppercase">{config.type.replace('_', ' ')}</h2>
            <span className="text-xs text-slate-400 font-medium">{config.title}</span>
          </div>
        </div>

        {isIeltsListening ? (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
             <div className="bg-white/30 backdrop-blur-2xl border border-white/50 shadow-2xl shadow-[#9A0002]/10 rounded-full px-6 py-3 flex items-center gap-6 overflow-hidden relative group ring-1 ring-white/60 inset">
                <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent pointer-events-none"></div>
                <button onClick={() => skipAudio(-10)} className="text-slate-500 hover:text-[#9A0002] transition-colors relative z-10 active:scale-90 hover:bg-white/50 rounded-full p-1"><RotateCcw size={20} /></button>
                <button 
                  onClick={() => setAudioPlaying(!audioPlaying)}
                  className="w-12 h-12 bg-[#9A0002] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#9A0002]/20 hover:scale-105 active:scale-95 transition-all relative z-10 border border-[#9A0002]/30"
                >
                    {audioPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
                </button>
                <button onClick={() => skipAudio(10)} className="text-slate-500 hover:text-[#9A0002] transition-colors relative z-10 active:scale-90 hover:bg-white/50 rounded-full p-1"><RotateCw size={20} /></button>
                <div className="w-32 h-1.5 bg-slate-200/50 rounded-full overflow-hidden relative z-10">
                    <div className="h-full bg-[#9A0002] transition-all duration-300 ease-linear" style={{ width: `${audioProgress}%` }}></div>
                </div>
                <div className="text-xs font-bold text-slate-500 w-10 text-right tabular-nums relative z-10">
                    {Math.floor((audioProgress / 100) * 5)}:{(Math.floor(((audioProgress / 100) * 300) % 60)).toString().padStart(2, '0')}
                </div>
             </div>
          </div>
        ) : (
             <div className="flex items-center gap-2 bg-[#9A0002]/10 px-4 py-2 rounded-full font-mono font-bold text-slate-700">
                <Clock size={16} />
                {formatTime(timeLeft)}
             </div>
        )}

        <div className="flex items-center gap-4 min-w-[200px] justify-end">
          {!isIeltsListening && (
            <button 
                onClick={() => setShowCalc(!showCalc)} 
                className={`p-2.5 rounded-xl transition-colors ${showCalc ? 'bg-[#9A0002]/10 text-[#9A0002]' : 'text-slate-500 hover:bg-slate-100'}`}
                title="Calculator"
            >
                <Calculator size={20} />
            </button>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className={`p-2.5 rounded-xl transition-colors ${isSidebarOpen ? 'bg-[#9A0002]/10 text-[#9A0002]' : 'text-slate-500 hover:bg-slate-100'}`}
            title="Toggle Question Panel"
          >
            {isSidebarOpen ? <PanelRightClose size={20} /> : <PanelRightOpen size={20} />}
          </button>
          <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl">
            <Settings size={20} />
          </button>
          <button onClick={() => setIsFinishing(true)} className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-[#7A0002] transition-colors shadow-lg shadow-slate-200">Finish</button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden bg-slate-50/50">
        {/* Question Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-12 custom-scrollbar transition-all duration-500">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 md:gap-12 h-full">
            {currentQ.passage && (
              <div className="flex-1 bg-white rounded-[24px] p-8 border border-slate-200 shadow-sm overflow-y-auto leading-relaxed text-slate-700 text-lg font-serif">
                <p className="whitespace-pre-wrap">{currentQ.passage}</p>
              </div>
            )}

            <div className={`flex-1 flex flex-col gap-8 ${!currentQ.passage ? 'max-w-3xl mx-auto w-full pt-8' : ''}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-700 uppercase tracking-widest bg-slate-200 px-3 py-1 rounded-md border border-slate-300">
                    Question {currentIdx + 1} of {questions.length}
                </span>
                <button 
                  onClick={() => setMarked({ ...marked, [currentQ.id]: !marked[currentQ.id] })}
                  className={`flex items-center gap-2 text-xs font-bold transition-colors ${marked[currentQ.id] ? 'text-[#9A0002]' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <Bookmark size={16} fill={marked[currentQ.id] ? "#9A0002" : "none"} />
                  {marked[currentQ.id] ? 'Marked for Review' : 'Mark for Review'}
                </button>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">{currentQ.questionText}</h3>

              <div className="space-y-4">
                {currentQ.options.map((opt, idx) => {
                  const label = String.fromCharCode(65 + idx);
                  const isSelected = answers[currentQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setAnswers({ ...answers, [currentQ.id]: idx })}
                      className={`w-full p-5 rounded-2xl border-2 text-left transition-all flex items-start gap-4 group ${
                        isSelected 
                          ? 'border-slate-800 bg-slate-200 shadow-md' 
                          : 'border-white bg-white hover:border-slate-300 hover:bg-slate-50 shadow-sm'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                        isSelected ? 'bg-slate-800 border-slate-800 text-white' : 'border-slate-200 text-slate-400 bg-slate-50'
                      }`}>
                        {label}
                      </div>
                      <span className={`font-medium text-lg ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible Sidebar */}
        <aside 
          className={`bg-white border-l border-slate-200 flex flex-col transition-all duration-500 ease-in-out shadow-[-10px_0_30px_rgba(0,0,0,0.02)] ${
            isSidebarOpen ? 'w-80' : 'w-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <List size={18} className="text-[#9A0002]" />
              Question Navigation
            </h3>
            <span className="text-[10px] font-black bg-slate-200 text-slate-600 px-2 py-0.5 rounded-md uppercase tracking-widest">
              {answeredCount}/{questions.length}
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            <div className="grid grid-cols-4 gap-3">
              {questions.map((q, idx) => {
                const isCurrent = currentIdx === idx;
                const isAnswered = answers[q.id] !== undefined;
                const isMarked = marked[q.id];
                
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-12 rounded-xl text-sm font-bold border-2 transition-all flex items-center justify-center relative group ${
                      isCurrent 
                        ? 'border-[#9A0002] bg-[#9A0002] text-white scale-105 shadow-lg shadow-[#9A0002]/20' 
                        : isAnswered 
                          ? 'border-slate-400 bg-slate-200 text-slate-500'
                          : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'
                    }`}
                  >
                    {idx + 1}
                    {isMarked && (
                      <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#9A0002] rounded-full border-2 border-white flex items-center justify-center">
                        <Flag size={8} fill="white" className="text-white" />
                      </div>
                    )}
                    
                    {/* Hover Tooltip/Info */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                      {isAnswered ? 'Answered' : 'Not Answered'}
                    </div>
                  </button>
                );
              })}
            </div>
            
            <div className="mt-12 p-6 rounded-3xl bg-[#9A0002]/5 border border-[#9A0002]/10 space-y-4">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Status Legend</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                  <div className="w-3 h-3 rounded-full bg-[#9A0002]"></div> Current focus
                </div>
                <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                  <div className="w-3 h-3 rounded-full bg-slate-400"></div> Answered
                </div>
                <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                  <div className="w-3 h-3 rounded-full bg-[#9A0002]"></div> Marked for review
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-6 border-t border-slate-100">
            <button 
              onClick={() => setIsFinishing(true)}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-[#7A0002] transition-all flex items-center justify-center gap-2 shadow-xl shadow-slate-100"
            >
              Review & Finish
            </button>
          </div>
        </aside>

        {showCalc && !isIeltsListening && (
          <div className="absolute top-24 right-8 w-80 bg-white shadow-2xl rounded-3xl border border-slate-200 z-50 overflow-hidden animate-in slide-in-from-top-4 duration-200">
            <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center cursor-move">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Graphing Calculator</span>
              <button onClick={() => setShowCalc(false)} className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="h-16 bg-slate-900 rounded-xl flex items-center justify-end px-4 text-white text-2xl font-mono">{calcInput || '0'}</div>
              <div className="grid grid-cols-4 gap-2">
                {[7,8,9,'/',4,5,6,'*',1,2,3,'-',0,'.','=','+'].map(char => (
                  <button 
                    key={char} 
                    onClick={() => char === '=' ? setCalcInput(eval(calcInput) || '0') : setCalcInput(prev => prev + char)}
                    className="h-12 bg-slate-100 rounded-lg font-bold text-slate-700 hover:bg-slate-200 active:scale-95 transition-all"
                  >{char}</button>
                ))}
                <button onClick={() => setCalcInput('')} className="col-span-4 h-12 bg-red-50 text-red-600 font-bold rounded-lg mt-2">CLEAR</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      <footer className="h-24 border-t border-slate-200 flex items-center justify-between px-6 md:px-12 bg-white shrink-0 relative z-20">
        <button 
          onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
          disabled={currentIdx === 0}
          className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all ${currentIdx === 0 ? 'text-slate-200 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-50 active:scale-95 border border-slate-100'}`}
        >
          <ChevronLeft size={20} />
          Previous Question
        </button>

        <button 
          onClick={() => currentIdx === questions.length - 1 ? setIsFinishing(true) : setCurrentIdx(prev => Math.min(questions.length - 1, prev + 1))}
          className="flex items-center gap-2 px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-[#7A0002] transition-all active:scale-95 shadow-xl hover:shadow-[#9A0002]/20"
        >
          {currentIdx === questions.length - 1 ? 'Review All Answers' : 'Save & Next Question'}
          <ChevronRight size={20} />
        </button>
      </footer>
      
      {/* Confirmation Modal */}
      {isFinishing && (
        <div className="fixed inset-0 z-[400] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white rounded-[40px] p-12 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-200 text-center border border-white/20">
            <div className="w-24 h-24 bg-[#9A0002]/10 text-[#9A0002] rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <CheckSquare size={48} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Ready to submit?</h2>
            <p className="text-slate-500 mb-10 leading-relaxed font-medium">
              You've answered <span className="text-[#9A0002] font-bold">{Object.keys(answers).length}</span> of {questions.length} questions.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setIsFinishing(false)} className="py-5 rounded-2xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all">Go Back</button>
              <button onClick={handleFinish} className="py-5 rounded-2xl bg-[#9A0002] text-white font-bold hover:bg-[#7A0002] shadow-xl shadow-[#9A0002]/20 transition-all active:scale-95">Submit Test</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestEngine;
