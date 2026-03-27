import React, { useState, useEffect, useCallback } from 'react';
import { UserData } from '../App';

interface HomeDashboardProps {
  userData: UserData;
  onUpdateUser: (user: UserData) => void;
  onGoHome: () => void;
  onStartTest: (id: string) => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

type ExamMode = 'sat' | 'ielts';

// ── colour tokens ─────────────────────────────────────────────────────────────
function useColors(theme: 'light' | 'dark') {
  const dark = theme === 'dark';
  return {
    bg:        dark ? '#111110' : '#f7f6f3',
    surface:   dark ? '#1c1b19' : '#ffffff',
    surface2:  dark ? '#252420' : '#f2f0ec',
    border:    dark ? '#2e2d2a' : '#e8e5e0',
    text:      dark ? '#f0ede8' : '#1a1816',
    muted:     dark ? '#8a8680' : '#7a7672',
    accent:    dark ? '#ff6b35' : '#c94a1a',
    accentBg:  dark ? '#2a1810' : '#fff2ee',
    green:     dark ? '#4ade80' : '#2d7d46',
    greenBg:   dark ? '#0d2018' : '#edf7f1',
    blue:      dark ? '#60a5fa' : '#1a5fa8',
    blueBg:    dark ? '#0d1a2a' : '#edf3fc',
    amber:     dark ? '#fbbf24' : '#92600a',
    amberBg:   dark ? '#221a08' : '#fdf6e7',
    purple:    dark ? '#c084fc' : '#5b3fa8',
    purpleBg:  dark ? '#1a1228' : '#f2effe',
    tagBg:     dark ? '#252420' : '#f0ede8',
  };
}

// ── countdown hook ────────────────────────────────────────────────────────────
function useCountdown(target: Date) {
  const calc = useCallback(() => {
    const diff = +target - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  }, [target]);

  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [calc]);
  return t;
}

function pad(n: number) { return String(n).padStart(2, '0'); }

// ── exam-specific data ────────────────────────────────────────────────────────
const SAT_DATA = {
  examLabel: 'SAT',
  cdTarget:  new Date('2026-05-02T09:00:00'),
  dream: 1550, curr: 1380, max: 1600,
  weekData: [8, 12, 15, 10, 18, 14, 6],
  tasks: [
    { name: 'SAT Math: Linear equations',  time: '20m', color: 'blue'   as const },
    { name: 'SAT Reading: Passage inference', time: '20m', color: 'blue' as const },
    { name: 'Vocab — 20 words',            time: '15m', color: 'amber'  as const },
  ],
  jumpLinks: ['Question Bank', 'Practice Tests'],
  breakdown: [
    { label: 'Math: Algebra',    val: 42, hex: '#1a5fa8' },
    { label: 'Reading: Evidence', val: 28, hex: '#c94a1a' },
    { label: 'Writing & Grammar', val: 13, hex: '#2d7d46' },
  ],
  achievements: [
    { label: 'Complete 25 questions',    done: true,  progress: null      },
    { label: 'Complete 100 questions',   done: true,  progress: null      },
    { label: 'Maintain a 3-day streak',  done: true,  progress: null      },
    { label: 'Complete 250 questions',   done: false, progress: '167 left'},
    { label: 'Maintain a 7-day streak',  done: false, progress: '4 days' },
    { label: 'Complete 500 questions',   done: false, progress: '417 left'},
    { label: 'Maintain a 14-day streak', done: false, progress: '10 days'},
    { label: 'Complete 1000 questions',  done: false, progress: '917 left'},
  ],
  stats: [
    { val: '847', label: 'Questions solved', delta: '+23 today'      },
    { val: '76%', label: 'Accuracy',         delta: '+4% this week'  },
    { val: '42h', label: 'Study time',        delta: '+2.5h this week'},
  ],
};

const IELTS_DATA = {
  examLabel: 'IELTS',
  cdTarget:  new Date('2026-06-13T09:00:00'),
  dream: 8.5, curr: 7.0, max: 9,
  weekData: [5, 8, 10, 7, 12, 9, 4],
  tasks: [
    { name: 'Reading: Academic passage',     time: '30m', color: 'blue'  as const },
    { name: 'Writing Task 2: Opinion essay', time: '40m', color: 'blue'  as const },
    { name: 'Vocab — 20 words',              time: '15m', color: 'amber' as const },
  ],
  jumpLinks: ['Reading Practice', 'Full-length Tests'],
  breakdown: [
    { label: 'Reading',   val: 24, hex: '#1a5fa8' },
    { label: 'Writing',   val: 18, hex: '#c94a1a' },
    { label: 'Listening', val: 13, hex: '#2d7d46' },
  ],
  achievements: [
    { label: 'Complete 25 passages',       done: true,  progress: null      },
    { label: 'Complete 50 passages',       done: true,  progress: null      },
    { label: 'Maintain a 3-day streak',    done: true,  progress: null      },
    { label: 'Complete 100 passages',      done: false, progress: '74 left' },
    { label: 'Score Band 7 on mock test',  done: false, progress: 'In progress'},
    { label: 'Maintain a 7-day streak',    done: false, progress: '4 days' },
    { label: 'Complete 5 writing tasks',   done: false, progress: '3 left' },
    { label: 'Maintain a 14-day streak',   done: false, progress: '10 days'},
  ],
  stats: [
    { val: '312', label: 'Passages read', delta: '+8 today'       },
    { val: '71%', label: 'Accuracy',      delta: '+2% this week'  },
    { val: '38h', label: 'Study time',    delta: '+3h this week'  },
  ],
};

// ── sub-components ────────────────────────────────────────────────────────────
const NavItem: React.FC<{
  icon: string; label: string; active?: boolean; badge?: string;
  c: ReturnType<typeof useColors>; onClick?: () => void;
}> = ({ icon, label, active, badge, c, onClick }) => (
  <button onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 9, padding: '7px 8px',
    borderRadius: 7, fontSize: 13, fontWeight: active ? 600 : 500,
    color: active ? c.accent : c.muted,
    background: active ? c.accentBg : 'transparent',
    border: 'none', width: '100%', textAlign: 'left',
    cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'all .15s',
  }}>
    <span style={{ fontSize: 14, flexShrink: 0 }}>{icon}</span>
    <span style={{ flex: 1 }}>{label}</span>
    {badge && (
      <span style={{ fontSize: 9, fontWeight: 700, background: c.accent, color: '#fff', padding: '1px 5px', borderRadius: 3 }}>
        {badge}
      </span>
    )}
  </button>
);

const MiniStat: React.FC<{ val: string; label: string; delta: string; c: ReturnType<typeof useColors> }> = ({ val, label, delta, c }) => (
  <div style={{ background: c.surface2, borderRadius: 8, padding: '10px 12px' }}>
    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 700, color: c.text }}>{val}</div>
    <div style={{ fontSize: 10, color: c.muted, marginTop: 1 }}>{label}</div>
    <div style={{ fontSize: 10, fontWeight: 600, color: c.green, marginTop: 2 }}>{delta}</div>
  </div>
);

// ── main component ────────────────────────────────────────────────────────────
const HomeDashboard: React.FC<HomeDashboardProps> = ({
  userData, onUpdateUser, onGoHome, onStartTest, onLogout, theme, onToggleTheme,
}) => {
  const [examMode, setExamMode] = useState<ExamMode>('sat');
  const [taskDone, setTaskDone] = useState([false, false, false]);
  const [showAnnounce, setShowAnnounce] = useState(true);
  const [activeNav, setActiveNav] = useState('Home');

  const c = useColors(theme);
  const data = examMode === 'sat' ? SAT_DATA : IELTS_DATA;
  const countdown = useCountdown(data.cdTarget);
  const cdStr = `${countdown.d}d ${pad(countdown.h)}h ${pad(countdown.m)}m ${pad(countdown.s)}s`;

  const weekTotal = data.weekData.reduce((a, b) => a + b, 0);
  const weekMax   = Math.max(...data.weekData);
  const pct       = Math.round((data.curr / data.dream) * 100);
  const ringCirc  = 138;
  const ringOff   = ringCirc - (ringCirc * Math.min(pct, 100) / 100);
  const doneCount = taskDone.filter(Boolean).length;
  const achDone   = data.achievements.filter(a => a.done).length;

  const card: React.CSSProperties = {
    background: c.surface, border: `1px solid ${c.border}`,
    borderRadius: 12, padding: 16, transition: 'background .25s',
  };

  const weekDayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', minHeight: '100vh', background: c.bg, color: c.text, fontFamily: 'Inter, sans-serif', transition: 'background .25s, color .25s' }}>

      {/* ── SIDEBAR ─────────────────────────────────────────── */}
      <aside style={{ background: c.surface, borderRight: `1px solid ${c.border}`, display: 'flex', flexDirection: 'column', transition: 'background .25s' }}>

        {/* Logo */}
        <div style={{ padding: '16px 16px 12px', borderBottom: `1px solid ${c.border}`, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: c.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13, fontFamily: "'Space Grotesk', sans-serif", flexShrink: 0 }}>P</div>
          <button onClick={onGoHome} style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 16, color: c.text, background: 'none', border: 'none', cursor: 'pointer', padding: 0, letterSpacing: -0.3 }}>
            PREP<span style={{ color: c.accent }}>IFY</span>
          </button>
        </div>

        {/* Exam switcher dropdown */}
        <div style={{ margin: '10px 12px', position: 'relative' }}>
          <select value={examMode} onChange={e => setExamMode(e.target.value as ExamMode)} style={{
            width: '100%', padding: '8px 28px 8px 12px', border: `1px solid ${c.border}`,
            borderRadius: 8, background: c.surface2, color: c.text,
            fontSize: 13, fontWeight: 600, fontFamily: 'Inter, sans-serif',
            cursor: 'pointer', appearance: 'none', outline: 'none',
          }}>
            <option value="sat">SAT Prep</option>
            <option value="ielts">IELTS Prep</option>
          </select>
          <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: c.muted, fontSize: 11 }}>▾</span>
        </div>

        {/* Nav */}
        <div style={{ padding: '4px 8px', flex: 1, overflowY: 'auto' }}>
          <NavItem icon="⌂" label="Home" active={activeNav === 'Home'} c={c} onClick={() => setActiveNav('Home')} />

          <div style={{ fontSize: 10, fontWeight: 600, color: c.muted, letterSpacing: '.08em', textTransform: 'uppercase', padding: '8px 8px 4px' }}>Practice</div>
          <NavItem icon="📖" label={data.jumpLinks[0]} active={activeNav === 'qb'} c={c} onClick={() => setActiveNav('qb')} />
          <NavItem icon="⚡" label="Question Rush" badge="New" c={c} onClick={() => setActiveNav('qr')} />
          <NavItem icon="📝" label={data.jumpLinks[1]} c={c} onClick={() => setActiveNav('pt')} />
          <NavItem icon="🔤" label="Vocab" c={c} onClick={() => setActiveNav('vocab')} />

          <div style={{ fontSize: 10, fontWeight: 600, color: c.muted, letterSpacing: '.08em', textTransform: 'uppercase', padding: '8px 8px 4px' }}>Progress</div>
          <NavItem icon="★"  label="Saved"           c={c} />
          <NavItem icon="✗"  label="Mistakes"         c={c} />
          <NavItem icon="📊" label="My Stats"         c={c} onClick={() => setActiveNav('stats')} />
          <NavItem icon="🎯" label="Score Predictor"  c={c} />
        </div>

        {/* User */}
        <div style={{ padding: '12px 16px', borderTop: `1px solid ${c.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: c.accent, color: '#fff', fontWeight: 700, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {userData.name.charAt(0)}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: c.text }}>{userData.name}</div>
              <div style={{ fontSize: 10, color: c.muted }}>{userData.plan ?? 'Free'} plan</div>
            </div>
            <button onClick={onLogout} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: c.muted, fontFamily: 'Inter, sans-serif' }}>↗</button>
          </div>
        </div>
      </aside>

      {/* ── MAIN ────────────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', background: c.bg }}>

        {/* Topbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 22px', borderBottom: `1px solid ${c.border}`, background: c.surface, position: 'sticky', top: 0, zIndex: 10, transition: 'background .25s', flexWrap: 'wrap', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: c.muted }}>
            📅 Next <span style={{ color: c.text, marginLeft: 3 }}>{data.examLabel}</span>:
            <span style={{ color: c.text, fontWeight: 700 }}>{cdStr}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            {/* Streak */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: c.amberBg, border: `1px solid ${c.border}`, borderRadius: 16, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: c.amber }}>
              🔥 {userData.streak ?? 14}
            </div>
            {/* XP */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: c.purpleBg, border: `1px solid ${c.border}`, borderRadius: 16, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: c.purple }}>
              ⚡ {(userData.points ?? 2340).toLocaleString()}
            </div>
            {/* Theme toggle */}
            <button onClick={onToggleTheme} style={{ width: 32, height: 32, borderRadius: '50%', border: `1px solid ${c.border}`, background: c.surface2, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 14, color: c.muted, transition: 'all .15s' }} title="Toggle theme">
              {theme === 'dark' ? '☀' : '☽'}
            </button>
            {/* Bell */}
            <button style={{ width: 32, height: 32, borderRadius: '50%', border: `1px solid ${c.border}`, background: c.surface2, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 14, color: c.muted }}>🔔</button>
            {/* Avatar */}
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: c.accent, color: '#fff', fontWeight: 700, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {userData.name.charAt(0)}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto', flex: 1 }}>

          {/* Announcement */}
          {showAnnounce && (
            <div style={{ background: c.blueBg, border: `1px solid ${c.blue}`, borderRadius: 8, padding: '9px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: c.blue, fontWeight: 500 }}>
              <span>🎉 &nbsp;We just added 10 new full-length exams! Question Rush is now live — try it today.</span>
              <button onClick={() => setShowAnnounce(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: c.blue, fontSize: 14, opacity: 0.6, marginLeft: 12 }}>✕</button>
            </div>
          )}

          {/* Row 1: 3 cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 14 }}>

            {/* Jump Back In */}
            <div style={card}>
              <div style={{ fontSize: 13, fontWeight: 600, color: c.text, marginBottom: 12 }}>Jump back in</div>
              {[
                { icon: '📖', title: data.jumpLinks[0], sub: 'Continue practicing', bg: c.blueBg   },
                { icon: '📝', title: data.jumpLinks[1], sub: 'Continue practicing', bg: c.accentBg },
                { icon: '👥', title: 'View Detailed Stats', sub: 'See your progress', bg: c.greenBg },
              ].map(item => (
                <div key={item.title} onClick={() => onStartTest('101')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 10px', border: `1px solid ${c.border}`, borderRadius: 8, cursor: 'pointer', marginBottom: 7, transition: 'border-color .15s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = c.accent)}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = c.border)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: c.text }}>{item.title}</div>
                      <div style={{ fontSize: 11, color: c.muted, marginTop: 1 }}>{item.sub}</div>
                    </div>
                  </div>
                  <span style={{ color: c.muted, fontSize: 14 }}>→</span>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div style={card}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: c.text }}>Achievements</div>
                <div style={{ fontSize: 11, color: c.muted }}>{achDone} / {data.achievements.length}</div>
              </div>
              {data.achievements.map((a, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '5px 0', borderBottom: i < data.achievements.length - 1 ? `1px solid ${c.border}` : 'none' }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, background: a.done ? c.greenBg : c.surface2, color: a.done ? c.green : c.muted }}>
                    {a.done ? '✓' : '○'}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: a.done ? c.text : c.muted, flex: 1, textDecoration: a.done ? 'none' : 'none' }}>{a.label}</div>
                  {a.progress && <div style={{ fontSize: 10, color: c.muted }}>{a.progress}</div>}
                </div>
              ))}
            </div>

            {/* Today's Tasks */}
            <div style={card}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: c.text }}>Today's tasks</div>
                <div style={{ fontSize: 11, color: c.muted }}>{doneCount} / {data.tasks.length} done</div>
              </div>
              {data.tasks.map((task, i) => (
                <div key={i} style={{ border: `1px solid ${task.color === 'blue' ? c.blue : c.amber}`, borderRadius: 8, padding: '9px 11px', marginBottom: 8, background: task.color === 'blue' ? c.blueBg : c.amberBg, opacity: taskDone[i] ? 0.5 : 1, transition: 'opacity .2s' }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: c.text, lineHeight: 1.4, textDecoration: taskDone[i] ? 'line-through' : 'none' }}>{task.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
                    <div style={{ fontSize: 11, color: c.muted }}>⏱ {task.time}</div>
                    <button onClick={() => setTaskDone(prev => prev.map((d, j) => j === i ? true : d))}
                      style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 5, border: `1px solid ${c.border}`, background: taskDone[i] ? c.greenBg : c.surface, color: taskDone[i] ? c.green : c.text, cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'all .15s' }}>
                      {taskDone[i] ? 'Done ✓' : 'Start'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: 2 cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14 }}>

            {/* Dream Score + Mini Stats */}
            <div style={card}>
              <div style={{ fontSize: 13, fontWeight: 600, color: c.text, marginBottom: 12 }}>Your progress</div>

              {/* Dream score ring */}
              <div style={{ background: c.accentBg, border: `1px solid ${c.accent}`, borderRadius: 10, padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 9, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 3 }}>Dream score</div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 700, color: c.accent, lineHeight: 1 }}>{data.dream}</div>
                  <div style={{ fontSize: 11, color: c.muted, marginTop: 3 }}>
                    Current: <strong style={{ color: c.text }}>{data.curr}</strong>
                    {' · '}
                    <span style={{ color: c.green, fontWeight: 600 }}>+{(data.dream - data.curr).toFixed(examMode === 'sat' ? 0 : 1)} to go</span>
                  </div>
                </div>
                <div style={{ position: 'relative', width: 54, height: 54, flexShrink: 0 }}>
                  <svg width="54" height="54" viewBox="0 0 54 54">
                    <circle cx="27" cy="27" r="22" fill="none" stroke={c.surface2} strokeWidth="6" />
                    <circle cx="27" cy="27" r="22" fill="none" stroke={c.accent} strokeWidth="6" strokeLinecap="round"
                      strokeDasharray={ringCirc} strokeDashoffset={ringOff} transform="rotate(-90 27 27)"
                      style={{ transition: 'stroke-dashoffset .6s ease' }} />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: c.accent }}>{pct}%</div>
                </div>
              </div>

              {/* Mini stats grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                {data.stats.map((s, i) => <MiniStat key={i} val={s.val} label={s.label} delta={s.delta} c={c} />)}
                <MiniStat val={String(userData.streak ?? 14)} label="Day streak" delta="Keep it up!" c={c} />
              </div>
            </div>

            {/* Weekly questions + breakdown */}
            <div style={card}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, fontWeight: 700, color: c.text, lineHeight: 1 }}>{weekTotal}</div>
                  <div style={{ fontSize: 12, color: c.muted, marginTop: 3 }}>Questions this week</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: c.muted }}>vs last week</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: c.green }}>+24%</div>
                </div>
              </div>

              {/* Bar chart */}
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 70, marginBottom: 6 }}>
                {data.weekData.map((v, i) => {
                  const h = Math.round((v / weekMax) * 64) + 4;
                  const isToday = i === data.weekData.length - 1;
                  return (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: '100%', height: h, borderRadius: '3px 3px 0 0', background: isToday ? c.accent : c.surface2, transition: 'height .4s, background .25s' }} />
                    </div>
                  );
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                {weekDayLabels.map(l => <span key={l} style={{ fontSize: 10, color: c.muted }}>{l}</span>)}
              </div>

              {/* Topic breakdown */}
              <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: c.text, marginBottom: 8 }}>Topic breakdown</div>
                {data.breakdown.map(item => {
                  const pctB = Math.round((item.val / weekTotal) * 100);
                  return (
                    <div key={item.label} style={{ marginBottom: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3 }}>
                        <span style={{ color: c.text, fontWeight: 500 }}>{item.label}</span>
                        <span style={{ color: c.muted }}>{item.val} q · {pctB}%</span>
                      </div>
                      <div style={{ height: 5, background: c.surface2, borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pctB}%`, background: item.hex, borderRadius: 3, transition: 'width .4s' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;