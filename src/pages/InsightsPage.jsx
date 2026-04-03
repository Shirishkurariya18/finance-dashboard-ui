import { useFinance } from '../context/FinanceContext';
import { fmt } from '../utils/format';
import { computeMonthlyTrend, computeCategoryBreakdown } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line, ReferenceLine } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Radio } from 'lucide-react';

const PALETTE = ['#c8ff00','#00ff88','#00d4ff','#ff4d6d','#ff9500','#a855f7','#ff6b35','#06d6a0'];

function pct(cur, prev) { if (!prev) return cur > 0 ? 100 : 0; return ((cur - prev) / prev) * 100; }

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:'var(--bg3)', border:'1px solid var(--bg5)', padding:'10px 14px', minWidth:'130px' }}>
      <p style={{ fontFamily:'Space Mono', fontSize:'0.58rem', color:'var(--text4)', marginBottom:'7px', letterSpacing:'0.08em' }}>{label}</p>
      {payload.map(p => (
        <div key={p.dataKey||p.name} style={{ display:'flex', justifyContent:'space-between', gap:'14px', marginBottom:'3px', alignItems:'center' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'5px' }}>
            <div style={{ width:5, height:5, background: p.color || p.fill }} />
            <span style={{ fontFamily:'Space Mono', fontSize:'0.58rem', color:'var(--text3)', textTransform:'uppercase' }}>{p.name}</span>
          </div>
          <span style={{ fontFamily:'Space Mono', fontSize:'0.65rem', fontWeight:700, color:'var(--text1)' }}>{fmt(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

function KPI({ label, value, color, sub, delay = 0 }) {
  return (
    <div style={{
      background:'var(--bg2)', padding:'20px 22px',
      position:'relative', overflow:'hidden',
      animation:`fadeUp 0.4s ease ${delay}ms both`,
      transition:'background 0.3s',
    }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:'2px', background:color, opacity:0.6 }} />
      <span className="label-tag" style={{ marginBottom:'8px' }}>{label}</span>
      <div className="big-number" style={{ fontSize:'1.45rem', color, marginBottom:'5px' }}>{value}</div>
      {sub && <div style={{ fontFamily:'Space Mono', fontSize:'0.58rem', color:'var(--text4)', lineHeight:1.4 }}>{sub}</div>}
    </div>
  );
}

export default function InsightsPage() {
  const { transactions } = useFinance();
  const trend    = computeMonthlyTrend(transactions);
  const catBreak = computeCategoryBreakdown(transactions);

  const curr = trend[trend.length - 1] ?? { income:0, expenses:0, net:0, month:'—' };
  const prev = trend[trend.length - 2] ?? { income:0, expenses:0, net:0, month:'—' };

  const incChg = pct(curr.income,   prev.income);
  const expChg = pct(curr.expenses, prev.expenses);
  const netChg = pct(curr.net,      prev.net);

  const totalInc = transactions.filter(t => t.type==='income' ).reduce((s,t) => s+t.amount, 0);
  const totalExp = transactions.filter(t => t.type==='expense').reduce((s,t) => s+t.amount, 0);
  const savRate  = totalInc > 0 ? ((totalInc - totalExp) / totalInc * 100) : 0;
  const topCat   = catBreak[0];
  const avgMonthlyExp = trend.length ? (trend.reduce((s,d) => s+d.expenses, 0) / trend.length) : 0;

  const netTrend = trend.map(d => ({ ...d, net: d.income - d.expenses }));

  const signal = (() => {
    if (expChg > 25)   return { msg: `Expense surge: +${expChg.toFixed(0)}% vs ${prev.month}. Primary driver: ${topCat?.name ?? 'unknown'}.`, level: 'warn' };
    if (savRate > 35)  return { msg: `Excellent savings rate of ${savRate.toFixed(1)}%. Net worth growing consistently.`, level: 'good' };
    if (savRate < 10)  return { msg: `Low savings rate (${savRate.toFixed(1)}%). Reduce exposure in ${topCat?.name ?? 'top categories'}.`, level: 'warn' };
    if (incChg > 15)   return { msg: `Income up ${incChg.toFixed(0)}% vs ${prev.month}. Momentum is building.`, level: 'good' };
    return { msg: `Stable position. Savings rate ${savRate.toFixed(1)}%. Avg monthly expenses ${fmt(avgMonthlyExp)}.`, level: 'neutral' };
  })();
  const sigColor = { warn:'var(--coral)', good:'var(--green)', neutral:'var(--volt)' }[signal.level];

  return (
    <div style={{ maxWidth:'1600px', margin:'0 auto', animation:'fadeIn 0.3s ease' }}>

      {/* Page header */}
      <div className="pad-page" style={{ borderBottom:'1px solid var(--border)' }}>
        <span className="label-tag" style={{ marginBottom:'6px' }}>Analytics & Intelligence</span>
        <h1 className="section-head" style={{ fontSize:'clamp(1.5rem, 3vw, 2.1rem)' }}>
          Insights<span style={{ color:'var(--volt)' }}>.</span>
        </h1>
      </div>

      {/* Signal */}
      <div style={{ display:'flex', gap:'14px', alignItems:'flex-start', padding:'14px 28px', background:'var(--bg1)', borderBottom:'1px solid var(--border)', borderLeft:`3px solid ${sigColor}` }}>
        <Radio size={13} color={sigColor} style={{ flexShrink:0, marginTop:2 }} />
        <div>
          <span style={{ fontFamily:'Space Mono', fontSize:'0.55rem', color:sigColor, letterSpacing:'0.12em', textTransform:'uppercase', display:'block', marginBottom:'3px' }}>
            ◈ SIGNAL / {signal.level.toUpperCase()}
          </span>
          <span style={{ fontFamily:'Inter', fontSize:'0.82rem', color:'var(--text2)', lineHeight:'1.5' }}>{signal.msg}</span>
        </div>
      </div>

      {/* KPI grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'1px', background:'var(--border)', borderBottom:'1px solid var(--border)' }} className="grid-4-to-2">
        <KPI label="Savings Rate"       value={`${savRate.toFixed(1)}%`}   color={savRate > 20 ? 'var(--green)' : 'var(--coral)'} sub="of total income" delay={0} />
        <KPI label="Top Expense"        value={topCat?.name ?? '—'}        color="var(--volt)"   sub={topCat ? fmt(topCat.value) + ' total' : ''} delay={60} />
        <KPI label={`${curr.month} Income`}   value={fmt(curr.income)}   color="var(--green)"  sub={`${incChg >= 0 ? '+' : ''}${incChg.toFixed(1)}% vs ${prev.month}`} delay={120} />
        <KPI label={`${curr.month} Expenses`} value={fmt(curr.expenses)} color="var(--coral)"  sub={`${expChg >= 0 ? '+' : ''}${expChg.toFixed(1)}% vs ${prev.month}`} delay={180} />
      </div>

      {/* Charts row */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1px', background:'var(--border)', borderBottom:'1px solid var(--border)' }} className="grid-2-to-1">

        {/* Monthly Bar */}
        <div style={{ background:'var(--bg2)', padding:'0' }}>
          <div style={{ padding:'18px 22px 14px', borderBottom:'1px solid var(--border)' }}>
            <span className="label-tag" style={{ marginBottom:'4px' }}>Month-over-Month</span>
            <div className="section-head" style={{ fontSize:'0.95rem' }}>Income vs Expenses</div>
          </div>
          <div style={{ padding:'16px 8px 12px 0' }}>
            <ResponsiveContainer width="100%" height={210}>
              <BarChart data={trend} barGap={2} margin={{ top:4, right:20, left:0, bottom:8 }}>
                <CartesianGrid strokeDasharray="1 5" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontFamily:'Space Mono', fontSize:9, fill:'var(--text4)' }} axisLine={false} tickLine={false} dy={7} />
                <YAxis tick={{ fontFamily:'Space Mono', fontSize:9, fill:'var(--text4)' }} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`} width={44} />
                <Tooltip content={<Tip />} cursor={{ fill:'rgba(200,255,0,0.03)' }} />
                <Bar dataKey="income"   name="Income"   fill="var(--green)" maxBarSize={28} radius={0} />
                <Bar dataKey="expenses" name="Expenses" fill="var(--coral)" maxBarSize={28} radius={0} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Net Line */}
        <div style={{ background:'var(--bg2)', borderLeft:'1px solid var(--border)' }}>
          <div style={{ padding:'18px 22px 14px', borderBottom:'1px solid var(--border)' }}>
            <span className="label-tag" style={{ marginBottom:'4px' }}>Net Position Trend</span>
            <div className="section-head" style={{ fontSize:'0.95rem' }}>Monthly Net Balance</div>
          </div>
          <div style={{ padding:'16px 8px 12px 0' }}>
            <ResponsiveContainer width="100%" height={210}>
              <LineChart data={netTrend} margin={{ top:4, right:20, left:0, bottom:8 }}>
                <CartesianGrid strokeDasharray="1 5" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontFamily:'Space Mono', fontSize:9, fill:'var(--text4)' }} axisLine={false} tickLine={false} dy={7} />
                <YAxis tick={{ fontFamily:'Space Mono', fontSize:9, fill:'var(--text4)' }} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`} width={44} />
                <Tooltip content={<Tip />} cursor={{ stroke:'var(--volt)', strokeWidth:1, strokeDasharray:'4 3', opacity:0.6 }} />
                <ReferenceLine y={0} stroke="var(--bg5)" strokeDasharray="3 3" />
                <Line type="monotone" dataKey="net" name="Net" stroke="var(--volt)" strokeWidth={2}
                  dot={{ r:4, fill:'var(--volt)', stroke:'var(--bg)', strokeWidth:2 }}
                  activeDot={{ r:5, fill:'var(--volt)', stroke:'var(--bg)', strokeWidth:2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)' }}>
        <div style={{ padding:'18px 22px 14px', borderBottom:'1px solid var(--border)' }}>
          <span className="label-tag" style={{ marginBottom:'4px' }}>Category Intelligence</span>
          <div className="section-head" style={{ fontSize:'0.95rem' }}>Top Spending Categories</div>
        </div>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart
            data={catBreak.slice(0,8).map((d,i) => ({ ...d, color:PALETTE[i%PALETTE.length] }))}
            layout="vertical"
            margin={{ top:12, right:90, left:4, bottom:12 }}
          >
            <CartesianGrid strokeDasharray="1 5" stroke="var(--border)" horizontal={false} />
            <XAxis type="number" tick={{ fontFamily:'Space Mono', fontSize:9, fill:'var(--text4)' }} axisLine={false} tickLine={false} tickFormatter={v=>`$${v}`} />
            <YAxis type="category" dataKey="name" tick={{ fontFamily:'Inter', fontSize:11, fill:'var(--text2)' }} axisLine={false} tickLine={false} width={92} />
            <Tooltip content={<Tip />} cursor={{ fill:'rgba(200,255,0,0.03)' }} />
            <Bar dataKey="value" name="Amount" radius={0} maxBarSize={16}>
              {catBreak.slice(0,8).map((_,i) => <Cell key={i} fill={PALETTE[i%PALETTE.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Comparison Table */}
      <div style={{ padding:'24px 28px 32px' }}>
        <span className="label-tag" style={{ marginBottom:'16px', display:'block' }}>
          Period Comparison — {prev.month} → {curr.month}
        </span>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'1px', background:'var(--border)' }} className="grid-3-to-1">
          {[
            { label:'Income',   cur:curr.income,   pre:prev.income,   chg:incChg, color:'var(--green)' },
            { label:'Expenses', cur:curr.expenses, pre:prev.expenses, chg:expChg, color:'var(--coral)' },
            { label:'Net',      cur:curr.net,      pre:prev.net,      chg:netChg, color:'var(--volt)'  },
          ].map(({ label, cur, pre, chg, color }) => {
            const up = chg > 0;
            return (
              <div key={label} style={{ background:'var(--bg2)', padding:'20px 24px', transition:'background 0.3s' }}>
                <span className="label-tag" style={{ marginBottom:'10px' }}>{label}</span>
                <div className="big-number" style={{ fontSize:'1.5rem', color, marginBottom:'10px' }}>{fmt(cur)}</div>
                <div style={{ display:'flex', alignItems:'center', gap:'10px', flexWrap:'wrap' }}>
                  <span style={{ fontFamily:'Space Mono', fontSize:'0.6rem', color:'var(--text4)' }}>prev {fmt(pre)}</span>
                  <span style={{ display:'flex', alignItems:'center', gap:'2px', fontFamily:'Space Mono', fontSize:'0.62rem', color: up ? 'var(--green)' : 'var(--coral)' }}>
                    {up ? <ArrowUpRight size={10}/> : <ArrowDownRight size={10}/>}
                    {Math.abs(chg).toFixed(1)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
