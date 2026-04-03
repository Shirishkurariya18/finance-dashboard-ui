import { useFinance } from '../../context/FinanceContext';
import { CATEGORIES } from '../../data/mockData';
import { Search, X, ChevronDown } from 'lucide-react';

export default function TransactionFilters() {
  const { filters, dispatch } = useFinance();
  const set = payload => dispatch({ type: 'SET_FILTER', payload });
  const toggleSort = field => {
    if (filters.sortBy === field) set({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' });
    else set({ sortBy: field, sortDir: 'desc' });
  };
  const hasFilters = filters.search || filters.type !== 'all' || filters.category !== 'all';

  return (
    <div style={{
      display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center',
      padding: '14px 24px', borderBottom: '1px solid var(--border)',
      background: 'var(--bg1)',
    }}>
      {/* Search */}
      <div style={{ position: 'relative', flex: '1', minWidth: '180px', maxWidth: '320px' }}>
        <Search size={11} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text4)' }} />
        <input
          type="text"
          placeholder="Search records..."
          value={filters.search}
          onChange={e => set({ search: e.target.value })}
          className="vault-input"
          style={{ paddingLeft: '28px', fontSize: '0.7rem' }}
        />
      </div>

      {/* Divider */}
      <div style={{ width: '1px', height: '24px', background: 'var(--border)' }} />

      {/* Type */}
      <div style={{ display: 'flex', border: '1px solid var(--border)' }}>
        {[['all','All'], ['income','Income'], ['expense','Expense']].map(([val, label]) => (
          <button key={val} onClick={() => set({ type: val })} style={{
            padding: '6px 12px',
            background: filters.type === val ? 'var(--volt)' : 'transparent',
            color: filters.type === val ? 'var(--bg)' : 'var(--text3)',
            border: 'none',
            borderRight: val !== 'expense' ? '1px solid var(--border)' : 'none',
            fontFamily: 'Space Mono', fontSize: '0.62rem', letterSpacing: '0.04em',
            cursor: 'pointer', transition: 'all 0.12s',
          }}>
            {label}
          </button>
        ))}
      </div>

      {/* Category */}
      <div style={{ position: 'relative' }}>
        <select value={filters.category} onChange={e => set({ category: e.target.value })} className="vault-input" style={{ width: 'auto', paddingRight: '28px', minWidth: '140px' }}>
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <ChevronDown size={11} style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text4)', pointerEvents: 'none' }} />
      </div>

      {/* Divider */}
      <div style={{ width: '1px', height: '24px', background: 'var(--border)' }} />

      {/* Sort */}
      <div style={{ display: 'flex', gap: '4px' }}>
        <span style={{ fontFamily: 'Space Mono', fontSize: '0.55rem', color: 'var(--text4)', alignSelf: 'center', letterSpacing: '0.1em', textTransform: 'uppercase', marginRight: '4px' }}>Sort</span>
        {[['date','Date'], ['amount','Amount']].map(([field, label]) => (
          <button key={field} onClick={() => toggleSort(field)} style={{
            padding: '6px 10px',
            background: filters.sortBy === field ? 'var(--bg3)' : 'transparent',
            color: filters.sortBy === field ? 'var(--volt)' : 'var(--text3)',
            border: `1px solid ${filters.sortBy === field ? 'var(--volt)' : 'var(--border)'}`,
            fontFamily: 'Space Mono', fontSize: '0.62rem', letterSpacing: '0.04em',
            cursor: 'pointer', transition: 'all 0.12s',
          }}>
            {label}{filters.sortBy === field ? (filters.sortDir === 'asc' ? ' ↑' : ' ↓') : ''}
          </button>
        ))}
      </div>

      {/* Clear */}
      {hasFilters && (
        <button onClick={() => dispatch({ type: 'RESET_FILTERS' })} style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          padding: '6px 10px', background: 'transparent',
          color: 'var(--coral)', border: '1px solid rgba(255,77,109,0.25)',
          fontFamily: 'Space Mono', fontSize: '0.6rem', cursor: 'pointer',
          letterSpacing: '0.04em', transition: 'all 0.12s',
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--coral)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,77,109,0.25)'}
        >
          <X size={10} /> Clear
        </button>
      )}
    </div>
  );
}
