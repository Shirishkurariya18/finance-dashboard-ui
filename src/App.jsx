import { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Layout              from './components/layout/Layout';
import DashboardPage       from './pages/DashboardPage';
import TransactionsPage    from './pages/TransactionsPage';
import InsightsPage        from './pages/InsightsPage';

function AppInner() {
  const [activePage, setActivePage] = useState('dashboard');

  const page = (() => {
    switch (activePage) {
      case 'transactions': return <TransactionsPage />;
      case 'insights':     return <InsightsPage />;
      default:             return <DashboardPage onNavigate={setActivePage} />;
    }
  })();

  return (
    <Layout activePage={activePage} setActivePage={setActivePage}>
      {page}
    </Layout>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <AppInner />
    </FinanceProvider>
  );
}
