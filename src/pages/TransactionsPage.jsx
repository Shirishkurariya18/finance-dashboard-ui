import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionTable   from '../components/transactions/TransactionTable';
import TransactionModal   from '../components/transactions/TransactionModal';
import { downloadCSV }    from '../utils/format';
import { Plus, Download, Eye } from 'lucide-react';

export default function TransactionsPage() {
  const { role, filteredTransactions, transactions, stats } = useFinance();
  const [showAdd, setShowAdd] = useState(false);
  const isAdmin = role === 'admin';

  return (
    <div style={{ maxWidth:'1600px', margin:'0 auto', animation:'fadeIn 0.3s ease' }}>
      {/* Header */}
      <div className="pad-page" style={{ borderBottom:'1px solid var(--border)', display:'flex', flexWrap:'wrap', gap:'16px', justifyContent:'space-between', alignItems:'flex-end' }}>
        <div>
          <span className="label-tag" style={{ marginBottom:'6px' }}>Financial Ledger</span>
          <h1 className="section-head" style={{ fontSize:'clamp(1.5rem, 3vw, 2.1rem)' }}>
            Transactions<span style={{ color:'var(--volt)' }}>.</span>
          </h1>
          <div style={{ fontFamily:'Space Mono', fontSize:'0.62rem', color:'var(--text4)', marginTop:'6px', display:'flex', gap:'12px', flexWrap:'wrap' }}>
            <span>{filteredTransactions.length} shown / {transactions.length} total</span>
            <span style={{ color:'var(--green)' }}>+{fmt(stats.income)}</span>
            <span style={{ color:'var(--coral)' }}>-{fmt(stats.expenses)}</span>
          </div>
        </div>
        <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
          <button onClick={() => downloadCSV(filteredTransactions)} className="btn-ghost">
            <Download size={12} /> Export CSV
          </button>
          {isAdmin && (
            <button onClick={() => setShowAdd(true)} className="btn-volt">
              <Plus size={13} /> Log Transaction
            </button>
          )}
        </div>
      </div>

      {/* Viewer banner */}
      {!isAdmin && (
        <div style={{
          display:'flex', alignItems:'center', gap:'10px',
          padding:'11px 24px', background:'var(--bg1)',
          borderBottom:'1px solid var(--border)',
          borderLeft:'3px solid var(--volt)',
        }}>
          <Eye size={13} color="var(--volt)" />
          <span style={{ fontFamily:'Space Mono', fontSize:'0.62rem', color:'var(--text4)', letterSpacing:'0.05em' }}>
            VIEWER MODE — Switch to Admin in the nav to add, edit, or delete records.
          </span>
        </div>
      )}

      <TransactionFilters />
      <TransactionTable />

      {showAdd && <TransactionModal onClose={() => setShowAdd(false)} />}
    </div>
  );
}

// Helper used inline
function fmt(v) { return new Intl.NumberFormat('en-US',{ style:'currency', currency:'USD', minimumFractionDigits:0 }).format(v); }
