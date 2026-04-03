import { useFinance } from '../../context/FinanceContext';
import { fmt } from '../../utils/format';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

function pct(cur, prev) {
  if (!prev) return null;
  return ((cur - prev) / prev) * 100;
}

export default function SummaryCards() {
  const { stats, transactions } = useFinance();

  // Compute per-month stats for deltas
  const months = [...new Set(transactions.map(t => t.date.slice(0, 7)))].sort();
  const getMonth = key => ({
    income:   transactions.filter(t => t.date.startsWith(key) && t.type === 'income' ).reduce((s,t) => s+t.amount, 0),
    expenses: transactions.filter(t => t.date.startsWith(key) && t.type === 'expense').reduce((s,t) => s+t.amount, 0),
  });
  const currM  = months[months.length - 1] ? getMonth(months[months.length - 1]) : { income:0, expenses:0 };
  const prevM  = months[months.length - 2] ? getMonth(months[months.length - 2]) : { income:0, expenses:0 };
  const incDelta  = pct(currM.income,   prevM.income);
  const expDelta  = pct(currM.expenses, prevM.expenses);

  const cards = [
    {
      key: 'balance', label: 'Net Balance', sub: 'Total accumulated',
      value: stats.balance, color: 'var(--volt)', Icon: Wallet,
      delta: null,
      extraLine: `${months[months.length-1] ?? ''}`,
    },
    {
      key: 'income', label: 'Total Income', sub: `This period`,
      value: stats.income, color: 'var(--green)', Icon: TrendingUp,
      delta: incDelta, deltaInvert: false,
    },
    {
      key: 'expenses', label: 'Total Expenses', sub: `This period`,
      value: stats.expenses, color: 'var(--coral)', Icon: TrendingDown,
      delta: expDelta, deltaInvert: true,
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--border)' }} className="grid-3-to-1">
      {cards.map((c, i) => {
        const isGood = c.deltaInvert ? c.delta <= 0 : c.delta >= 0;
        const deltaColor = isGood ? 'var(--green)' : 'var(--coral)';

        return (
          <div key={c.key} style={{
            background: 'var(--bg2)',
            padding: '28px 28px 24px',
            position: 'relative', overflow: 'hidden',
            animation: `fadeUp 0.5s ease ${i * 80}ms both`,
            transition: 'background 0.3s',
          }}>
            {/* Top accent */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: c.color, opacity: 0.7 }} />

            {/* Ambient glow */}
            <div style={{
              position: 'absolute', top: '-30px', right: '-30px',
              width: '120px', height: '120px', borderRadius: '50%',
              background: c.color, opacity: 0.04, pointerEvents: 'none',
              filter: 'blur(30px)',
            }} />

            {/* Header row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px' }}>
              <span className="label-tag">{c.label}</span>
              <div style={{ padding: '7px', background: `${c.color}12`, border: `1px solid ${c.color}30` }}>
                <c.Icon size={14} color={c.color} strokeWidth={2} />
              </div>
            </div>

            {/* Value */}
            <div className="big-number" style={{
              fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)',
              color: c.color,
              marginBottom: '10px',
            }}>
              {fmt(c.value)}
            </div>

            {/* Sub row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'Space Mono', fontSize: '0.62rem', color: 'var(--text4)' }}>{c.sub}</span>
              {c.delta != null && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px', fontFamily: 'Space Mono', fontSize: '0.62rem', color: deltaColor }}>
                  {isGood ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                  {Math.abs(c.delta).toFixed(1)}% MoM
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
