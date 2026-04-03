import { useFinance } from '../../context/FinanceContext';
import { computeMonthlyTrend } from '../../data/mockData';
import { fmt } from '../../utils/format';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const net = (payload.find(p => p.dataKey === 'income')?.value ?? 0) - (payload.find(p => p.dataKey === 'expenses')?.value ?? 0);
  return (
    <div style={{ background: 'var(--bg3)', border: '1px solid var(--bg5)', padding: '12px 16px', minWidth: '170px' }}>
      <p style={{ fontFamily: 'Space Mono', fontSize: '0.6rem', color: 'var(--text3)', letterSpacing: '0.1em', marginBottom: '10px' }}>{label}</p>
      {payload.map(p => (
        <div key={p.dataKey} style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginBottom: '5px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: 6, height: 6, background: p.color }} />
            <span style={{ fontFamily: 'Space Mono', fontSize: '0.6rem', color: 'var(--text3)', textTransform: 'uppercase' }}>{p.name}</span>
          </div>
          <span style={{ fontFamily: 'Space Mono', fontSize: '0.68rem', fontWeight: 700, color: p.color }}>{fmt(p.value)}</span>
        </div>
      ))}
      <div style={{ borderTop: '1px solid var(--bg4)', marginTop: '8px', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'Space Mono', fontSize: '0.58rem', color: 'var(--text4)', letterSpacing: '0.1em' }}>NET</span>
        <span style={{ fontFamily: 'Space Mono', fontSize: '0.7rem', fontWeight: 700, color: net >= 0 ? 'var(--green)' : 'var(--coral)' }}>{fmt(net)}</span>
      </div>
    </div>
  );
};

export default function BalanceTrend() {
  const { transactions } = useFinance();
  const data = computeMonthlyTrend(transactions);

  return (
    <div className="panel" style={{ borderRadius: 0, border: 'none', animation: 'fadeUp 0.5s ease 160ms both' }}>
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span className="label-tag" style={{ marginBottom: '4px' }}>Cash Flow Analysis</span>
          <div className="section-head" style={{ fontSize: '1rem' }}>Income vs Expenses</div>
        </div>
        <div style={{ display: 'flex', gap: '18px' }}>
          {[['var(--green)', 'Income'], ['var(--coral)', 'Expenses']].map(([color, label]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <div style={{ width: 18, height: 2, background: color }} />
              <span style={{ fontFamily: 'Space Mono', fontSize: '0.58rem', color: 'var(--text4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '20px 12px 12px 0' }}>
        <ResponsiveContainer width="100%" height={230}>
          <AreaChart data={data} margin={{ top: 8, right: 20, left: 0, bottom: 8 }}>
            <defs>
              <linearGradient id="gI" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="var(--green)" stopOpacity={0.18} />
                <stop offset="100%" stopColor="var(--green)" stopOpacity={0}   />
              </linearGradient>
              <linearGradient id="gE" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="var(--coral)" stopOpacity={0.14} />
                <stop offset="100%" stopColor="var(--coral)" stopOpacity={0}   />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="1 5" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontFamily: 'sans', fontSize: 10, fill: 'var(--text4)', letterSpacing: '0.04em' }} axisLine={false} tickLine={false} dy={8} />
            <YAxis tick={{ fontFamily: 'Space Mono', fontSize: 10, fill: 'var(--text4)' }} axisLine={false} tickLine={false} width={46} tickFormatter={v => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`} />
            <Tooltip content={<Tip />} cursor={{ stroke: 'var(--volt)', strokeWidth: 1, strokeDasharray: '4 3', opacity: 0.6 }} />
            <Area type="monotone" dataKey="income"   name="Income"   stroke="var(--green)" strokeWidth={1.5} fill="url(#gI)" dot={false} activeDot={{ r: 4, fill: 'var(--green)', stroke: 'var(--bg)', strokeWidth: 2 }} />
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="var(--coral)" strokeWidth={1.5} fill="url(#gE)" dot={false} activeDot={{ r: 4, fill: 'var(--coral)', stroke: 'var(--bg)', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
