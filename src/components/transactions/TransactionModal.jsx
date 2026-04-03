import { useState, useEffect } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../../data/mockData';
import { X, TrendingUp, TrendingDown } from 'lucide-react';

const EMPTY = { date: new Date().toISOString().slice(0,10), category: 'Groceries', type: 'expense', amount: '', description: '' };

export default function TransactionModal({ transaction, onClose }) {
  const { dispatch } = useFinance();
  const isEdit = !!transaction;
  const [form, setForm]     = useState(isEdit ? { ...transaction } : EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (form.type === 'income' && !INCOME_CATEGORIES.includes(form.category))
      setForm(f => ({ ...f, category: INCOME_CATEGORIES[0] }));
    if (form.type === 'expense' && INCOME_CATEGORIES.includes(form.category))
      setForm(f => ({ ...f, category: EXPENSE_CATEGORIES[0] }));
  }, [form.type]);

  const set = (key, val) => { setForm(f => ({ ...f, [key]: val })); setErrors(e => ({ ...e, [key]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.date)                        e.date   = 'Required';
    if (!form.amount || +form.amount <= 0) e.amount = 'Enter a valid amount';
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    dispatch({ type: isEdit ? 'UPDATE_TRANSACTION' : 'ADD_TRANSACTION', payload: { ...form, amount: parseFloat(form.amount) } });
    onClose();
  };

  const cats = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const accentColor = form.type === 'income' ? 'var(--green)' : 'var(--coral)';

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }} onClick={onClose} />
      <div style={{
        position: 'relative', width: '100%', maxWidth: '450px',
        background: 'var(--bg2)', border: '1px solid var(--bg5)',
        animation: 'fadeUp 0.25s ease both',
        boxShadow: `0 0 80px rgba(0,0,0,0.6), 0 0 40px ${accentColor}18`,
      }}>
        {/* Dynamic top accent */}
        <div style={{ height: '2px', background: accentColor, transition: 'background 0.3s' }} />

        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span className="label-tag" style={{ marginBottom: '4px' }}>{isEdit ? 'Edit Record' : 'New Record'}</span>
            <div className="section-head" style={{ fontSize: '1.05rem' }}>{isEdit ? 'Modify Transaction' : 'Log Transaction'}</div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: '1px solid var(--border)', padding: '7px', color: 'var(--text3)', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.12s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--text3)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <X size={14} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>

          {/* Type */}
          <div>
            <span className="label-tag" style={{ marginBottom: '8px' }}>Transaction Type</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: '1px solid var(--border)' }}>
              {[
                { v: 'income',  label: 'Income',  Icon: TrendingUp,   color: 'var(--green)' },
                { v: 'expense', label: 'Expense', Icon: TrendingDown, color: 'var(--coral)' },
              ].map(({ v, label, Icon, color }, i) => (
                <button key={v} onClick={() => set('type', v)} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px',
                  padding: '12px',
                  background: form.type === v ? `${color}15` : 'transparent',
                  color: form.type === v ? color : 'var(--text3)',
                  border: 'none',
                  borderRight: i === 0 ? '1px solid var(--border)' : 'none',
                  fontFamily: 'Syne', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.06em',
                  textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.15s',
                }}>
                  <Icon size={13} strokeWidth={2} />{label}
                </button>
              ))}
            </div>
          </div>

          {/* Date + Amount */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <span className="label-tag" style={{ marginBottom: '6px' }}>Date</span>
              <input type="date" value={form.date} onChange={e => set('date', e.target.value)} className="vault-input" />
              {errors.date && <p style={{ fontFamily: 'Space Mono', fontSize: '0.58rem', color: 'var(--coral)', marginTop: '4px' }}>{errors.date}</p>}
            </div>
            <div>
              <span className="label-tag" style={{ marginBottom: '6px' }}>Amount (USD)</span>
              <input type="number" min="0" step="0.01" placeholder="0.00" value={form.amount} onChange={e => set('amount', e.target.value)} className="vault-input" />
              {errors.amount && <p style={{ fontFamily: 'Space Mono', fontSize: '0.58rem', color: 'var(--coral)', marginTop: '4px' }}>{errors.amount}</p>}
            </div>
          </div>

          {/* Category */}
          <div>
            <span className="label-tag" style={{ marginBottom: '6px' }}>Category</span>
            <select value={form.category} onChange={e => set('category', e.target.value)} className="vault-input">
              {cats.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Description */}
          <div>
            <span className="label-tag" style={{ marginBottom: '6px' }}>
              Description&nbsp;<span style={{ textTransform: 'none', letterSpacing: 0, opacity: 0.5, fontSize: '0.55rem' }}>(optional)</span>
            </span>
            <input type="text" placeholder="What was this for?" value={form.description} onChange={e => set('description', e.target.value)} className="vault-input" />
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={submit} className="btn-volt">{isEdit ? 'Save Changes' : 'Log Transaction'}</button>
        </div>
      </div>
    </div>
  );
}
