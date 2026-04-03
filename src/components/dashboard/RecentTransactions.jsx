import { useFinance } from '../../context/FinanceContext';
import { fmt, fmtShortDate } from '../../utils/format';
import { CATEGORY_COLORS } from '../../data/mockData';
import { ArrowUpRight } from 'lucide-react';

export default function RecentTransactions({ onNavigate }) {
  const { transactions } = useFinance();
  const recent = [...transactions].sort((a,b) => b.date.localeCompare(a.date)).slice(0, 6);

  return (
    <div style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', animation: 'fadeUp 0.5s ease 300ms both' }}>
      {/* Header */}
      <div style={{ padding: '18px 28px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span className="label-tag" style={{ marginBottom: '4px' }}>Transaction Feed</span>
          <div className="section-head" style={{ fontSize: '1rem' }}>Recent Activity</div>
        </div>
        <button onClick={() => onNavigate('transactions')} style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          background: 'transparent', border: '1px solid var(--border)',
          color: 'var(--volt)', fontFamily: 'Space Mono', fontSize: '0.62rem',
          letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer',
          padding: '7px 12px', transition: 'all 0.15s',
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--volt)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          View All <ArrowUpRight size={11} />
        </button>
      </div>

      {recent.length === 0 ? (
        <div style={{ padding: '48px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Space Mono', fontSize: '0.7rem', color: 'var(--text4)', letterSpacing: '0.15em' }}>NO RECORDS</div>
        </div>
      ) : (
        <>
          {/* Col headers */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px 90px 110px', padding: '9px 28px', background: 'var(--bg1)', gap: '8px' }}>
            {['Category / Note', 'Date', 'Type', 'Amount'].map(h => (
              <span key={h} className="label-tag" style={{ fontSize: '0.55rem' }}>{h}</span>
            ))}
          </div>
          {recent.map((t, i) => {
            const isInc = t.type === 'income';
            return (
              <div key={t.id} style={{
                display: 'grid', gridTemplateColumns: '1fr 110px 90px 110px',
                padding: '13px 28px', gap: '8px',
                borderBottom: '1px solid var(--border2)',
                animation: `slideRight 0.35s ease ${i * 40}ms both`,
                transition: 'background 0.12s',
                cursor: 'default',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
                  <div style={{ width: 7, height: 7, background: CATEGORY_COLORS[t.category] || '#888', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: 'Inter', fontSize: '0.8rem', fontWeight: 500, color: 'var(--text1)', lineHeight: 1.2 }}>{t.category}</div>
                    {t.description && (
                      <div style={{ fontFamily: 'Inter', fontSize: '0.68rem', color: 'var(--text4)', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {t.description}
                      </div>
                    )}
                  </div>
                </div>
                <span style={{ fontFamily: 'Space Mono', fontSize: '0.65rem', color: 'var(--text4)', alignSelf: 'center' }}>{fmtShortDate(t.date)}</span>
                <span style={{ alignSelf: 'center' }}>
                  <span className={isInc ? 'badge-income' : 'badge-expense'}>{t.type}</span>
                </span>
                <span style={{
                  fontFamily: 'Space Mono', fontSize: '0.76rem', fontWeight: 700,
                  color: isInc ? 'var(--green)' : 'var(--coral)',
                  alignSelf: 'center', textAlign: 'right',
                }}>
                  {isInc ? '+' : '-'}{fmt(t.amount)}
                </span>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}
