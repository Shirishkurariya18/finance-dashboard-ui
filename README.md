# Finesse — Finance Dashboard

A clean, responsive, and interactive personal finance dashboard built with React, Tailwind CSS, and Recharts. Manage transactions, visualize spending trends, and get data-driven insights — all with a role-based UI and zero backend.

---

## ✨ Features

### Dashboard Overview
- **Summary cards** for Total Balance, Total Income, and Total Expenses
- **Income vs Expenses** area chart (monthly comparison)
- **Spending by Category** pie chart with legend
- **Recent Transactions** mini-list with quick navigation

### Transactions
- Full sortable/filterable transaction table
- **Search** by category, description, or type
- **Filter** by type (All / Income / Expense) and category
- **Sort** by date or amount (ascending/descending)
- **Export to CSV** with one click
- Empty-state handling with helpful messaging

### Role-Based UI
- **Viewer** — read-only access, no edit controls shown
- **Admin** — can add, edit, and delete transactions
- Role switcher in the sidebar; banner shown in Viewer mode

### Insights
- Smart observation banner (auto-detects spending spikes, income growth, savings rate)
- Monthly income vs expenses bar chart
- Top spending categories horizontal bar chart
- Month-over-month comparison with percentage change badges
- Quick stats: Savings Rate, Top Expense, current month income/expenses

### UX Extras
- Dark mode toggle (persisted to localStorage)
- LocalStorage persistence for transactions and role
- CSV export of filtered transactions
- Smooth fade-up animations on every section
- Fully responsive — mobile card layout + desktop table
- Empty state for filtered results with guidance

---

## Tech Stack

| Layer     | Technology                                            |
|-----------|-------------------------------------------------------|
| Framework | React 18 (Vite)                                       |
| Styling   | Tailwind CSS v3                                       |
| Charts    | Recharts                                              |
| Icons     | Lucide React                                          |
| Fonts     | Playfair Display + DM Sans + DM Mono (Google Fonts)  |
| State     | React Context API + useReducer                        |
| Persist   | localStorage                                          |
| Build     | Vite                                                  |

---

## Folder Structure

```
src/
├── context/
│   └── FinanceContext.jsx     # Global state (transactions, filters, role, dark mode)
├── data/
│   └── mockData.js            # 40+ realistic mock transactions + helpers
├── components/
│   ├── layout/
│   │   └── Layout.jsx         # Sidebar, nav, role switcher, dark mode
│   ├── dashboard/
│   │   ├── SummaryCards.jsx
│   │   ├── BalanceTrend.jsx
│   │   ├── SpendingPie.jsx
│   │   └── RecentTransactions.jsx
│   └── transactions/
│       ├── TransactionFilters.jsx
│       ├── TransactionTable.jsx
│       └── TransactionModal.jsx
├── pages/
│   ├── DashboardPage.jsx
│   ├── TransactionsPage.jsx
│   └── InsightsPage.jsx
└── utils/
    └── format.js
```

---

## Setup & Run

### Prerequisites
- Node.js 18+ and npm

### Steps

```bash
# 1. Unzip / enter the project folder
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Role Switcher

In the sidebar, toggle between:
- **Viewer** — read-only; no Add/Edit/Delete shown
- **Admin** — full control; hover table rows to reveal actions

---

## Mock Data

40+ realistic transactions across April–June 2025 covering Salary, Freelance, Rent, Groceries, Dining, Travel, Entertainment, and more. Stored in localStorage after first run. To reset, clear `finance_dashboard_v1` from localStorage.

---

## Dark Mode

Click Moon/Sun in the sidebar (desktop) or top-right on mobile. Preference is persisted.

---

## CSV Export

On the Transactions page, click **Export CSV** to download the currently-filtered transactions as a `.csv` file.
