import { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Eye, Shield, Sun, Moon, Menu, X, Activity, TrendingUp } from 'lucide-react';

const NAV = [
  { id: 'dashboard',    label: 'Overview'     },
  { id: 'transactions', label: 'Ledger'       },
  { id: 'insights',     label: 'Intelligence' },
];

export default function Layout({ activePage, setActivePage, children }) {
  const { role, dispatch, lightMode, toggleTheme, stats, transactions } = useFinance();
  const [menuOpen, setMenuOpen] = useState(false);
  const setRole = r => dispatch({ type: 'SET_ROLE', payload: r });

  const tickerItems = [
    { label: 'NET BALANCE', value: `$${stats.balance.toLocaleString()}`, color: stats.balance >= 0 ? 'var(--green)' : 'var(--coral)' },
    { label: 'INCOME',      value: `$${stats.income.toLocaleString()}`,  color: 'var(--green)' },
    { label: 'EXPENSES',    value: `$${stats.expenses.toLocaleString()}`,color: 'var(--coral)' },
    { label: 'TXN COUNT',   value: transactions.length,                   color: 'var(--volt)' },
    { label: 'SAVINGS %',   value: `${stats.income > 0 ? (((stats.income - stats.expenses) / stats.income) * 100).toFixed(1) : 0}%`, color: 'var(--ice)' },
    { label: 'AVG TXN',     value: `$${transactions.length ? Math.round((stats.income + stats.expenses) / transactions.length) : 0}`, color: 'var(--text3)' },
  ];
  const doubled = [...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>

      {/* ── TOP NAV ── */}
      <header style={{
        background: 'var(--bg1)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0, zIndex: 50,
        display: 'flex', alignItems: 'stretch',
        height: '52px',
        transition: 'background 0.3s',
      }}>

        {/* Brand */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '0 20px', borderRight: '1px solid var(--border)', flexShrink: 0,
          minWidth: '130px',
        }}>
          <div style={{
            width: 30, height: 30,
            background: 'var(--volt)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <TrendingUp size={15} color="var(--bg)" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.03em', color: 'var(--text1)', lineHeight: 1 }}>
              Zorvyn
            </div>
            <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.5rem', color: 'var(--text4)', letterSpacing: '0.12em', marginTop: '2px' }}>
              FINANCIAL OS
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="desktop-only" style={{ display: 'flex', alignItems: 'stretch', flex: 1 }}>
          {NAV.map(({ id, label }) => {
            const active = activePage === id;
            return (
              <button key={id} onClick={() => setActivePage(id)}
                style={{
                  padding: '0 22px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: active ? '2px solid var(--volt)' : '2px solid transparent',
                  color: active ? 'var(--volt)' : 'var(--text3)',
                  fontFamily: 'Syne, sans-serif', fontWeight: 700,
                  fontSize: '0.72rem', letterSpacing: '0.09em', textTransform: 'uppercase',
                  cursor: 'pointer', transition: 'all 0.15s ease',
                }}
                onMouseEnter={e => { if (!active) e.target.style.color = 'var(--text1)'; }}
                onMouseLeave={e => { if (!active) e.target.style.color = 'var(--text3)'; }}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="desktop-only" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'stretch', borderLeft: '1px solid var(--border)' }}>
          {/* Role switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0 16px', borderRight: '1px solid var(--border)' }}>
            <span style={{ fontFamily: 'Space Mono', fontSize: '0.55rem', color: 'var(--text4)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Role
            </span>
            {[{ v: 'viewer', Icon: Eye }, { v: 'admin', Icon: Shield }].map(({ v, Icon }) => (
              <button key={v} onClick={() => setRole(v)} style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                padding: '5px 10px',
                background: role === v ? 'var(--volt)' : 'transparent',
                color: role === v ? 'var(--bg)' : 'var(--text3)',
                border: role === v ? 'none' : '1px solid var(--border)',
                fontFamily: 'Space Mono', fontSize: '0.62rem',
                textTransform: 'uppercase', letterSpacing: '0.04em',
                cursor: 'pointer', transition: 'all 0.15s',
              }}>
                <Icon size={10} strokeWidth={2} />{v}
              </button>
            ))}
          </div>

          {/* Theme toggle */}
          <button onClick={toggleTheme} title={lightMode ? 'Switch to dark' : 'Switch to light'}
            style={{
              padding: '0 18px', background: 'transparent', border: 'none',
              color: 'var(--text3)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
              fontFamily: 'Space Mono', fontSize: '0.6rem', letterSpacing: '0.06em', textTransform: 'uppercase',
              borderRight: '1px solid var(--border)', transition: 'color 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text1)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}
          >
            {lightMode ? <Moon size={13} /> : <Sun size={13} />}
            {lightMode ? 'Dark' : 'Light'}
          </button>

          {/* Live dot */}
          <div style={{ display: 'flex', alignItems: 'center', padding: '0 16px', gap: '7px' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', animation: 'pulse-volt 2s ease infinite' }} />
            <span style={{ fontFamily: 'Space Mono', fontSize: '0.58rem', color: 'var(--text4)', letterSpacing: '0.08em' }}>LIVE</span>
          </div>
        </div>

        {/* Mobile right */}
        <div className="mobile-only" style={{ marginLeft: 'auto', display: 'none', alignItems: 'stretch', borderLeft: '1px solid var(--border)' }}>
          <button onClick={toggleTheme} style={{ padding: '0 14px', background: 'transparent', border: 'none', color: 'var(--text3)', cursor: 'pointer', borderRight: '1px solid var(--border)' }}>
            {lightMode ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <button onClick={() => setMenuOpen(o => !o)} style={{ padding: '0 14px', background: 'transparent', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}>
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{
          background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
          padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px',
          position: 'sticky', top: 52, zIndex: 40,
        }}>
          {NAV.map(({ id, label }) => (
            <button key={id} onClick={() => { setActivePage(id); setMenuOpen(false); }}
              style={{
                textAlign: 'left', padding: '12px 14px',
                background: activePage === id ? 'var(--bg3)' : 'transparent',
                border: `1px solid ${activePage === id ? 'var(--volt)' : 'transparent'}`,
                color: activePage === id ? 'var(--volt)' : 'var(--text2)',
                fontFamily: 'Syne', fontWeight: 700, fontSize: '0.82rem',
                letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer',
              }}>
              {label}
            </button>
          ))}
          <div style={{ display: 'flex', gap: '6px', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
            {[{ v: 'viewer', Icon: Eye }, { v: 'admin', Icon: Shield }].map(({ v, Icon }) => (
              <button key={v} onClick={() => setRole(v)} style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
                padding: '10px',
                background: role === v ? 'var(--volt)' : 'var(--bg3)',
                color: role === v ? 'var(--bg)' : 'var(--text3)',
                border: '1px solid var(--border)',
                fontFamily: 'Space Mono', fontSize: '0.65rem',
                textTransform: 'uppercase', cursor: 'pointer',
              }}>
                <Icon size={11} strokeWidth={2} />{v}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Ticker Bar ── */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {doubled.map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '0 22px', borderRight: '1px solid var(--border)',
            }}>
              <span style={{ fontFamily: 'Space Mono', fontSize: '0.55rem', color: 'var(--text4)', letterSpacing: '0.1em' }}>
                {item.label}
              </span>
              <span style={{ fontFamily: 'Space Mono', fontSize: '0.65rem', fontWeight: 700, color: item.color }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Page Content ── */}
      <main style={{ flex: 1 }}>
        {children}
      </main>

      {/* ── Footer ── */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        background: 'var(--bg1)',
        padding: '12px 28px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '8px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: 16, height: 16, background: 'var(--volt)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUp size={9} color="var(--bg)" strokeWidth={3} />
          </div>
          <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '0.7rem', color: 'var(--text3)', letterSpacing: '-0.01em' }}>zorvyn</span>
          <span style={{ fontFamily: 'Space Mono', fontSize: '0.55rem', color: 'var(--text4)' }}>Financial Intelligence Platform</span>
        </div>
        <span style={{ fontFamily: 'Space Mono', fontSize: '0.55rem', color: 'var(--text4)', letterSpacing: '0.06em' }}>
          {transactions.length} RECORDS · {new Date().getFullYear()}
        </span>
      </footer>
    </div>
  );
}
