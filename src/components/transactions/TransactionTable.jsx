import { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { fmt, fmtDate } from '../../utils/format';
import { CATEGORY_COLORS } from '../../data/mockData';
import { Pencil, Trash2, AlertTriangle } from 'lucide-react';
import TransactionModal from './TransactionModal';

function DeleteConfirm({ onConfirm, onCancel }) {
  return (
    <div style={{ position:'fixed', inset:0, zIndex:100, display:'flex', alignItems:'center', justifyContent:'center', padding:'16px' }}>
      <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.75)', backdropFilter:'blur(6px)' }} onClick={onCancel} />
      <div style={{
        position:'relative', background:'var(--bg2)', border:'1px solid var(--coral)',
        padding:'32px 28px', maxWidth:'360px', width:'100%',
        animation:'fadeUp 0.22s ease both',
        boxShadow:'0 0 60px rgba(255,77,109,0.15)',
      }}>
        <div style={{ height:'2px', background:'var(--coral)', position:'absolute', top:0, left:0, right:0 }} />
        <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'12px' }}>
          <AlertTriangle size={16} color="var(--coral)" />
          <span className="label-tag" style={{ color:'var(--coral)', fontSize:'0.62rem' }}>Destructive Action</span>
        </div>
        <div className="section-head" style={{ fontSize:'1.1rem', marginBottom:'8px' }}>Delete this record?</div>
        <p style={{ fontFamily:'Inter', fontSize:'0.8rem', color:'var(--text3)', lineHeight:'1.5', marginBottom:'24px' }}>
          This transaction will be permanently removed from your ledger and cannot be recovered.
        </p>
        <div style={{ display:'flex', gap:'8px' }}>
          <button onClick={onCancel} className="btn-ghost" style={{ flex:1, justifyContent:'center' }}>Cancel</button>
          <button onClick={onConfirm} style={{
            flex:1, justifyContent:'center', padding:'9px',
            background:'var(--coral)', color:'white',
            border:'none', fontFamily:'Syne', fontWeight:700,
            fontSize:'0.72rem', letterSpacing:'0.06em', textTransform:'uppercase',
            cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'5px',
            transition:'filter 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.1)'}
            onMouseLeave={e => e.currentTarget.style.filter = 'none'}
          >
            <Trash2 size={12} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TransactionTable() {
  const { filteredTransactions, role, dispatch } = useFinance();
  const [editTx, setEditTx]         = useState(null);
  const [deleteTxId, setDeleteTxId] = useState(null);
  const isAdmin = role === 'admin';

  if (filteredTransactions.length === 0) {
    return (
      <div style={{ padding:'64px 28px', textAlign:'center' }}>
        <div style={{ fontFamily:'Space Mono', fontSize:'0.65rem', color:'var(--text4)', letterSpacing:'0.2em', marginBottom:'10px' }}>
          ── NO RECORDS FOUND ──
        </div>
        <div style={{ fontFamily:'Inter', fontSize:'0.8rem', color:'var(--text4)' }}>
          {isAdmin ? 'Adjust filters or log a new transaction.' : 'Adjust your search or filter criteria.'}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* ── Desktop Table ── */}
      <div style={{ overflowX:'auto', display:'block' }} className="desktop-only">
        <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'700px' }}>
          <thead>
            <tr style={{ background:'var(--bg1)', borderBottom:'1px solid var(--border)' }}>
              {['Date','Category','Description','Type','Amount',...(isAdmin?['']:[])]
                .map(h => (
                  <th key={h} style={{
                    textAlign: h === 'Amount' ? 'right' : 'left',
                    padding:'10px 16px',
                    fontFamily:'Space Mono', fontSize:'0.56rem',
                    color:'var(--text4)', letterSpacing:'0.12em',
                    textTransform:'uppercase', fontWeight:400,
                  }}>{h}</th>
                ))}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t, i) => {
              const isInc = t.type === 'income';
              return (
                <tr key={t.id} className="tx-row"
                  style={{ borderBottom:'1px solid var(--border2)', transition:'background 0.1s', animation:`fadeUp 0.3s ease ${Math.min(i,12) * 25}ms both` }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding:'13px 16px', fontFamily:'Space Mono', fontSize:'0.65rem', color:'var(--text4)', whiteSpace:'nowrap' }}>{fmtDate(t.date)}</td>
                  <td style={{ padding:'13px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                      <div style={{ width:6, height:6, background: CATEGORY_COLORS[t.category] || '#888', flexShrink:0 }} />
                      <span style={{ fontFamily:'Inter', fontSize:'0.8rem', fontWeight:500, color:'var(--text1)' }}>{t.category}</span>
                    </div>
                  </td>
                  <td style={{ padding:'13px 16px', fontFamily:'Inter', fontSize:'0.75rem', color:'var(--text3)', maxWidth:'220px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                    {t.description || <span style={{ opacity:0.35, fontStyle:'italic' }}>—</span>}
                  </td>
                  <td style={{ padding:'13px 16px' }}>
                    <span className={isInc ? 'badge-income' : 'badge-expense'}>{t.type}</span>
                  </td>
                  <td style={{ padding:'13px 16px', fontFamily:'Space Mono', fontSize:'0.76rem', fontWeight:700, color: isInc ? 'var(--green)' : 'var(--coral)', textAlign:'right', whiteSpace:'nowrap' }}>
                    {isInc ? '+' : '-'}{fmt(t.amount)}
                  </td>
                  {isAdmin && (
                    <td style={{ padding:'13px 16px', textAlign:'right' }}>
                      <div className="row-actions" style={{ display:'flex', justifyContent:'flex-end', gap:'4px', opacity:0, transition:'opacity 0.15s' }}>
                        <button onClick={() => setEditTx(t)}
                          style={{ padding:'5px 9px', background:'transparent', border:'1px solid var(--border)', color:'var(--text3)', cursor:'pointer', display:'flex', alignItems:'center', transition:'all 0.12s' }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor='var(--volt)'; e.currentTarget.style.color='var(--volt)'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text3)'; }}
                        ><Pencil size={11} /></button>
                        <button onClick={() => setDeleteTxId(t.id)}
                          style={{ padding:'5px 9px', background:'transparent', border:'1px solid var(--border)', color:'var(--text3)', cursor:'pointer', display:'flex', alignItems:'center', transition:'all 0.12s' }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor='var(--coral)'; e.currentTarget.style.color='var(--coral)'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text3)'; }}
                        ><Trash2 size={11} /></button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ── Mobile Cards ── */}
      <div className="mobile-only" style={{ display:'none', flexDirection:'column' }}>
        {filteredTransactions.map((t, i) => {
          const isInc = t.type === 'income';
          return (
            <div key={t.id} style={{
              padding:'14px 16px', borderBottom:'1px solid var(--border2)',
              display:'flex', gap:'10px', animation:`fadeUp 0.3s ease ${Math.min(i,12)*30}ms both`,
            }}>
              <div style={{ width:7, height:7, background: CATEGORY_COLORS[t.category]||'#888', flexShrink:0, marginTop:5 }} />
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                  <span style={{ fontFamily:'Inter', fontSize:'0.82rem', fontWeight:500, color:'var(--text1)' }}>{t.category}</span>
                  <span style={{ fontFamily:'Space Mono', fontSize:'0.76rem', fontWeight:700, color: isInc ? 'var(--green)' : 'var(--coral)', flexShrink:0, marginLeft:'8px' }}>
                    {isInc?'+':'-'}{fmt(t.amount)}
                  </span>
                </div>
                <div style={{ display:'flex', gap:'8px', marginTop:'4px', alignItems:'center', flexWrap:'wrap' }}>
                  <span style={{ fontFamily:'Space Mono', fontSize:'0.6rem', color:'var(--text4)' }}>{fmtDate(t.date)}</span>
                  <span className={isInc ? 'badge-income' : 'badge-expense'}>{t.type}</span>
                  {t.description && <span style={{ fontFamily:'Inter', fontSize:'0.68rem', color:'var(--text4)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', maxWidth:'160px' }}>{t.description}</span>}
                </div>
                {isAdmin && (
                  <div style={{ display:'flex', gap:'6px', marginTop:'9px' }}>
                    <button onClick={() => setEditTx(t)} className="btn-ghost" style={{ padding:'4px 10px', fontSize:'0.6rem' }}>Edit</button>
                    <button onClick={() => setDeleteTxId(t.id)} className="btn-danger" style={{ padding:'4px 10px', fontSize:'0.6rem' }}>Delete</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`.tx-row:hover .row-actions { opacity: 1 !important; }`}</style>

      {editTx     && <TransactionModal transaction={editTx} onClose={() => setEditTx(null)} />}
      {deleteTxId && <DeleteConfirm onConfirm={() => { dispatch({ type:'DELETE_TRANSACTION', payload:deleteTxId }); setDeleteTxId(null); }} onCancel={() => setDeleteTxId(null)} />}
    </>
  );
}
