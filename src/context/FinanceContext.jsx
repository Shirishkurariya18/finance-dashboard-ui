import { createContext, useContext, useReducer, useEffect, useState } from 'react';
import { initialTransactions, generateId } from '../data/mockData';

const FinanceContext = createContext(null);
const STORAGE_KEY   = 'vault_v1';

function load() {
  try { const s = localStorage.getItem(STORAGE_KEY); if (s) return JSON.parse(s); } catch {}
  return null;
}
function save(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

const initialState = {
  transactions: load()?.transactions ?? initialTransactions,
  role:         load()?.role ?? 'viewer',
  filters: { search: '', type: 'all', category: 'all', sortBy: 'date', sortDir: 'desc' },
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':            return { ...state, role: action.payload };
    case 'SET_FILTER':          return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS':       return { ...state, filters: initialState.filters };
    case 'ADD_TRANSACTION':     return { ...state, transactions: [{ ...action.payload, id: generateId() }, ...state.transactions] };
    case 'UPDATE_TRANSACTION':  return { ...state, transactions: state.transactions.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t) };
    case 'DELETE_TRANSACTION':  return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    default: return state;
  }
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Default to dark mode (our primary theme)
  const [lightMode, setLightMode] = useState(() => {
    try { return localStorage.getItem('vault_light') === 'true'; } catch { return false; }
  });

  useEffect(() => { save({ transactions: state.transactions, role: state.role }); }, [state.transactions, state.role]);

  useEffect(() => {
    const html = document.documentElement;
    if (lightMode) html.classList.add('light');
    else            html.classList.remove('light');
    try { localStorage.setItem('vault_light', lightMode); } catch {}
  }, [lightMode]);

  const filteredTransactions = (() => {
    const { search, type, category, sortBy, sortDir } = state.filters;
    let list = [...state.transactions];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(t =>
        t.category.toLowerCase().includes(q) ||
        (t.description ?? '').toLowerCase().includes(q) ||
        t.type.includes(q)
      );
    }
    if (type !== 'all')     list = list.filter(t => t.type === type);
    if (category !== 'all') list = list.filter(t => t.category === category);
    list.sort((a, b) => {
      const cmp = sortBy === 'date' ? a.date.localeCompare(b.date) : a.amount - b.amount;
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return list;
  })();

  const stats = (() => {
    const income   = state.transactions.filter(t => t.type === 'income' ).reduce((s,t) => s + t.amount, 0);
    const expenses = state.transactions.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
    return { income, expenses, balance: income - expenses };
  })();

  return (
    <FinanceContext.Provider value={{
      ...state, dispatch, filteredTransactions, stats,
      lightMode, toggleTheme: () => setLightMode(m => !m),
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export const useFinance = () => {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used inside FinanceProvider');
  return ctx;
};
