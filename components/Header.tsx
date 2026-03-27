import React, { useState, useEffect, useCallback } from 'react';
import { Moon, Sun, ChevronRight, LayoutDashboard, LogOut } from 'lucide-react';

interface HeaderProps {
  user: any;
  onStart: () => void;
  onLogout: () => void;
  onDashboard: () => void;
  onGoHome: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { name: 'Home',     id: 'home'     },
  { name: 'Features', id: 'features' },
  { name: 'Pricing',  id: 'pricing'  },
  { name: 'FAQ',      id: 'faq'      },
];

const Header: React.FC<HeaderProps> = ({
  theme, onToggleTheme, onStart, onGoHome, onLogout, user, onDashboard,
}) => {
  const [scrolled,     setScrolled]     = useState(false);
  const [progress,     setProgress]     = useState(0);
  const [activeLink,   setActiveLink]   = useState('home');
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    const y    = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    setScrolled(y > 80);
    setProgress(docH > 0 ? Math.min((y / docH) * 100, 100) : 0);
    let current = 'home';
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el && y >= el.offsetTop - 160) current = id;
    });
    setActiveLink(current);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!userMenuOpen) return;
    const id = setTimeout(() => {
      window.addEventListener('click', () => setUserMenuOpen(false), { once: true });
    }, 10);
    return () => clearTimeout(id);
  }, [userMenuOpen]);

  const isDark = theme === 'dark';

  // ─── Glass surface ───────────────────────────────────────────────
  // On dark hero: subtle beige glass
  // On white sections (scrolled): strong white card with visible border + shadow
  // This makes it always visible regardless of background behind it
  const glassBg    = isDark
    ? scrolled ? 'rgba(13,7,7,0.82)'    : 'rgba(13,7,7,0.55)'
    : scrolled ? 'rgba(255,252,248,0.92)' : 'rgba(239,230,222,0.72)';

  const glassBorder = isDark
    ? scrolled ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.08)'
    : scrolled ? 'rgba(154,0,2,0.20)'     : 'rgba(26,8,8,0.10)';

  const glassBlur = scrolled ? '32px' : '20px';

  const pillShadow = isDark
    ? scrolled
      ? '0 12px 48px rgba(0,0,0,0.55), 0 0 0 1.5px rgba(154,0,2,0.25)'
      : '0 4px 24px rgba(0,0,0,0.30)'
    : scrolled
      ? '0 8px 40px rgba(0,0,0,0.14), 0 0 0 1.5px rgba(154,0,2,0.18), 0 1px 0 rgba(255,255,255,0.9) inset'
      : '0 2px 20px rgba(0,0,0,0.07), 0 0 0 1px rgba(26,8,8,0.06)';

  const textColor  = isDark ? 'rgba(245,240,232,1)' : 'rgba(26,8,8,1)';
  const mutedColor = isDark ? 'rgba(245,240,232,0.45)' : 'rgba(26,8,8,0.45)';

  return (
    <>
      {/* ── Scroll progress bar ───────────────────────── */}
      <div
        aria-hidden
        style={{
          position: 'fixed', top: 0, left: 0, zIndex: 1002,
          height: '2.5px',
          width: `${progress}%`,
          background: '#9A0002',
          opacity: scrolled ? 1 : 0,
          transition: 'width 0.12s linear, opacity 0.3s ease',
          pointerEvents: 'none',
        }}
      />

      {/* ── Header — inline style for position:fixed is immune to CSS cascade ── */}
      <header
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1001,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          paddingTop: '16px',
          pointerEvents: 'none',
        }}
      >
        <nav
          style={{
            /* Dynamic Island sizing */
            width:         scrolled ? '64%'    : '90%',
            maxWidth:      scrolled ? '740px'  : '1140px',
            paddingTop:    scrolled ? '9px'    : '13px',
            paddingBottom: scrolled ? '9px'    : '13px',
            paddingLeft:   scrolled ? '20px'   : '26px',
            paddingRight:  scrolled ? '12px'   : '18px',
            /* Glass surface */
            background:    glassBg,
            border:        `1px solid ${glassBorder}`,
            backdropFilter:         `blur(${glassBlur})`,
            WebkitBackdropFilter:   `blur(${glassBlur})`,
            boxShadow:     pillShadow,
            /* Shape */
            borderRadius:  '999px',
            /* Layout */
            display: 'flex',
            alignItems: 'center',
            /* Spring transition — the Dynamic Island feel */
            transition: 'width 0.55s cubic-bezier(0.34,1.56,0.64,1), max-width 0.55s cubic-bezier(0.34,1.56,0.64,1), padding 0.45s cubic-bezier(0.34,1.56,0.64,1), background 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
            pointerEvents: 'auto',
          }}
        >
          {/* ── Brand ─────────────────────────────────── */}
          <button
            onClick={onGoHome}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}
            className="group"
          >
            <div
              style={{
                width: 32, height: 32,
                background: '#9A0002',
                borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
                fontWeight: 900,
                fontSize: 15,
                flexShrink: 0,
                boxShadow: '0 4px 12px rgba(154,0,2,0.35)',
                transition: 'transform 0.3s ease',
              }}
              className="group-hover:-rotate-6 group-hover:scale-110"
            >
              P
            </div>
            <span
              style={{
                maxWidth:   scrolled ? 0      : 140,
                opacity:    scrolled ? 0      : 1,
                overflow:   'hidden',
                whiteSpace: 'nowrap',
                fontWeight: 900,
                fontSize:   17,
                letterSpacing: '-0.04em',
                textTransform: 'uppercase',
                color: textColor,
                transition: 'max-width 0.5s ease, opacity 0.4s ease',
              }}
            >
              Prepify
            </span>
          </button>

          {/* ── Nav links ─────────────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 2, marginLeft: 'auto', flexShrink: 0 }}>
            {NAV_LINKS.map(({ name, id }) => {
              const isActive = activeLink === id;
              return (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  style={{
                    fontSize: 13.5,
                    fontWeight: 600,
                    padding: '7px 14px',
                    borderRadius: 999,
                    whiteSpace: 'nowrap',
                    color:      isActive ? '#9A0002' : mutedColor,
                    background: isActive ? 'rgba(154,0,2,0.10)' : 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'color 0.2s, background 0.2s',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.color = textColor;
                      (e.currentTarget as HTMLButtonElement).style.background = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(26,8,8,0.06)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.color = mutedColor;
                      (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    }
                  }}
                >
                  {name}
                </button>
              );
            })}
          </div>

          {/* ── Right actions ─────────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 12, flexShrink: 0 }}>

            {/* Theme toggle */}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              style={{
                width: 36, height: 36,
                borderRadius: '50%',
                border: `1px solid ${glassBorder}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'transparent',
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'transform 0.25s ease, background 0.2s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'rotate(20deg)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'rotate(0deg)')}
            >
              {isDark
                ? <Sun  size={15} color="#FBBF24" style={{ filter: 'drop-shadow(0 0 6px rgba(251,191,36,0.6))' }} />
                : <Moon size={15} color={mutedColor} />
              }
            </button>

            {/* ── Logged-out CTA ─────────────────────── */}
            {!user && (
              <button
                onClick={onStart}
                style={{
                  background: '#9A0002',
                  color: '#fff',
                  borderRadius: 999,
                  border: 'none',
                  fontWeight: 900,
                  fontSize: scrolled ? 0 : 13,
                  cursor: 'pointer',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: scrolled ? 0 : 6,
                  width:  scrolled ? 36   : 'auto',
                  height: scrolled ? 36   : 'auto',
                  padding: scrolled ? '0' : '9px 20px',
                  boxShadow: '0 4px 14px rgba(154,0,2,0.30)',
                  overflow: 'hidden',
                  transition: 'width 0.5s cubic-bezier(0.34,1.56,0.64,1), height 0.5s cubic-bezier(0.34,1.56,0.64,1), padding 0.45s ease, font-size 0.3s ease, background 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#7A0002')}
                onMouseLeave={e => (e.currentTarget.style.background = '#9A0002')}
              >
                {!scrolled && <span style={{ whiteSpace: 'nowrap' }}>Start Free</span>}
                <ChevronRight size={scrolled ? 16 : 14} />
              </button>
            )}

            {/* ── Logged-in avatar ───────────────────── */}
            {user && (
              <div style={{ position: 'relative', flexShrink: 0 }} onClick={e => e.stopPropagation()}>
                <button
                  onClick={() => setUserMenuOpen(v => !v)}
                  style={{
                    display: 'flex', alignItems: 'center',
                    gap: 8,
                    background: 'transparent',
                    border: `1px solid ${glassBorder}`,
                    borderRadius: 999,
                    paddingLeft: 4, paddingRight: scrolled ? 4 : 12, paddingTop: 4, paddingBottom: 4,
                    cursor: 'pointer',
                    transition: 'padding 0.4s ease',
                  }}
                >
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%',
                    background: '#9A0002',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: 12, fontWeight: 900, flexShrink: 0,
                  }}>
                    {user.name?.charAt(0).toUpperCase() ?? 'U'}
                  </div>
                  <span style={{
                    maxWidth:   scrolled ? 0 : 100,
                    opacity:    scrolled ? 0 : 1,
                    overflow:   'hidden',
                    whiteSpace: 'nowrap',
                    fontSize:   13,
                    fontWeight: 600,
                    color:      textColor,
                    transition: 'max-width 0.4s ease, opacity 0.35s ease',
                  }}>
                    {user.name?.split(' ')[0]}
                  </span>
                </button>

                {userMenuOpen && (
                  <div style={{
                    position: 'absolute', right: 0, top: 'calc(100% + 10px)',
                    width: 220,
                    borderRadius: 16,
                    border: `1px solid ${glassBorder}`,
                    overflow: 'hidden',
                    zIndex: 1100,
                    background: isDark ? 'rgba(16,8,8,0.97)' : 'rgba(255,253,250,0.97)',
                    backdropFilter: 'blur(24px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.20)',
                  }}>
                    <div style={{ padding: '12px 16px', borderBottom: `1px solid ${glassBorder}` }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: textColor, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
                      <div style={{ fontSize: 11, color: mutedColor, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 2 }}>{user.email}</div>
                    </div>
                    <button
                      onClick={() => { setUserMenuOpen(false); onDashboard(); }}
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px', fontSize: 13, fontWeight: 600, color: textColor, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                      onMouseEnter={e => (e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.04)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                    >
                      <LayoutDashboard size={15} color="#9A0002" /> Dashboard
                    </button>
                    <button
                      onClick={() => { setUserMenuOpen(false); onLogout(); }}
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px', fontSize: 13, fontWeight: 600, color: '#9A0002', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(154,0,2,0.08)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                    >
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;