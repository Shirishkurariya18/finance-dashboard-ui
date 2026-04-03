// ─── Mock Transactions ────────────────────────────────────────────────────────
let idCounter = 1000;
export const generateId = () => `txn_${++idCounter}`;

export const CATEGORIES = [
  'Salary', 'Freelance', 'Investment', 'Rent', 'Groceries',
  'Dining', 'Transport', 'Healthcare', 'Entertainment', 'Shopping',
  'Utilities', 'Travel', 'Education', 'Subscription', 'Other',
];

export const CATEGORY_COLORS = {
  Salary:       '#f59700',
  Freelance:    '#10b981',
  Investment:   '#3b82f6',
  Rent:         '#ef4444',
  Groceries:    '#8b5cf6',
  Dining:       '#f97316',
  Transport:    '#06b6d4',
  Healthcare:   '#ec4899',
  Entertainment:'#a855f7',
  Shopping:     '#14b8a6',
  Utilities:    '#64748b',
  Travel:       '#0ea5e9',
  Education:    '#84cc16',
  Subscription: '#f43f5e',
  Other:        '#94a3b8',
};

export const INCOME_CATEGORIES  = ['Salary', 'Freelance', 'Investment'];
export const EXPENSE_CATEGORIES = CATEGORIES.filter(c => !INCOME_CATEGORIES.includes(c));

const raw = [
  // April 2025
  { id:'txn_001', date:'2025-04-01', category:'Salary',       type:'income',  amount:5800, description:'Monthly salary' },
  { id:'txn_002', date:'2025-04-02', category:'Rent',         type:'expense', amount:1400, description:'April rent' },
  { id:'txn_003', date:'2025-04-03', category:'Groceries',    type:'expense', amount:190,  description:'Supermart weekly shop' },
  { id:'txn_004', date:'2025-04-05', category:'Dining',       type:'expense', amount:87,   description:'Dinner with friends' },
  { id:'txn_005', date:'2025-04-07', category:'Transport',    type:'expense', amount:55,   description:'Monthly metro pass' },
  { id:'txn_006', date:'2025-04-08', category:'Freelance',    type:'income',  amount:950,  description:'Logo design project' },
  { id:'txn_007', date:'2025-04-10', category:'Subscription', type:'expense', amount:29,   description:'Netflix & Spotify' },
  { id:'txn_008', date:'2025-04-12', category:'Shopping',     type:'expense', amount:220,  description:'New sneakers' },
  { id:'txn_009', date:'2025-04-14', category:'Healthcare',   type:'expense', amount:75,   description:'Doctor visit' },
  { id:'txn_010', date:'2025-04-15', category:'Investment',   type:'income',  amount:340,  description:'Dividend payout' },
  { id:'txn_011', date:'2025-04-17', category:'Entertainment',type:'expense', amount:60,   description:'Concert tickets' },
  { id:'txn_012', date:'2025-04-18', category:'Utilities',    type:'expense', amount:130,  description:'Electricity & internet' },
  { id:'txn_013', date:'2025-04-20', category:'Education',    type:'expense', amount:199,  description:'Udemy course bundle' },
  { id:'txn_014', date:'2025-04-22', category:'Dining',       type:'expense', amount:42,   description:'Lunch meeting' },
  { id:'txn_015', date:'2025-04-25', category:'Groceries',    type:'expense', amount:175,  description:'Weekly groceries' },
  { id:'txn_016', date:'2025-04-28', category:'Freelance',    type:'income',  amount:1200, description:'Web app UI design' },
  { id:'txn_017', date:'2025-04-29', category:'Travel',       type:'expense', amount:310,  description:'Weekend trip flights' },
  { id:'txn_018', date:'2025-04-30', category:'Other',        type:'expense', amount:45,   description:'Miscellaneous' },

  // May 2025
  { id:'txn_019', date:'2025-05-01', category:'Salary',       type:'income',  amount:5800, description:'Monthly salary' },
  { id:'txn_020', date:'2025-05-02', category:'Rent',         type:'expense', amount:1400, description:'May rent' },
  { id:'txn_021', date:'2025-05-03', category:'Groceries',    type:'expense', amount:210,  description:'Supermart weekly shop' },
  { id:'txn_022', date:'2025-05-06', category:'Transport',    type:'expense', amount:55,   description:'Metro pass' },
  { id:'txn_023', date:'2025-05-08', category:'Dining',       type:'expense', amount:95,   description:'Sushi night' },
  { id:'txn_024', date:'2025-05-10', category:'Freelance',    type:'income',  amount:750,  description:'Icon set design' },
  { id:'txn_025', date:'2025-05-12', category:'Shopping',     type:'expense', amount:155,  description:'Home decor' },
  { id:'txn_026', date:'2025-05-14', category:'Subscription', type:'expense', amount:29,   description:'Netflix & Spotify' },
  { id:'txn_027', date:'2025-05-16', category:'Investment',   type:'income',  amount:420,  description:'Stock dividend' },
  { id:'txn_028', date:'2025-05-18', category:'Entertainment',type:'expense', amount:80,   description:'Cinema & bowling' },
  { id:'txn_029', date:'2025-05-20', category:'Utilities',    type:'expense', amount:125,  description:'Bills' },
  { id:'txn_030', date:'2025-05-22', category:'Healthcare',   type:'expense', amount:110,  description:'Dental checkup' },
  { id:'txn_031', date:'2025-05-25', category:'Groceries',    type:'expense', amount:195,  description:'Weekly groceries' },
  { id:'txn_032', date:'2025-05-27', category:'Travel',       type:'expense', amount:0,    description:'' },
  { id:'txn_033', date:'2025-05-28', category:'Education',    type:'expense', amount:79,   description:'Book bundle' },
  { id:'txn_034', date:'2025-05-30', category:'Other',        type:'expense', amount:33,   description:'Miscellaneous' },

  // June 2025
  { id:'txn_035', date:'2025-06-01', category:'Salary',       type:'income',  amount:6100, description:'Salary + bonus' },
  { id:'txn_036', date:'2025-06-02', category:'Rent',         type:'expense', amount:1400, description:'June rent' },
  { id:'txn_037', date:'2025-06-04', category:'Groceries',    type:'expense', amount:185,  description:'Weekly groceries' },
  { id:'txn_038', date:'2025-06-06', category:'Transport',    type:'expense', amount:55,   description:'Metro pass' },
  { id:'txn_039', date:'2025-06-08', category:'Freelance',    type:'income',  amount:1800, description:'Branding project' },
  { id:'txn_040', date:'2025-06-10', category:'Dining',       type:'expense', amount:110,  description:'Anniversary dinner' },
  { id:'txn_041', date:'2025-06-12', category:'Travel',       type:'expense', amount:650,  description:'Summer vacation flights' },
  { id:'txn_042', date:'2025-06-14', category:'Shopping',     type:'expense', amount:390,  description:'Summer wardrobe' },
  { id:'txn_043', date:'2025-06-16', category:'Subscription', type:'expense', amount:29,   description:'Streaming subs' },
  { id:'txn_044', date:'2025-06-18', category:'Investment',   type:'income',  amount:280,  description:'Portfolio gain' },
  { id:'txn_045', date:'2025-06-20', category:'Healthcare',   type:'expense', amount:60,   description:'Pharmacy' },
  { id:'txn_046', date:'2025-06-22', category:'Utilities',    type:'expense', amount:140,  description:'Summer utility bills' },
  { id:'txn_047', date:'2025-06-25', category:'Entertainment',type:'expense', amount:95,   description:'Comedy show' },
  { id:'txn_048', date:'2025-06-28', category:'Groceries',    type:'expense', amount:200,  description:'Weekly groceries' },
  { id:'txn_049', date:'2025-06-30', category:'Other',        type:'expense', amount:55,   description:'Misc expenses' },
];

// Remove zero-amount entries
export const initialTransactions = raw.filter(t => t.amount > 0);

// ─── Balance trend (monthly) ──────────────────────────────────────────────────
export const computeMonthlyTrend = (transactions) => {
  const map = {};
  transactions.forEach(t => {
    const key = t.date.slice(0, 7); // "YYYY-MM"
    if (!map[key]) map[key] = { income: 0, expenses: 0 };
    if (t.type === 'income')  map[key].income   += t.amount;
    else                       map[key].expenses += t.amount;
  });
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, { income, expenses }]) => ({
      month: new Date(key + '-01').toLocaleString('default', { month: 'short', year: 'numeric' }),
      income,
      expenses,
      net: income - expenses,
    }));
};

export const computeCategoryBreakdown = (transactions) => {
  const map = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount; });
  return Object.entries(map)
    .sort(([,a],[,b]) => b - a)
    .map(([name, value]) => ({ name, value, color: CATEGORY_COLORS[name] || '#94a3b8' }));
};
