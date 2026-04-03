import { useState, useEffect } from 'react';
import SummaryCards       from '../components/dashboard/SummaryCards';
import BalanceTrend       from '../components/dashboard/BalanceTrend';
import SpendingPie        from '../components/dashboard/SpendingPie';
import RecentTransactions from '../components/dashboard/RecentTransactions';

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);
  return (
    <div style={{ textAlign: 'right' }}>
      <div style={{ fontFamily: 'Space Mono', fontSize: '0.6rem', color: 'var(--text4)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {time.toLocaleDateString('en-US', { weekday:'short', year:'numeric', month:'short', day:'numeric' })}
      </div>
      <div style={{ fontFamily: 'Space Mono', fontSize: '1.15rem', fontWeight: 700, color: 'var(--volt)', letterSpacing: '0.05em', lineHeight: 1.2, marginTop: '3px' }}>
        {time.toLocaleTimeString('en-US', { hour12: false })}
      </div>
    </div>
  );
}

export default function DashboardPage({ onNavigate }) {
  return (
    <div style={{ maxWidth: '1600px', margin: '0 auto', animation: 'fadeIn 0.3s ease' }}>

      {/* Page header */}
      <div className="pad-page" style={{ borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <span className="label-tag" style={{ marginBottom: '6px' }}>Financial Intelligence Platform</span>
          <h1 className="section-head" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)' }}>
            Overview<span style={{ color: 'var(--volt)' }}>.</span>
          </h1>
        </div>
        <Clock />
      </div>

      {/* Summary Cards */}
      <SummaryCards />

      {/* Charts — 2 column grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1px', background: 'var(--border)', borderTop: '1px solid var(--border)' }} className="grid-2-to-1">
        <BalanceTrend />
        <SpendingPie />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions onNavigate={onNavigate} />

    </div>
  );
}
