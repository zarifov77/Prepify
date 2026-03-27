import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard, BookOpen, FileText, Type, Map, Trophy,
  BarChart3, LogOut, Sun, Moon, RefreshCw, Zap, Flame,
  Target, Clock, CheckCircle, AlertCircle, Loader2
} from 'lucide-react';
import { UserData, ExamPreference } from '../App';
import PracticePapers from './PracticePapers';
import StudyPlan from './StudyPlan';
import StatsView from './StatsView';
import LeaderboardView from './LeaderboardView';

interface DashboardProps {
  onLogout: () => void;
  userData: UserData;
  onUpdateUser: (user: UserData) => void;
  onBack: () => void;
  onGoHome: () => void;
  onStartTest: (id: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

type ExamMode = 'sat' | 'ielts';
type NavTab = 'Overview' | 'Question Bank' | 'Practice Tests' | 'Vocab' | 'Study Plan' | 'Leaderboard' | 'My Stats';

const SAT_NAV: NavTab[] = ['Question Bank', 'Practice Tests', 'Vocab'];
const IELTS_NAV: NavTab[] = ['Question Bank', 'Practice Tests', 'Vocab'];

const SAT_PLAN = [
  { task: 'SAT Math: Linear equations (20 q)', done: true,  badge: 'Done · +80 XP',      bc: 'rgba(74,222,128,0.12)', btc: '#16a34a' },
  { task: 'SAT Reading: Passage inference (15 q)', done: false, badge: '15 min · +60 XP', bc: 'rgba(34,211,238,0.1)',  btc: '#0891b2' },
  { task: 'Vocab: Academic word set B (30 words)', done: false, badge: '10 min · +40 XP', bc: 'rgba(168,85,247,0.1)', btc: '#7c3aed' },
  { task: 'Full diagnostic: Math Module 2',        done: false, badge: '35 min · +150 XP', bc: 'rgba(255,107,53,0.1)', btc: '#d4521a' },
];

const IELTS_PLAN = [
  { task: 'Reading: Academic passage (1 full set)', done: true,  badge: 'Done · +80 XP',     bc: 'rgba(74,222,128,0.12)', btc: '#16a34a' },
  { task: 'Writing Task 2: Opinion essay (250 w)',  done: false, badge: '40 min · +100 XP',  bc: 'rgba(34,211,238,0.1)',  btc: '#0891b2' },
  { task: 'Listening: Section 3 & 4 practice',     done: false, badge: '20 min · +60 XP',   bc: 'rgba(168,85,247,0.1)', btc: '#7c3aed' },
  { task: 'Speaking: Cue card mock (Part 2)',       done: false, badge: '15 min · +50 XP',   bc: 'rgba(255,107,53,0.1)', btc: '#d4521a' },
];

const SAT_ACTIVITY = [
  { color: '#16a34a', text: 'Completed Math: Quadratics set',       xp: '+80 XP',  time: '2h ago'    },
  { color: '#0891b2', text: 'Practice Test #4 — 1380 scored',       xp: '+200 XP', time: 'Yesterday'  },
  { color: '#7c3aed', text: 'Vocab set A — 28/30 correct',          xp: '+40 XP',  time: 'Yesterday'  },
  { color: '#d4521a', text: '14-day streak badge unlocked 🔥',      xp: '+100 XP', time: '2d ago'     },
  { color: '#d97706', text: 'Reading: Evidence questions — 88%',    xp: '+60 XP',  time: '2d ago'     },
];

const IELTS_ACTIVITY = [
  { color: '#16a34a', text: 'Reading Test 5 — Band 7.5',            xp: '+90 XP',  time: '3h ago'    },
  { color: '#0891b2', text: 'Writing Task 2 feedback received',     xp: '+80 XP',  time: 'Yesterday'  },
  { color: '#7c3aed', text: 'Listening mock — 32/40 correct',       xp: '+60 XP',  time: 'Yesterday'  },
  { color: '#d4521a', text: '14-day streak badge unlocked 🔥',      xp: '+100 XP', time: '2d ago'     },
  { color: '#d97706', text: 'Vocab: Academic word list A done',     xp: '+40 XP',  time: '2d ago'     },
];

// SAT exam dates 2026
const SAT_TARGET  = new Date('2026-05-02T09:00:00');
const IELTS_TARGET = new Date('2026-06-13T09:00:00');

function useCountdown(target: Date) {
  const calc = () => {
    const diff = +target - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

function pad(n: number) { return String(n).padStart(2, '0'); }

const Dashboard: React.FC<DashboardProps> = ({
  onLogout, userData, onUpdateUser, onBack, onGoHome, onStartTest, theme, onToggleTheme
}) => {
  const [activeTab, setActiveTab]   = useState<NavTab>('Overview');
  const [examMode, setExamMode]     = useState<ExamMode>('sat');
  const [showLogout, setShowLogout] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [satPlan, setSatPlan]       = useState(SAT_PLAN.map(t => ({ ...t })));
  const [ieltsPlan, setIeltsPlan]   = useState(IELTS_PLAN.map(t => ({ ...t })));
  const [setupStep, setSetupStep]   = useState(userData.preferences ? 0 : 1);
  const [setupData, setSetupData]   = useState<Partial<ExamPreference>>(userData.preferences || {});

  const satCountdown   = useCountdown(SAT_TARGET);
  const ieltsCountdown = useCountdown(IELTS_TARGET);
  const countdown      = examMode === 'sat' ? satCountdown : ieltsCountdown;

  const isDark = theme === 'dark';

  // ── colours ──────────────────────────────────────────────
  const c = {
    bg:       isDark ? '#0f0f13'              : '#f2efe9',
    surface:  isDark ? '#1a1a24'              : '#ffffff',
    surface2: isDark ? '#22222e'              : '#ece8e1',
    border:   isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)',
    text:     isDark ? '#f0eff6'              : '#1a1825',
    navText:  isDark ? '#c4c3d4'              : '#6b6a7e',   // ← FIXED: visible in dark
    muted:    isDark ? '#8b8a9e'              : '#7a7890',
    accent:   isDark ? '#ff6b35'              : '#d4521a',
    accent2:  isDark ? '#a855f7'              : '#7c3aed',
    accent3:  isDark ? '#22d3ee'              : '#0891b2',
    accent4:  isDark ? '#4ade80'              : '#16a34a',
    gold:     isDark ? '#fbbf24'              : '#d97706',
  };

  const prefs = userData.preferences;
  const dreamScore = examMode === 'sat'
    ? (prefs?.satTarget  ?? '—')
    : (prefs?.ieltsTarget ?? '—');
  const currentScore = examMode === 'sat'
    ? (userData.lastSatScore ?? '—')
    : '7.0';
  const maxScore  = examMode === 'sat' ? 1600 : 9;
  const pct = examMode === 'sat'
    ? (userData.lastSatScore && prefs?.satTarget
        ? Math.round((userData.lastSatScore / prefs.satTarget) * 100)
        : 72)
    : 50;
  const ringCirc  = 163;
  const ringOffset = ringCirc - (ringCirc * pct / 100);

  const plan    = examMode === 'sat' ? satPlan    : ieltsPlan;
  const setPlan = examMode === 'sat' ? setSatPlan : setIeltsPlan;
  const activity = examMode === 'sat' ? SAT_ACTIVITY : IELTS_ACTIVITY;

  const stats = examMode === 'sat'
    ? [
        { icon: '📚', val: userData.questionsSolved, label: 'Questions solved', delta: '+23 today',       color: c.accent,  bg: 'rgba(255,107,53,0.1)' },
        { icon: '✓',  val: `${userData.questionsSolved ? Math.round((userData.totalCorrect / userData.questionsSolved) * 100) : 76}%`, label: 'Accuracy', delta: '+4% this week', color: c.accent4, bg: 'rgba(74,222,128,0.1)' },
        { icon: '⏱',  val: `${Math.floor(userData.studyTimeSeconds / 3600)}h`, label: 'Study time', delta: '+2.5h this week', color: c.accent3, bg: 'rgba(34,211,238,0.1)' },
        { icon: '🎯', val: userData.lastSatScore ?? '—', label: 'Latest SAT score', delta: '+60 from last', color: c.accent2, bg: 'rgba(168,85,247,0.1)' },
      ]
    : [
        { icon: '📖', val: '312',  label: 'Passages read',      delta: '+8 today',         color: c.accent,  bg: 'rgba(255,107,53,0.1)' },
        { icon: '✓',  val: '71%',  label: 'Accuracy',           delta: '+2% this week',    color: c.accent4, bg: 'rgba(74,222,128,0.1)' },
        { icon: '⏱',  val: '38h',  label: 'Study time',         delta: '+3h this week',    color: c.accent3, bg: 'rgba(34,211,238,0.1)' },
        { icon: '🎯', val: '7.0',  label: 'Latest band score',  delta: '+0.5 from last',   color: c.accent2, bg: 'rgba(168,85,247,0.1)' },
      ];

  const topbarCd = `${countdown.d}d ${pad(countdown.h)}h ${pad(countdown.m)}m ${pad(countdown.s)}s`;

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await new Promise(r => setTimeout(r, 800));
    localStorage.removeItem('prepify_session');
    onLogout();
  };

  // ── setup flow ────────────────────────────────────────────
  if (setupStep > 0) {
    return (
      <div style={{ position: 'fixed', inset: 0, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, zIndex: 200 }}>
        <div style={{ background: c.surface, borderRadius: 32, padding: 48, maxWidth: 420, width: '100%', border: `1px solid ${c.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 32 }}>
            {[1,2,3].map(s => (
              <div key={s} style={{ height: 4, width: 48, borderRadius: 2, background: setupStep >= s ? c.accent : c.border, transition: 'background 0.3s' }} />
            ))}
          </div>

          {setupStep === 1 && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🎯</div>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 700, color: c.text, marginBottom: 8 }}>Choose your goal</h2>
              <p style={{ color: c.muted, fontSize: 14, marginBottom: 28 }}>We'll personalise your dashboard for you.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(['SAT', 'IELTS', 'Both'] as const).map(opt => (
                  <button key={opt} onClick={() => { setSetupData({ ...setupData, type: opt }); setSetupStep(2); }}
                    style={{ padding: '14px 20px', borderRadius: 14, border: `1px solid ${c.border}`, background: c.surface2, color: c.text, fontSize: 14, fontWeight: 700, cursor: 'pointer', textAlign: 'left', display: 'flex', justifyContent: 'space-between', fontFamily: 'Nunito, sans-serif' }}>
                    {opt} <span style={{ color: c.muted }}>→</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {setupStep === 2 && (
            <div>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: c.text, marginBottom: 6 }}>Set your exam dates</h2>
              <p style={{ color: c.muted, fontSize: 13, marginBottom: 24 }}>We'll count down to the big day.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {(setupData.type === 'SAT' || setupData.type === 'Both') && (
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>SAT Exam Date</label>
                    <input type="date" value={setupData.satDate ?? ''} onChange={e => setSetupData({ ...setupData, satDate: e.target.value })}
                      style={{ width: '100%', background: c.surface2, border: `1px solid ${c.border}`, borderRadius: 12, padding: '12px 14px', color: c.text, fontSize: 14, outline: 'none', fontFamily: 'Nunito, sans-serif' }} />
                  </div>
                )}
                {(setupData.type === 'IELTS' || setupData.type === 'Both') && (
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>IELTS Exam Date</label>
                    <input type="date" value={setupData.ieltsDate ?? ''} onChange={e => setSetupData({ ...setupData, ieltsDate: e.target.value })}
                      style={{ width: '100%', background: c.surface2, border: `1px solid ${c.border}`, borderRadius: 12, padding: '12px 14px', color: c.text, fontSize: 14, outline: 'none', fontFamily: 'Nunito, sans-serif' }} />
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
                <button onClick={() => setSetupStep(1)} style={{ flex: 1, padding: 14, borderRadius: 12, border: `1px solid ${c.border}`, background: c.surface2, color: c.muted, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito, sans-serif' }}>Back</button>
                <button onClick={() => setSetupStep(3)} style={{ flex: 2, padding: 14, borderRadius: 12, border: 'none', background: c.accent, color: '#fff', fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito, sans-serif' }}>Next →</button>
              </div>
            </div>
          )}

          {setupStep === 3 && (
            <div>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: c.text, marginBottom: 6 }}>Set your target score</h2>
              <p style={{ color: c.muted, fontSize: 13, marginBottom: 24 }}>Your dream score will show on the dashboard.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {(setupData.type === 'SAT' || setupData.type === 'Both') && (
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>SAT Target (400–1600)</label>
                    <input type="number" placeholder="1550" value={setupData.satTarget ?? ''} onChange={e => setSetupData({ ...setupData, satTarget: Math.min(1600, parseInt(e.target.value) || 0) })}
                      style={{ width: '100%', background: c.surface2, border: `1px solid ${c.border}`, borderRadius: 12, padding: '12px 14px', color: c.text, fontSize: 14, outline: 'none', fontFamily: 'Nunito, sans-serif' }} />
                  </div>
                )}
                {(setupData.type === 'IELTS' || setupData.type === 'Both') && (
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>IELTS Target (0–9.0)</label>
                    <input type="number" step="0.5" placeholder="8.5" value={setupData.ieltsTarget ?? ''} onChange={e => setSetupData({ ...setupData, ieltsTarget: Math.min(9, parseFloat(e.target.value) || 0) })}
                      style={{ width: '100%', background: c.surface2, border: `1px solid ${c.border}`, borderRadius: 12, padding: '12px 14px', color: c.text, fontSize: 14, outline: 'none', fontFamily: 'Nunito, sans-serif' }} />
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
                <button onClick={() => setSetupStep(2)} style={{ flex: 1, padding: 14, borderRadius: 12, border: `1px solid ${c.border}`, background: c.surface2, color: c.muted, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito, sans-serif' }}>Back</button>
                <button onClick={() => { onUpdateUser({ ...userData, preferences: setupData as ExamPreference }); setSetupStep(0); }}
                  style={{ flex: 2, padding: 14, borderRadius: 12, border: 'none', background: c.accent, color: '#fff', fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito, sans-serif' }}>Let's go 🚀</button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── nav items ─────────────────────────────────────────────
  const navGroups = [
    {
      label: 'Home',
      items: [{ icon: <LayoutDashboard size={14} />, label: 'Overview' as NavTab }],
    },
    {
      label: 'Practice',
      items: [
        { icon: <BookOpen size={14} />,  label: (examMode === 'sat' ? 'Question Bank' : 'Question Bank') as NavTab },
        { icon: <FileText size={14} />,  label: 'Practice Tests' as NavTab },
        { icon: <Type size={14} />,      label: 'Vocab' as NavTab },
      ],
    },
    {
      label: 'Strategy',
      items: [
        { icon: <Map size={14} />,     label: 'Study Plan' as NavTab },
        { icon: <Trophy size={14} />,  label: 'Leaderboard' as NavTab },
      ],
    },
    {
      label: 'Progress',
      items: [{ icon: <BarChart3 size={14} />, label: 'My Stats' as NavTab }],
    },
  ];

  // ── render main content ───────────────────────────────────
  const renderContent = () => {
    if (activeTab === 'Study Plan')    return <StudyPlan userData={userData} onUpdateUser={onUpdateUser} />;
    if (activeTab === 'My Stats')      return <StatsView user={userData} />;
    if (activeTab === 'Leaderboard')   return <LeaderboardView user={userData} />;
    if (activeTab !== 'Overview')      return <PracticePapers category={activeTab} onStartTest={onStartTest} />;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* DREAM BANNER */}
        <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 14, padding: '18px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: 200, height: '100%', background: `radial-gradient(ellipse at right, ${isDark ? 'rgba(255,107,53,0.08)' : 'rgba(212,82,26,0.05)'}, transparent 70%)`, pointerEvents: 'none' }} />
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 4 }}>Dream Score</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 38, fontWeight: 700, color: c.text, letterSpacing: -2, lineHeight: 1 }}>
              {dreamScore} <span style={{ fontSize: 13, color: c.muted, fontWeight: 500, letterSpacing: 0 }}>/ {maxScore}</span>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3, background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.2)', borderRadius: 5, padding: '2px 8px', fontSize: 10, fontWeight: 700, color: c.accent4, marginTop: 6 }}>
              ✦ Current: {currentScore} · {examMode === 'sat' ? `+${prefs?.satTarget && userData.lastSatScore ? prefs.satTarget - userData.lastSatScore : 170} to go` : '+1.5 to go'}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
            <div style={{ position: 'relative', width: 68, height: 68 }}>
              <svg width="68" height="68" viewBox="0 0 68 68">
                <circle cx="34" cy="34" r="26" fill="none" stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'} strokeWidth="7" />
                <circle cx="34" cy="34" r="26" fill="none" stroke={c.accent} strokeWidth="7" strokeLinecap="round"
                  strokeDasharray={ringCirc} strokeDashoffset={ringOffset} transform="rotate(-90 34 34)" style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: c.text }}>{pct}%</div>
                <div style={{ fontSize: 7, fontWeight: 700, color: c.muted, textTransform: 'uppercase' }}>there</div>
              </div>
            </div>
            <button onClick={() => onStartTest('101')}
              style={{ background: c.accent, color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontSize: 11, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito, sans-serif' }}>
              Start ↗
            </button>
          </div>
        </div>

        {/* STATS ROW */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: 13 }}>
              <div style={{ width: 26, height: 26, borderRadius: 6, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, marginBottom: 7 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 19, fontWeight: 700, color: c.text, letterSpacing: -0.3 }}>{s.val}</div>
              <div style={{ fontSize: 9, color: c.muted, fontWeight: 600, marginTop: 1 }}>{s.label}</div>
              <div style={{ fontSize: 9, fontWeight: 700, color: c.accent4, marginTop: 2 }}>{s.delta}</div>
            </div>
          ))}
        </div>

        {/* CHART + COUNTDOWN */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {/* Score chart placeholder */}
          <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 13, padding: 15 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12 }}>
              {examMode === 'sat' ? 'Score progress — SAT' : 'Band score — IELTS'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(examMode === 'sat'
                ? [['Sep','1180'],['Oct','1240'],['Nov','1280'],['Dec','1300'],['Jan','1340'],['Feb','1380'],['Mar','1380']]
                : [['Sep','5.5'],['Oct','6.0'],['Nov','6.0'],['Dec','6.5'],['Jan','6.5'],['Feb','7.0'],['Mar','7.0']]
              ).map(([month, score], i, arr) => {
                const max = examMode === 'sat' ? 1600 : 9;
                const min = examMode === 'sat' ? 1000 : 4;
                const w = ((parseFloat(score) - min) / (max - min)) * 100;
                return (
                  <div key={month} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 24, fontSize: 9, color: c.muted, fontWeight: 600 }}>{month}</div>
                    <div style={{ flex: 1, height: 6, background: c.surface2, borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${w}%`, background: i === arr.length - 1 ? c.accent : c.accent2, borderRadius: 3, opacity: i === arr.length - 1 ? 1 : 0.6, transition: 'width 0.5s' }} />
                    </div>
                    <div style={{ width: 32, fontSize: 9, fontWeight: 700, color: c.text, textAlign: 'right' }}>{score}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 9, color: c.muted, fontWeight: 600 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: c.accent }} /> Current
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 9, color: c.muted, fontWeight: 600 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: c.accent2, opacity: 0.6 }} /> Previous
              </div>
            </div>
          </div>

          {/* Countdown + badges */}
          <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 13, padding: 15 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>
              Countdown — {examMode === 'sat' ? 'SAT' : 'IELTS'} exam
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6, marginBottom: 14 }}>
              {[['d','Days'],['h','Hrs'],['m','Mins'],['s','Secs']].map(([key, label]) => (
                <div key={key} style={{ background: c.surface2, borderRadius: 8, padding: '8px 4px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 19, fontWeight: 700, color: c.text }}>
                    {pad(countdown[key as keyof typeof countdown])}
                  </div>
                  <div style={{ fontSize: 7, color: c.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 9, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 8 }}>Badges</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[['🔥','14-day streak',1],['🎯','First 1300+',1],['⚡','Speed solver',1],['👑','Top scorer',0.3]].map(([icon, name, opacity]) => (
                <div key={name as string} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, background: c.surface2, borderRadius: 8, padding: '7px 9px', minWidth: 44, opacity: opacity as number }}>
                  <div style={{ fontSize: 14 }}>{icon}</div>
                  <div style={{ fontSize: 7, color: c.muted, fontWeight: 700, textAlign: 'center' }}>{name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PLANNER + ACTIVITY */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {/* Planner */}
          <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 13, padding: 15 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12 }}>AI Study Planner — Today</div>
            {plan.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, padding: '7px 0', borderBottom: i < plan.length - 1 ? `1px solid ${c.border}` : 'none' }}>
                <div onClick={() => setPlan(prev => prev.map((p, j) => j === i ? { ...p, done: !p.done } : p))}
                  style={{ width: 15, height: 15, borderRadius: 4, border: `2px solid ${item.done ? c.accent4 : c.border}`, background: item.done ? c.accent4 : 'transparent', flexShrink: 0, marginTop: 2, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#fff', transition: 'all 0.15s' }}>
                  {item.done ? '✓' : ''}
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: item.done ? c.muted : c.text, textDecoration: item.done ? 'line-through' : 'none' }}>{item.task}</div>
                  <div style={{ marginTop: 2 }}>
                    <span style={{ display: 'inline-flex', padding: '1px 6px', borderRadius: 3, fontSize: 9, fontWeight: 700, background: item.bc, color: item.btc }}>{item.badge}</span>
                  </div>
                </div>
              </div>
            ))}
            <button style={{ marginTop: 10, width: '100%', padding: 8, background: `rgba(168,85,247,0.1)`, border: `1px solid rgba(168,85,247,0.2)`, borderRadius: 7, color: c.accent2, fontSize: 10, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito, sans-serif' }}>
              ✦ Regenerate with AI ↗
            </button>
          </div>

          {/* Activity */}
          <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 13, padding: 15 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12 }}>Recent Activity</div>
            {activity.map((a, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 0', borderBottom: i < activity.length - 1 ? `1px solid ${c.border}` : 'none' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: a.color, flexShrink: 0 }} />
                <div style={{ fontSize: 11, fontWeight: 600, color: c.text, flex: 1, lineHeight: 1.3 }}>{a.text}</div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                  <div style={{ fontSize: 10, fontWeight: 800, color: c.accent4 }}>{a.xp}</div>
                  <div style={{ fontSize: 9, color: c.muted, fontWeight: 600 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: c.bg, color: c.text, overflow: 'hidden', fontFamily: 'Nunito, sans-serif', transition: 'background 0.3s, color 0.3s' }}>

      {/* ── SIDEBAR ── */}
      <aside style={{ width: 230, background: c.surface, borderRight: `1px solid ${c.border}`, display: 'flex', flexDirection: 'column', flexShrink: 0, transition: 'background 0.3s', overflow: 'hidden' }}>

        {/* Logo */}
        <div style={{ padding: '18px 18px 14px', borderBottom: `1px solid ${c.border}` }}>
          <button onClick={onGoHome} style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700, color: c.accent, background: 'none', border: 'none', cursor: 'pointer', padding: 0, letterSpacing: -0.5 }}>
            PREP<span style={{ color: c.text }}>IFY</span>
          </button>
        </div>

        {/* SAT / IELTS tabs */}
        <div style={{ display: 'flex', padding: '0 18px', borderBottom: `1px solid ${c.border}` }}>
          {(['sat', 'ielts'] as ExamMode[]).map(mode => (
            <button key={mode} onClick={() => setExamMode(mode)}
              style={{ flex: 1, padding: '10px 4px 9px', background: 'none', border: 'none', borderBottom: `2px solid ${examMode === mode ? c.accent : 'transparent'}`, marginBottom: -1, fontFamily: 'Nunito, sans-serif', fontSize: 11, fontWeight: 800, color: examMode === mode ? c.accent : c.navText, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.06em', transition: 'all 0.2s' }}>
              {mode === 'sat' ? 'SAT Prep' : 'IELTS Prep'}
            </button>
          ))}
        </div>

        {/* Nav */}
        <div style={{ flex: 1, padding: '12px 12px', overflowY: 'auto' }}>
          {navGroups.map(group => (
            <div key={group.label} style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: c.muted, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '10px 8px 4px' }}>{group.label}</div>
              {group.items.map(item => {
                const active = activeTab === item.label;
                return (
                  <button key={item.label} onClick={() => setActiveTab(item.label)}
                    style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 10px', width: '100%', background: active ? `rgba(255,107,53,0.1)` : 'none', border: 'none', borderRadius: 8, color: active ? c.accent : c.navText, fontSize: 12, fontWeight: 700, cursor: 'pointer', textAlign: 'left', fontFamily: 'Nunito, sans-serif', transition: 'all 0.15s' }}>
                    <span style={{ width: 18, height: 18, borderRadius: 4, background: active ? c.accent : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: active ? '#fff' : c.navText, flexShrink: 0, transition: 'all 0.2s' }}>
                      {item.icon}
                    </span>
                    {item.label}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ padding: '12px 18px', borderTop: `1px solid ${c.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11, color: '#fff', flexShrink: 0 }}>
              {userData.name.charAt(0)}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: c.text }}>{userData.name}</div>
              <div style={{ fontSize: 9, color: c.accent, fontWeight: 700, textTransform: 'uppercase' }}>{userData.plan ?? 'Free'}</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: c.muted, fontWeight: 700, marginBottom: 3 }}>
            <span>Level {Math.floor((userData.points ?? 0) / 1000) + 1}</span>
            <span>{(userData.points ?? 0).toLocaleString()} / {(Math.floor((userData.points ?? 0) / 1000) + 1) * 1000} XP</span>
          </div>
          <div style={{ background: c.surface2, borderRadius: 3, height: 5, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${((userData.points ?? 0) % 1000) / 10}%`, background: `linear-gradient(90deg, ${c.accent2}, #c084fc)`, borderRadius: 3, transition: 'width 0.4s' }} />
          </div>

          {/* Theme toggle */}
          <button onClick={onToggleTheme}
            style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, background: 'none', border: 'none', cursor: 'pointer', color: c.navText, fontFamily: 'Nunito, sans-serif', fontSize: 11, fontWeight: 700, padding: 0, width: '100%' }}>
            <div style={{ width: 32, height: 18, borderRadius: 9, background: c.surface2, border: `1px solid ${c.border}`, position: 'relative', flexShrink: 0 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: c.accent, position: 'absolute', top: 2, left: isDark ? 16 : 2, transition: 'left 0.2s' }} />
            </div>
            {isDark ? 'Dark mode' : 'Light mode'}
          </button>

          {/* Logout */}
          <button onClick={() => setShowLogout(true)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8, background: 'none', border: 'none', cursor: 'pointer', color: c.muted, fontFamily: 'Nunito, sans-serif', fontSize: 11, fontWeight: 700, padding: 0 }}>
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{ padding: '14px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: `${c.bg}cc`, backdropFilter: 'blur(12px)', borderBottom: `1px solid ${c.border}`, position: 'sticky', top: 0, zIndex: 10, flexWrap: 'wrap', gap: 8 }}>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 17, fontWeight: 700, color: c.text, letterSpacing: -0.3 }}>
            Hey <span style={{ color: c.accent }}>{userData.name}</span> —{' '}
            <span style={{ color: c.accent }}>{examMode === 'sat' ? 'crush that SAT 💪' : 'aim for that 8.5 band 🎯'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {/* oneprep-style live countdown in topbar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: c.surface, border: `1px solid ${c.border}`, borderRadius: 20, padding: '5px 12px', fontSize: 11, fontWeight: 800, color: c.text }}>
              ⏱ Next {examMode === 'sat' ? 'SAT' : 'IELTS'}: <span style={{ color: c.accent, marginLeft: 4 }}>{topbarCd}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)', borderRadius: 20, padding: '5px 11px', fontSize: 11, fontWeight: 800, color: c.gold }}>
              🔥 {userData.streak ?? 1} days
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.2)', borderRadius: 20, padding: '5px 11px', fontSize: 11, fontWeight: 800, color: c.accent2 }}>
              ⚡ {(userData.points ?? 0).toLocaleString()} XP
            </div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ padding: '18px 22px', flex: 1 }}>
          {renderContent()}
        </div>
      </main>

      {/* ── LOGOUT MODAL ── */}
      {showLogout && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ background: c.surface, borderRadius: 28, padding: 40, maxWidth: 320, width: '100%', textAlign: 'center', border: `1px solid ${c.border}` }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>👋</div>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700, color: c.text, marginBottom: 6 }}>Leave already?</h3>
            <p style={{ color: c.muted, fontSize: 13, marginBottom: 24 }}>Don't break that streak. Your dream score is waiting.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button onClick={() => setShowLogout(false)}
                style={{ padding: 12, borderRadius: 12, border: `1px solid ${c.border}`, background: c.surface2, color: c.text, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito, sans-serif', fontSize: 13 }}>Stay</button>
              <button onClick={handleLogout} disabled={isLoggingOut}
                style={{ padding: 12, borderRadius: 12, border: 'none', background: c.accent, color: '#fff', fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito, sans-serif', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                {isLoggingOut ? <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> : 'Sign out'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;