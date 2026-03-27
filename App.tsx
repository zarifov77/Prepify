
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import ForgotPassword from './components/ForgotPassword';
import AdminDashboard from './components/AdminDashboard';
import TestEngine from './components/TestEngine';
import TestReview from './components/TestReview';
import About from './components/About';
import HomeDashboard from './components/HomeDashboard';

export interface ExamPreference {
  type: 'SAT' | 'IELTS' | 'Both';
  satDate?: string;
  ieltsDate?: string;
  satTarget?: number;
  ieltsTarget?: number;
}

export interface StudyPlanWeek {
  weekNumber: number;
  theme: string;
  tasks: string[];
}

export interface StudyPlanData {
  title: string;
  overview: string;
  weeks: StudyPlanWeek[];
  generatedAt: string;
}

export interface ScoreHistoryEntry {
  score: number;
  date: string;
  testId: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockedAt?: string;
}

export interface UserData {
  email: string;
  name: string;
  lastSatScore: number | null;
  questionsSolved: number;
  totalCorrect: number;
  studyTimeSeconds: number;
  scoreHistory: ScoreHistoryEntry[];
  points: number;
  streak: number;
  badges: Badge[];
  completedTaskIds: string[];
  plan?: string;
  signupDate?: string;
  preferences?: ExamPreference;
  studyPlan?: StudyPlanData;
}

export interface AboutProps {
  onLearnDiagnostic: () => void;
  onLearnProgress: () => void;
  onLearnFeedback: () => void;
}

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'login' | 'dashboard' | 'home-dashboard' | 'forgot-password' | 'admin' | 'test-session' | 'test-review' | 'about' | 'diagnostic' | 'progress' | 'feedback'>('landing');
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTestId, setActiveTestId] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<any>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return localStorage.getItem('prepify_theme') as 'light' | 'dark' || 'light';
    const [view, setView] = useState<'home' | 'about' | 'diagnostic' | 'progress' | 'feedback'>('home');
  });

  const renderView = () => {
    switch (view) {
      case 'home': return <Hero />;
      case 'about': return (
        <About
          onLearnDiagnostic={() => setView('diagnostic')}
          onLearnProgress={() => setView('progress')}
          onLearnFeedback={() => setView('feedback')}
        />
      );
      // PASS THE ONBACK PROP HERE TO FIX THE ERRORS
      case 'diagnostic': return <DiagnosticInfo onBack={() => setView('about')} />;
      case 'progress': return <ProgressInfo onBack={() => setView('about')} />;
      case 'feedback': return <FeedbackInfo onBack={() => setView('about')} />;
      default: return <Hero />;
    }
  };

  const InfoLayout = ({ title, children, onBack }: { title: string, children: React.ReactNode, onBack: () => void }) => (
    <div className="min-h-screen bg-[#EFE6DE] pt-32 px-10">
      <div className="max-w-3xl mx-auto">
        <button onClick={onBack} className="text-[#9A0002] font-black mb-8 uppercase tracking-tighter">← Back to About</button>
        <h1 className="text-6xl font-black mb-10 tracking-tighter uppercase italic">{title}</h1>
        <div className="text-xl leading-relaxed text-[#1A0808] opacity-80 font-medium">{children}</div>
      </div>
    </div>
  );

  const DiagnosticInfo = ({ onBack }: { onBack: () => void }) => (
    <InfoLayout title="Diagnostic Engine" onBack={onBack}>
      Our adaptive algorithm replicates the official multi-stage routing used in the Digital SAT and IELTS.
    </InfoLayout>
  );

  const ProgressInfo = ({ onBack }: { onBack: () => void }) => (
    <InfoLayout title="Progress Tracking" onBack={onBack}>
      Track score improvements, time management, and topic mastery to peak exactly on test day.
    </InfoLayout>
  );

  const FeedbackInfo = ({ onBack }: { onBack: () => void }) => (
    <InfoLayout title="AI Feedback" onBack={onBack}>
      AI-driven feedback on IELTS Writing and SAT Math to help you target top-tier universities.
    </InfoLayout>
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('prepify_theme', theme);
  }, [theme]);

  useEffect(() => {
    const savedSession = localStorage.getItem('prepify_session');
    if (savedSession) {
      setUser(JSON.parse(savedSession));
    }
  }, []);

  useEffect(() => {
    let interval: number;
    if (view === 'dashboard' && user) {
      interval = window.setInterval(() => {
        setUser(prev => {
          if (!prev) return null;
          const updated = { ...prev, studyTimeSeconds: prev.studyTimeSeconds + 1 };
          // Optimization: Only save to disk every 10 seconds to prevent blocking the main thread
          if (updated.studyTimeSeconds % 10 === 0) {
            localStorage.setItem('prepify_session', JSON.stringify(updated));
          }
          return updated;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [view, !!user]);

  const handleUpdateUser = (updatedUser: UserData) => {
    setUser(updatedUser);
    localStorage.setItem('prepify_session', JSON.stringify(updatedUser));
    const registry = JSON.parse(localStorage.getItem('prepify_users_registry') || '[]');
    const idx = registry.findIndex((u: any) => u.email === updatedUser.email);
    if (idx !== -1) {
      registry[idx] = { ...registry[idx], ...updatedUser };
      localStorage.setItem('prepify_users_registry', JSON.stringify(registry));
    }
  };

  const handleLoginSuccess = (userData: UserData) => {
    const enrichedUser: UserData = {
      ...userData,
      totalCorrect: userData.totalCorrect || 0,
      scoreHistory: userData.scoreHistory || [],
      points: userData.points || 0,
      streak: userData.streak || 1,
      badges: userData.badges || [],
      completedTaskIds: userData.completedTaskIds || []
    };
    setUser(enrichedUser);
    localStorage.setItem('prepify_session', JSON.stringify(enrichedUser));
    setView('home-dashboard ');
  };

  const handleLogout = () => {
    localStorage.removeItem('prepify_session');
    setUser(null);
    setView('landing');
  };

  const goHome = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startTest = (id: string) => {
    setActiveTestId(id);
    setView('test-session');
  };

  const completeTest = (result: any) => {
    setLastResult(result);
    if (user) {
      const historyEntry: ScoreHistoryEntry = {
        score: result.totalScore,
        date: new Date().toISOString(),
        testId: result.testId
      };

      const updated = {
        ...user,
        lastSatScore: result.totalScore,
        questionsSolved: user.questionsSolved + result.questionsSolved,
        totalCorrect: (user.totalCorrect || 0) + result.correctCount,
        scoreHistory: [...(user.scoreHistory || []), historyEntry],
        points: (user.points || 0) + (result.correctCount * 10) + 100 // Bonus for completing test
      };
      handleUpdateUser(updated);
    }
    setView('test-review');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  if (view === 'login') {
    return (
      <Login
        onBack={goHome}
        onLogin={handleLoginSuccess}
        onForgotPassword={() => setView('forgot-password')}
        onGoHome={goHome}
        theme={theme}
      />
    );
  }

  if (view === 'forgot-password') {
    return <ForgotPassword onBack={() => setView('login')} onGoHome={goHome} />;
  }

  if (view === 'admin') {
    return <AdminDashboard onBack={goHome} onGoHome={goHome} />;
  }

  if (view === 'test-session' && activeTestId) {
    return (
      <TestEngine
        testId={activeTestId}
        userPlan={user?.plan || 'Free'}
        onComplete={completeTest}
        onCancel={() => setView('dashboard')}
      />
    );
  }

  if (view === 'test-review' && lastResult) {
    return <TestReview result={lastResult} onBack={() => setView('dashboard')} />;
  }

  if (view === 'about') {
    return (
      <div className="relative min-h-screen bg-[#EFE6DE]">
        <Header user={user} onStart={() => setView('login')} onLogout={handleLogout} onDashboard={() => setView('dashboard')} onGoHome={goHome} theme={theme} onToggleTheme={toggleTheme} />
        <main className="pt-20">
          <About
            onLearnDiagnostic={() => setView('diagnostic')}
            onLearnProgress={() => setView('progress')}
            onLearnFeedback={() => setView('feedback')}
          />
        </main>
        <Footer onAdmin={() => setView('admin')} onGoHome={goHome} onAbout={() => setView('about')} />
      </div>
    );
  }

  if (view === 'home-dashboard' && user) {
    return (
      <HomeDashboard
        userData={user}
        onUpdateUser={handleUpdateUser}
        onGoHome={goHome}
        onStartTest={startTest}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  if (view === 'diagnostic') return <DiagnosticInfo onBack={() => setView('about')} />;
  if (view === 'progress') return <ProgressInfo onBack={() => setView('about')} />;
  if (view === 'feedback') return <FeedbackInfo onBack={() => setView('about')} />;
  if (view === 'dashboard' && user) {
    return (
      <Dashboard
        onLogout={handleLogout}
        userData={user}
        onUpdateUser={handleUpdateUser}
        onBack={goHome}
        onGoHome={goHome}
        onStartTest={startTest}
        theme={theme}   
        onToggleTheme={toggleTheme}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-[#EFE6DE]">
      <Header
        user={user}
        onStart={() => setView('login')}
        onLogout={handleLogout}
        onDashboard={() => setView('dashboard')}
        onGoHome={goHome}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main>
        <div id="home">
          <Hero onStart={() => setView('login')} user={user} onDashboard={() => setView('dashboard')} />
        </div>
        <div id="features">
          <Features />
        </div>
        <div id="pricing">
          <Pricing />
        </div>
        <div id="faq">
          <FAQ />
        </div>
      </main>
      <Footer
        onAdmin={() => setView('admin')}
        onGoHome={goHome}
        onAbout={() => {
          setView('about');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
};

export default App;
