import { useFinance } from '../../context/FinanceContext';
import { computeCategoryBreakdown } from '../../data/mockData';
import { fmt } from '../../utils/format';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const PALETTE = ['#c8ff00','#00ff88','#00d4ff','#ff4d6d','#ff9500','#a855f7','#ff6b35','#06d6a0'];

const Tip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{ background: 'var(--bg3)', border: '1px solid var(--bg5)', padding: '10px 14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '6px' }}>
        <div style={{ width: 8, height: 8, background: d.payload.color }} />
        <span style={{ fontFamily: 'Space Mono', fontSize: '0.62rem', color: d.payload.color }}>{d.name}</span>
      </div>
      <div style={{ fontFamily: 'Space Mono', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text1)' }}>{fmt(d.value)}</div>
      <div style={{ fontFamily: 'Space Mono', fontSize: '0.58rem', color: 'var(--text4)', marginTop: '3px' }}>{d.payload.percent}% of expenses</div>
    </div>
  );
};

export default function SpendingPie() {
  const { transactions } = useFinance();
  const raw   = computeCategoryBreakdown(transactions);
  const total = raw.reduce((s, d) => s + d.value, 0);
  const data  = raw.slice(0, 8).map((d, i) => ({
    ...d, color: PALETTE[i % PALETTE.length],
    percent: total ? ((d.value / total) * 100).toFixed(1) : 0,
  }));

  return (
    <div className="panel" style={{ borderRadius: 0, border: 'none', borderLeft: '1px solid var(--border)', animation: 'fadeUp 0.5s ease 240ms both' }}>
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border)' }}>
        <span className="label-tag" style={{ marginBottom: '4px' }}>Expense Breakdown</span>
        <div className="section-head" style={{ fontSize: '1rem' }}>Spending Distribution</div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={48} outerRadius={76} paddingAngle={3} dataKey="value" strokeWidth={0}>
            {data.map((e, i) => <Cell key={i} fill={e.color} />)}
          </Pie>
          <Tooltip content={<Tip />} />
        </PieChart>
      </ResponsiveContainer>

      <div style={{ padding: '0 20px 16px' }}>
        {data.map(d => (
          <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 0', borderBottom: '1px solid var(--border2)' }}>
            <div style={{ width: 7, height: 7, background: d.color, flexShrink: 0 }} />
            <span style={{ fontFamily: 'Inter', fontSize: '0.76rem', color: 'var(--text2)', flex: 1, lineHeight: 1 }}>{d.name}</span>
            <span style={{ fontFamily: 'Space Mono', fontSize: '0.62rem', color: d.color }}>{d.percent}%</span>
            <span style={{ fontFamily: 'Space Mono', fontSize: '0.62rem', color: 'var(--text4)', minWidth: '58px', textAlign: 'right' }}>{fmt(d.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
